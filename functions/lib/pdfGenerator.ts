import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import QRCode from "qrcode";
import type { CertificateType } from "./certBackend";
import type {
  TemplateFileFormat,
  TemplateOverlayConfig,
  TemplateTextFieldConfig
} from "./templateHelpers";

export interface CertificatePdfInput {
  certificateId: string;
  studentId: string;
  fullName: string;
  certificateTitle: string;
  programName: string;
  certificateType: CertificateType;
  issueDate: string;
  verifyUrl: string;
  logoPngBytes?: Uint8Array | null;
}

function formatReadableDate(isoDate: string): string {
  try {
    const dt = new Date(`${isoDate}T00:00:00Z`);
    if (Number.isNaN(dt.getTime())) return isoDate;
    return dt.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      timeZone: "UTC"
    });
  } catch {
    return isoDate;
  }
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let curr = "";
  for (const word of words) {
    if (!curr) {
      curr = word;
    } else if (curr.length + 1 + word.length <= maxChars) {
      curr += ` ${word}`;
    } else {
      lines.push(curr);
      curr = word;
    }
  }
  if (curr) lines.push(curr);
  return lines;
}

export async function generateCertificatePdfBytes(
  input: CertificatePdfInput
): Promise<Uint8Array> {
  const pdfDoc = await PDFDocument.create();
  pdfDoc.setTitle(`${input.certificateTitle} - ${input.fullName}`);
  pdfDoc.setAuthor("KRE8ECH");
  pdfDoc.setSubject(`KRE8ECH ${input.certificateType} Certificate (${input.studentId})`);
  pdfDoc.setCreator("KRE8ECH Certificate Authority");

  // A4 Landscape: 841.89 x 595.28 pt
  const width = 841.89;
  const height = 595.28;
  const page = pdfDoc.addPage([width, height]);

  const fontBold = await pdfDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await pdfDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await pdfDoc.embedFont(StandardFonts.CourierBold);
  const fontItalic = await pdfDoc.embedFont(StandardFonts.TimesRomanItalic);

  const black = rgb(0.071, 0.075, 0.086); // #121316
  const charcoal = rgb(0.125, 0.129, 0.141); // #202124
  const yellow = rgb(0.965, 0.788, 0); // #F6C900
  const ivory = rgb(0.98, 0.976, 0.961); // #FAF9F5
  const muted = rgb(0.42, 0.44, 0.48);
  const borderGray = rgb(0.88, 0.88, 0.89);
  const emerald = rgb(0.04, 0.52, 0.35);

  // Outer warm background sheet
  page.drawRectangle({
    x: 0,
    y: 0,
    width,
    height,
    color: ivory
  });

  // Inner crisp white certificate card
  page.drawRectangle({
    x: 24,
    y: 24,
    width: width - 48,
    height: height - 48,
    color: rgb(1, 1, 1),
    borderColor: charcoal,
    borderWidth: 2.2
  });

  // Inner subtle yellow accent frame
  page.drawRectangle({
    x: 34,
    y: 34,
    width: width - 68,
    height: height - 68,
    borderColor: yellow,
    borderWidth: 1.5
  });

  // Top & Bottom Black Header Accent Corner Bars
  page.drawRectangle({
    x: 24,
    y: height - 38,
    width: width - 48,
    height: 14,
    color: black
  });
  page.drawRectangle({
    x: 24,
    y: height - 42,
    width: width - 48,
    height: 4,
    color: yellow
  });

  // Header Brand Block (Left): KRE8ECH mark + wordmark
  let brandTextX = 64;
  if (input.logoPngBytes && input.logoPngBytes.length > 0) {
    try {
      const pngImage = await pdfDoc.embedPng(input.logoPngBytes);
      const dims = pngImage.scale(40 / pngImage.height);
      page.drawImage(pngImage, {
        x: 62,
        y: height - 110,
        width: dims.width,
        height: dims.height
      });
      brandTextX = 62 + dims.width + 12;
    } catch {
      // Fallback to crisp vector typography if image embed fails
    }
  }

  page.drawText("KRE", {
    x: brandTextX,
    y: height - 92,
    size: 22,
    font: fontBold,
    color: charcoal
  });
  const kreWidth = fontBold.widthOfTextAtSize("KRE", 22);
  page.drawText("8", {
    x: brandTextX + kreWidth + 1,
    y: height - 91,
    size: 24,
    font: fontBold,
    color: yellow
  });
  const eightWidth = fontBold.widthOfTextAtSize("8", 24);
  page.drawText("ECH", {
    x: brandTextX + kreWidth + eightWidth + 2,
    y: height - 92,
    size: 22,
    font: fontBold,
    color: charcoal
  });
  page.drawText("LEARN  •  BUILD  •  INNOVATE", {
    x: brandTextX,
    y: height - 107,
    size: 7.5,
    font: fontBold,
    color: muted
  });

  // Header Right Pill: Certificate Type Badge + Student ID
  const typeBadgeLabel = `${input.certificateType.toUpperCase()} CERTIFICATE`;
  const typeBadgeW = fontBold.widthOfTextAtSize(typeBadgeLabel, 10) + 28;
  page.drawRectangle({
    x: width - 62 - typeBadgeW,
    y: height - 98,
    width: typeBadgeW,
    height: 24,
    color: black,
    borderColor: yellow,
    borderWidth: 1.2
  });
  page.drawText(typeBadgeLabel, {
    x: width - 62 - typeBadgeW + 14,
    y: height - 90,
    size: 10,
    font: fontBold,
    color: yellow
  });

  // Horizontal divider under header
  page.drawLine({
    start: { x: 62, y: height - 126 },
    end: { x: width - 62, y: height - 126 },
    thickness: 0.75,
    color: borderGray
  });

  // Center Main Certificate Headings
  const certHeading = `CERTIFICATE OF ${input.certificateType.toUpperCase()}`;
  const headingW = fontBold.widthOfTextAtSize(certHeading, 24);
  page.drawText(certHeading, {
    x: (width - headingW) / 2,
    y: height - 172,
    size: 24,
    font: fontBold,
    color: charcoal
  });

  const subHeading = "THIS CREDENTIAL IS PROUDLY AWARDED TO";
  const subW = fontBold.widthOfTextAtSize(subHeading, 9.5);
  page.drawText(subHeading, {
    x: (width - subW) / 2,
    y: height - 202,
    size: 9.5,
    font: fontBold,
    color: muted
  });

  // Student Full Name
  const nameSize = input.fullName.length > 26 ? 28 : 34;
  const nameW = fontBold.widthOfTextAtSize(input.fullName, nameSize);
  page.drawText(input.fullName, {
    x: (width - nameW) / 2,
    y: height - 248,
    size: nameSize,
    font: fontBold,
    color: black
  });

  // Gold accent bar under Student Name
  const underlineW = Math.min(460, Math.max(220, nameW + 40));
  page.drawRectangle({
    x: (width - underlineW) / 2,
    y: height - 260,
    width: underlineW,
    height: 3,
    color: yellow
  });

  // Permanent Student ID Pill
  const studentIdText = `STUDENT ID: ${input.studentId}`;
  const sidW = fontMono.widthOfTextAtSize(studentIdText, 11) + 28;
  page.drawRectangle({
    x: (width - sidW) / 2,
    y: height - 292,
    width: sidW,
    height: 22,
    color: ivory,
    borderColor: borderGray,
    borderWidth: 1
  });
  page.drawText(studentIdText, {
    x: (width - sidW) / 2 + 14,
    y: height - 285,
    size: 11,
    font: fontMono,
    color: charcoal
  });

  // Citation Description
  const citation = `For active ${input.certificateType.toLowerCase()} and demonstrated dedication in "${input.programName}" (${input.certificateTitle}) under the KRE8ECH Student Technology & Builder Initiative.`;
  const wrappedLines = wrapText(citation, 74).slice(0, 3);
  let descY = height - 328;
  for (const line of wrappedLines) {
    const lw = fontRegular.widthOfTextAtSize(line, 12);
    page.drawText(line, {
      x: (width - lw) / 2,
      y: descY,
      size: 12,
      font: fontRegular,
      color: charcoal
    });
    descY -= 18;
  }

  // Footer Grid: Left (Issue Date + Ref ID) | Center (Authorized Signature) | Right (Vector QR Code)
  const footerLineY = 126;

  // Left: Issue Date & Reference ID
  page.drawText("ISSUE DATE", {
    x: 64,
    y: 132,
    size: 8,
    font: fontBold,
    color: muted
  });
  page.drawText(formatReadableDate(input.issueDate), {
    x: 64,
    y: 114,
    size: 12,
    font: fontBold,
    color: charcoal
  });
  page.drawText(`Credential Ref: ${input.certificateId}`, {
    x: 64,
    y: 88,
    size: 8.5,
    font: fontMono,
    color: muted
  });
  page.drawText("Status: Digitally Verified", {
    x: 64,
    y: 72,
    size: 8.5,
    font: fontBold,
    color: emerald
  });

  // Center: Authorized Signature
  const sigCenterX = width / 2;
  page.drawText("KRE8ECH Team", {
    x: sigCenterX - fontItalic.widthOfTextAtSize("KRE8ECH Team", 20) / 2,
    y: 132,
    size: 20,
    font: fontItalic,
    color: charcoal
  });
  page.drawLine({
    start: { x: sigCenterX - 95, y: footerLineY },
    end: { x: sigCenterX + 95, y: footerLineY },
    thickness: 1,
    color: charcoal
  });
  const sigName = "AUTHORIZED SIGNATORY";
  page.drawText(sigName, {
    x: sigCenterX - fontBold.widthOfTextAtSize(sigName, 9) / 2,
    y: 110,
    size: 9,
    font: fontBold,
    color: charcoal
  });
  const sigRole = "Program Director • KRE8ECH";
  page.drawText(sigRole, {
    x: sigCenterX - fontRegular.widthOfTextAtSize(sigRole, 8.5) / 2,
    y: 96,
    size: 8.5,
    font: fontRegular,
    color: muted
  });

  // Right: Razor-sharp Vector QR Code linking to /verify-certificate?student_id=...
  const qr = QRCode.create(input.verifyUrl, { errorCorrectionLevel: "M" });
  const modules = qr.modules;
  const qrCount = modules.size;
  const qrBoxSize = 86;
  const qrX = width - 64 - qrBoxSize;
  const qrY = 74;

  // White quiet-zone frame behind QR
  page.drawRectangle({
    x: qrX - 6,
    y: qrY - 6,
    width: qrBoxSize + 12,
    height: qrBoxSize + 12,
    color: rgb(1, 1, 1),
    borderColor: borderGray,
    borderWidth: 1
  });

  const cellSize = qrBoxSize / qrCount;
  for (let r = 0; r < qrCount; r++) {
    for (let c = 0; c < qrCount; c++) {
      if (modules.get(r, c)) {
        page.drawRectangle({
          x: qrX + c * cellSize,
          y: qrY + (qrCount - 1 - r) * cellSize,
          width: cellSize + 0.15,
          height: cellSize + 0.15,
          color: black
        });
      }
    }
  }

  const scanLabel = "SCAN TO VERIFY";
  const scanW = fontBold.widthOfTextAtSize(scanLabel, 7.5);
  page.drawText(scanLabel, {
    x: qrX + (qrBoxSize - scanW) / 2,
    y: 55,
    size: 7.5,
    font: fontBold,
    color: charcoal
  });

  return pdfDoc.save();
}

