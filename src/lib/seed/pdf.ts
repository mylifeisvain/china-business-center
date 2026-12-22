import { readFile } from "node:fs/promises";
import path from "node:path";
import fontkit from "@pdf-lib/fontkit";
import { PDFDocument, rgb } from "pdf-lib";

let fontBytes: Buffer | null = null;

async function loadFont(): Promise<Buffer> {
  if (!fontBytes) {
    fontBytes = await readFile(path.join(process.cwd(), "data/fonts/NotoSansKR-Regular.otf"));
  }
  return fontBytes;
}

function wrapText(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  for (const paragraph of text.split("\n")) {
    if (!paragraph) {
      lines.push("");
      continue;
    }
    let current = "";
    for (const char of paragraph) {
      current += char;
      if (current.length >= maxChars) {
        lines.push(current);
        current = "";
      }
    }
    if (current) lines.push(current);
  }
  return lines;
}

export async function buildSamplePdf(input: {
  title: string;
  category: string;
  body: string;
}): Promise<Buffer> {
  const pdf = await PDFDocument.create();
  pdf.registerFontkit(fontkit);
  const font = await pdf.embedFont(await loadFont(), { subset: true });
  const pageSize: [number, number] = [595.28, 841.89];
  let page = pdf.addPage(pageSize);
  const navy = rgb(0.059, 0.145, 0.267);
  const accent = rgb(0.102, 0.227, 0.4);
  const ink = rgb(0.278, 0.333, 0.412);

  const drawHeader = () => {
    page.drawRectangle({ x: 0, y: 792, width: 595.28, height: 50, color: navy });
    page.drawRectangle({ x: 0, y: 788, width: 595.28, height: 4, color: accent });
    page.drawText("한국외국어대학교 차이나비즈니스센터", {
      x: 48,
      y: 812,
      size: 11,
      font,
      color: rgb(1, 1, 1),
    });
  };

  drawHeader();
  page.drawText(input.category, { x: 48, y: 750, size: 11, font, color: accent });
  const titleLines = wrapText(input.title, 22);
  let y = 722;
  for (const line of titleLines) {
    page.drawText(line, { x: 48, y, size: 18, font, color: navy });
    y -= 26;
  }
  y -= 8;
  page.drawLine({ start: { x: 48, y }, end: { x: 547, y }, thickness: 1, color: accent });
  y -= 28;

  const bodyLines = wrapText(input.body, 34);
  for (const line of bodyLines) {
    if (y < 64) {
      page = pdf.addPage(pageSize);
      drawHeader();
      y = 760;
    }
    page.drawText(line || " ", { x: 48, y, size: 11, font, color: ink });
    y -= 18;
  }

  page.drawText("본 문서는 미리보기용 샘플 자료입니다. 실제 발간물로 대체될 예정입니다.", {
    x: 48,
    y: 36,
    size: 9,
    font,
    color: rgb(0.4, 0.42, 0.46),
  });

  return Buffer.from(await pdf.save());
}
