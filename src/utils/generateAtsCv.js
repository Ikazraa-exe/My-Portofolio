import { portfolioData } from '../data/portfolioData.js';

/**
 * Normalize Unicode symbols that fall outside standard PDF Helvetica WinAnsiEncoding
 * so ATS text extraction and visual glyphs stay clean without broken boxes.
 */
function sanitizePdfText(value) {
  if (!value) return '';
  return String(value)
    .replace(/([A-Za-z0-9])\u2014([A-Za-z0-9])/g, '$1 - $2')
    .replace(/[\u2014\u2013]/g, '-')
    .replace(/\u2022/g, '|')
    .replace(/\u00d7/g, 'x')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201c\u201d]/g, '"')
    .replace(/\u2026/g, '...')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanDisplayUrl(url) {
  return String(url || '')
    .replace(/^https?:\/\/(www\.)?/, '')
    .replace(/\.git$/, '')
    .replace(/\/$/, '');
}

/**
 * Build a single-column, selectable-text ATS CV PDF document instance
 * populated dynamically from portfolioData.
 */
export async function buildAtsCvDoc() {
  const { jsPDF } = await import('jspdf');

  const {
    profile,
    contacts,
    education,
    experience,
    webProjects,
    figmaProjects,
    skillsData,
    certificates,
  } = portfolioData;

  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
    compress: true,
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 16;
  const marginTop = 16;
  const marginBottom = 16;
  const contentWidth = pageWidth - marginX * 2;
  const maxY = pageHeight - marginBottom;

  let y = marginTop;

  const ensureSpace = (neededHeight) => {
    if (y + neededHeight > maxY) {
      doc.addPage();
      y = marginTop;
    }
  };

  const drawWrapped = (
    text,
    {
      x = marginX,
      maxWidth = contentWidth,
      fontSize = 9.5,
      fontStyle = 'normal',
      color = [30, 41, 59],
      lineHeight = 4.4,
      align = 'left',
    } = {}
  ) => {
    const clean = sanitizePdfText(text);
    if (!clean) return;
    doc.setFont('helvetica', fontStyle);
    doc.setFontSize(fontSize);
    doc.setTextColor(...color);
    const lines = doc.splitTextToSize(clean, maxWidth);
    for (const line of lines) {
      ensureSpace(lineHeight);
      doc.text(line, x, y, { align });
      y += lineHeight;
    }
  };

  const drawSectionHeading = (title, minTotalSpace = 14) => {
    ensureSpace(minTotalSpace);
    y += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(15, 23, 42);
    doc.text(sanitizePdfText(title).toUpperCase(), marginX, y);
    y += 1.6;
    doc.setDrawColor(100, 116, 139);
    doc.setLineWidth(0.35);
    doc.line(marginX, y, pageWidth - marginX, y);
    y += 4.5;
  };

  const drawEntryHeader = (leftText, rightText, fontSize = 10) => {
    ensureSpace(10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(fontSize);
    doc.setTextColor(15, 23, 42);

    const rightClean = sanitizePdfText(rightText);
    const rightWidth = rightClean ? doc.getTextWidth(rightClean) + 4 : 0;
    const leftLines = doc.splitTextToSize(sanitizePdfText(leftText), contentWidth - rightWidth);

    doc.text(leftLines[0] || '', marginX, y);
    if (rightClean) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      doc.text(rightClean, pageWidth - marginX, y, { align: 'right' });
    }
    y += 4.5;

    for (let i = 1; i < leftLines.length; i += 1) {
      ensureSpace(4.5);
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(fontSize);
      doc.setTextColor(15, 23, 42);
      doc.text(leftLines[i], marginX, y);
      y += 4.5;
    }
  };

  const drawBullet = (text, indent = 3.5) => {
    const clean = sanitizePdfText(text);
    if (!clean) return;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(30, 41, 59);
    const lines = doc.splitTextToSize(clean, contentWidth - indent);
    for (let i = 0; i < lines.length; i += 1) {
      ensureSpace(4.2);
      if (i === 0) {
        doc.text('-', marginX, y);
      }
      doc.text(lines[i], marginX + indent, y);
      y += 4.2;
    }
  };

  // 1. Header (Name, Role, Contact Line - strict single-column ATS format)
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(17);
  doc.setTextColor(15, 23, 42);
  doc.text(sanitizePdfText(profile.fullName).toUpperCase(), marginX, y);
  y += 5.5;

  drawWrapped(profile.primaryRole, {
    fontSize: 10.5,
    fontStyle: 'bold',
    color: [0, 105, 171],
    lineHeight: 4.5,
  });

  const contactItems = [
    `Email: ${contacts.email}`,
    `GitHub: ${cleanDisplayUrl(contacts.github)}`,
    `LinkedIn: ${cleanDisplayUrl(contacts.linkedin)}`,
    contacts.portfolio ? `Portfolio: ${cleanDisplayUrl(contacts.portfolio)}` : null,
  ]
    .filter(Boolean)
    .join(' | ');

  drawWrapped(contactItems, {
    fontSize: 8.8,
    fontStyle: 'normal',
    color: [51, 65, 85],
    lineHeight: 4.2,
  });

  // 2. Ringkasan Profil
  drawSectionHeading('Ringkasan Profil');
  drawWrapped(profile.summary, {
    fontSize: 9.3,
    lineHeight: 4.3,
  });

  // 3. Pendidikan
  drawSectionHeading('Pendidikan');
  for (const edu of education) {
    drawEntryHeader(`${edu.degree} - ${edu.institution}`, edu.period);
    drawWrapped(`${edu.honor} | ${edu.description}`, {
      fontSize: 9.2,
      lineHeight: 4.3,
      color: [51, 65, 85],
    });
    y += 1;
  }

  // 4. Pengalaman Kerja & Magang
  drawSectionHeading('Pengalaman Kerja & Magang');
  for (const exp of experience) {
    drawEntryHeader(exp.role, exp.period);
    const subline = exp.badge ? `${exp.company} | ${exp.badge}` : exp.company;
    drawWrapped(subline, {
      fontSize: 9.3,
      fontStyle: 'bold',
      color: [51, 65, 85],
      lineHeight: 4.2,
    });
    for (const item of exp.responsibilities) {
      drawBullet(item);
    }
    if (exp.skills?.length) {
      drawWrapped(`Keahlian: ${exp.skills.join(', ')}`, {
        x: marginX + 3.5,
        maxWidth: contentWidth - 3.5,
        fontSize: 8.8,
        fontStyle: 'italic',
        color: [71, 85, 105],
        lineHeight: 4.1,
      });
    }
    y += 2;
  }

  // 5. Keahlian Teknis
  drawSectionHeading('Keahlian Teknis');
  for (const group of skillsData) {
    drawWrapped(`${group.category}: ${group.tags.join(', ')}`, {
      fontSize: 9.2,
      lineHeight: 4.3,
    });
    y += 0.5;
  }

  // 6. Proyek Pilihan
  drawSectionHeading('Proyek Pilihan', 36);
  for (const proj of webProjects) {
    ensureSpace(24);
    drawEntryHeader(`${proj.title} (${proj.subtitle})`, proj.period, 9.6);
    drawBullet(proj.description);
    const metaParts = [`Teknologi: ${proj.tags.join(', ')}`];
    if (proj.award) metaParts.push(proj.award);
    if (proj.liveUrl) metaParts.push(`Demo: ${cleanDisplayUrl(proj.liveUrl)}`);
    if (proj.github) metaParts.push(`Kode: ${cleanDisplayUrl(proj.github)}`);
    drawWrapped(metaParts.join(' | '), {
      x: marginX + 3.5,
      maxWidth: contentWidth - 3.5,
      fontSize: 8.7,
      fontStyle: 'italic',
      color: [71, 85, 105],
      lineHeight: 4.0,
    });
    y += 1.5;
  }

  drawWrapped('Eksplorasi Desain UI/UX (Figma):', {
    fontSize: 9.4,
    fontStyle: 'bold',
    color: [15, 23, 42],
    lineHeight: 4.4,
  });
  for (const fig of figmaProjects) {
    drawBullet(`${fig.title} (${fig.subtitle}) - ${fig.description} [${fig.tags.join(', ')}]`);
  }

  // 7. Sertifikasi & Lisensi
  drawSectionHeading('Sertifikasi & Lisensi');
  for (const cert of certificates) {
    const credLabel = /^ID\b/i.test(cert.credentialId)
      ? cert.credentialId
      : `ID: ${cert.credentialId}`;
    const parts = [
      `${cert.title} - ${cert.issuer} (${cert.issuedDate})`,
      credLabel,
    ];
    if (cert.verifyUrl) parts.push(`Verifikasi: ${cleanDisplayUrl(cert.verifyUrl)}`);
    drawBullet(parts.join(' | '));
  }

  // Subtle page number in bottom margin
  const totalPages = doc.getNumberOfPages();
  for (let p = 1; p <= totalPages; p += 1) {
    doc.setPage(p);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `CV - ${sanitizePdfText(profile.fullName)} | Halaman ${p} dari ${totalPages}`,
      pageWidth / 2,
      pageHeight - 8,
      { align: 'center' }
    );
  }

  const safeFileName = `CV-${sanitizePdfText(profile.fullName).replace(/\s+/g, '-')}.pdf`;
  doc.setProperties({
    title: safeFileName,
    subject: 'Curriculum Vitae',
    author: sanitizePdfText(profile.fullName),
  });
  return { doc, fileName: safeFileName };
}