function hexToRgb(hex: string) {
  const clean = /^#[0-9a-fA-F]{6}$/.test(hex) ? hex : "#202124";
  const r = parseInt(clean.slice(1, 3), 16) / 255;
  const g = parseInt(clean.slice(3, 5), 16) / 255;
  const b = parseInt(clean.slice(5, 7), 16) / 255;
  return rgb(r, g, b);
}

function drawConfiguredOverlayText(
  page: PDFPage,
  text: string,
  field: TemplateTextFieldConfig,
  font: PDFFont,
  pageWidth: number,
  pageHeight: number
) {
  if (!field.enabled) return;
  const fullText = `${field.prefix ?? ""}${text}`.trim();
  if (!fullText) return;

  let size = field.fontSize;
  let textW = font.widthOfTextAtSize(fullText, size);
  const maxAllowedW = pageWidth * 0.84;
  if (textW > maxAllowedW) {
    size = Math.max(8, size * (maxAllowedW / textW));
    textW = font.widthOfTextAtSize(fullText, size);
  }

  const anchorX = (field.xPct / 100) * pageWidth;
  let drawX = anchorX;
  if (field.align === "center") {
    drawX = anchorX - textW / 2;
  } else if (field.align === "right") {
    drawX = anchorX - textW;
  }
  drawX = Math.max(20, Math.min(pageWidth - textW - 20, drawX));

  const drawY = Math.max(
    18,
    Math.min(pageHeight - size - 14, pageHeight - (field.yPct / 100) * pageHeight - size * 0.35)
  );

  page.drawText(fullText, {
    x: drawX,
    y: drawY,
    size,
    font,
    color: hexToRgb(field.color)
  });
}

export interface PersonalizedTemplatePdfInput {
  templateBytes: Uint8Array;
  fileFormat: TemplateFileFormat;
  overlayConfig: TemplateOverlayConfig;
  certificateId: string;
  studentId: string;
  fullName: string;
  certificateTitle: string;
  programName: string;
  certificateType: CertificateType;
  issueDate: string;
  verifyUrl: string;
  createdAtIso?: string;
}

/**
 * Generates an A4 landscape PDF preserving an uploaded PDF, PNG, or JPG design template
 * and overlaying personalized student/program fields, signature area (if configured), and vector QR code.
 * Uses deterministic CreationDate/ModificationDate from createdAtIso/issueDate so regeneration is bit-for-byte invariant.
 */
export async function generatePersonalizedTemplatePdfBytes(
  input: PersonalizedTemplatePdfInput
): Promise<Uint8Array> {
  const outDoc = await PDFDocument.create();
  const parsedDate = input.createdAtIso ? new Date(input.createdAtIso) : new Date(`${input.issueDate}T00:00:00.000Z`);
  const docTimestamp = Number.isFinite(parsedDate.getTime())
    ? parsedDate
    : new Date("2026-01-01T00:00:00.000Z");
  outDoc.setTitle(`${input.certificateTitle} - ${input.fullName}`);
  outDoc.setAuthor("KRE8ECH");
  outDoc.setSubject(`KRE8ECH ${input.certificateType} Certificate (${input.studentId})`);
  outDoc.setCreator("KRE8ECH Certificate Template Engine");
  outDoc.setCreationDate(docTimestamp);
  outDoc.setModificationDate(docTimestamp);

  // A4 Landscape: 841.89 x 595.28 pt
  const width = 841.89;
  const height = 595.28;
  const page = outDoc.addPage([width, height]);

  // 1. Render original uploaded designer template safely onto clean A4 canvas
  if (input.fileFormat === "pdf") {
    const [embeddedPage] = await outDoc.embedPdf(input.templateBytes, [0]);
    const dims = embeddedPage.scale(1);
    const scale = Math.min(width / dims.width, height / dims.height);
    const drawW = dims.width * scale;
    const drawH = dims.height * scale;
    page.drawPage(embeddedPage, {
      x: (width - drawW) / 2,
      y: (height - drawH) / 2,
      width: drawW,
      height: drawH
    });
  } else {
    const embeddedImage =
      input.fileFormat === "png"
        ? await outDoc.embedPng(input.templateBytes)
        : await outDoc.embedJpg(input.templateBytes);
    const dims = embeddedImage.scale(1);
    const scale = Math.min(width / dims.width, height / dims.height);
    const drawW = dims.width * scale;
    const drawH = dims.height * scale;
    page.drawImage(embeddedImage, {
      x: (width - drawW) / 2,
      y: (height - drawH) / 2,
      width: drawW,
      height: drawH
    });
  }

  // 2. Load fonts
  const fontBold = await outDoc.embedFont(StandardFonts.HelveticaBold);
  const fontRegular = await outDoc.embedFont(StandardFonts.Helvetica);
  const fontMono = await outDoc.embedFont(StandardFonts.CourierBold);
  const fontItalic = await outDoc.embedFont(StandardFonts.TimesRomanItalic);

  const cfg = input.overlayConfig;

  // 3. Draw configured dynamic student & credential overlays
  drawConfiguredOverlayText(
    page,
    input.certificateTitle,
    cfg.certificateTitle,
    cfg.certificateTitle.bold ? fontBold : fontRegular,
    width,
    height
  );
  drawConfiguredOverlayText(
    page,
    input.fullName,
    cfg.studentName,
    cfg.studentName.bold ? fontBold : fontRegular,
    width,
    height
  );
  drawConfiguredOverlayText(
    page,
    input.studentId,
    cfg.studentId,
    fontMono,
    width,
    height
  );
  drawConfiguredOverlayText(
    page,
    input.programName,
    cfg.programName,
    cfg.programName.bold ? fontBold : fontRegular,
    width,
    height
  );
  drawConfiguredOverlayText(
    page,
    formatReadableDate(input.issueDate),
    cfg.issueDate,
    cfg.issueDate.bold ? fontBold : fontRegular,
    width,
    height
  );

  // 4. Authorized Signature Area (if configured & enabled)
  if (cfg.signatureArea.enabled) {
    const sig = cfg.signatureArea;
    const sigColor = hexToRgb(sig.color);
    const centerX = Math.max(95, Math.min(width - 95, (sig.xPct / 100) * width));
    const lineY = Math.max(42, Math.min(height - 50, height - (sig.yPct / 100) * height));
    const sigTextSize = Math.min(24, Math.max(12, sig.fontSize + 7));
    const signerW = fontItalic.widthOfTextAtSize(sig.signerName, sigTextSize);

    page.drawText(sig.signerName, {
      x: centerX - signerW / 2,
      y: lineY + 7,
      size: sigTextSize,
      font: fontItalic,
      color: sigColor
    });
    page.drawLine({
      start: { x: centerX - 78, y: lineY },
      end: { x: centerX + 78, y: lineY },
      thickness: 0.9,
      color: sigColor
    });
    const titleSize = Math.max(7.5, Math.min(13, sig.fontSize - 1));
    const titleW = fontBold.widthOfTextAtSize(sig.signerTitle, titleSize);
    page.drawText(sig.signerTitle, {
      x: centerX - titleW / 2,
      y: lineY - titleSize - 4,
      size: titleSize,
      font: fontBold,
      color: sigColor
    });
  }

  // 5. Auto-generated Vector QR Code linking to public verification page
  if (cfg.qrCode.enabled) {
    const qrCfg = cfg.qrCode;
    const qr = QRCode.create(input.verifyUrl, { errorCorrectionLevel: "M" });
    const modules = qr.modules;
    const qrCount = modules.size;
    const qrBoxSize = qrCfg.sizePt;

    const qrLeft = Math.max(
      18,
      Math.min(width - qrBoxSize - 18, (qrCfg.xPct / 100) * width - qrBoxSize / 2)
    );
    const qrBottom = Math.max(
      24,
      Math.min(height - qrBoxSize - 18, height - (qrCfg.yPct / 100) * height - qrBoxSize / 2)
    );

    // Crisp white quiet-zone frame behind QR so codes scan cleanly over any artwork
    page.drawRectangle({
      x: qrLeft - 5,
      y: qrBottom - 5,
      width: qrBoxSize + 10,
      height: qrBoxSize + 10,
      color: rgb(1, 1, 1),
      borderColor: rgb(0.86, 0.86, 0.86),
      borderWidth: 0.75
    });

    const cellSize = qrBoxSize / qrCount;
    for (let r = 0; r < qrCount; r++) {
      for (let c = 0; c < qrCount; c++) {
        if (modules.get(r, c)) {
          page.drawRectangle({
            x: qrLeft + c * cellSize,
            y: qrBottom + (qrCount - 1 - r) * cellSize,
            width: cellSize + 0.15,
            height: cellSize + 0.15,
            color: rgb(0.071, 0.075, 0.086)
          });
        }
      }
    }

    if (qrCfg.includeLabel) {
      const scanLabel = "SCAN TO VERIFY";
      const scanW = fontBold.widthOfTextAtSize(scanLabel, 7);
      page.drawRectangle({
        x: qrLeft - 5,
        y: qrBottom - 16,
        width: qrBoxSize + 10,
        height: 11,
        color: rgb(1, 1, 1)
      });
      page.drawText(scanLabel, {
        x: qrLeft + (qrBoxSize - scanW) / 2,
        y: qrBottom - 13,
        size: 7,
        font: fontBold,
        color: rgb(0.125, 0.129, 0.141)
      });
    }
  }

  return outDoc.save();
}