/**
 * Generate and open a PDF preview in a new browser tab (using Chrome/browser native
 * PDF viewer so the user can inspect before downloading). Falls back to direct
 * download if popups are blocked.
 */
export async function previewAtsCv() {
  const previewWindow = window.open('', '_blank');
  if (previewWindow) {
    previewWindow.opener = null;
    try {
      previewWindow.document.title = 'Menyiapkan Pratinjau CV...';
    } catch {
      // Ignore cross-origin or browser-restricted document access
    }
  }

  try {
    const { doc, fileName } = await buildAtsCvDoc();
    const pdfBlob = doc.output('blob');
    const blobUrl = URL.createObjectURL(pdfBlob);

    if (previewWindow && !previewWindow.closed) {
      previewWindow.location.replace(blobUrl);
    } else {
      const link = document.createElement('a');
      link.href = blobUrl;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      document.body.appendChild(link);
      link.click();
      link.remove();
    }

    setTimeout(() => {
      URL.revokeObjectURL(blobUrl);
    }, 300_000);

    return fileName;
  } catch (error) {
    if (previewWindow && !previewWindow.closed) {
      previewWindow.close();
    }
    throw error;
  }
}

/**
 * Generate and trigger download of a single-column, selectable-text ATS CV PDF
 * populated dynamically from portfolioData.
 */
export async function downloadAtsCv() {
  const { doc, fileName } = await buildAtsCvDoc();
  doc.save(fileName);
  return fileName;
}
