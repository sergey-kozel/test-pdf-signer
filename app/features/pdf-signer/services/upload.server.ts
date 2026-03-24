import { PDFDocument, rgb, degrees, StandardFonts } from "pdf-lib";
import type { ActionFunctionArgs } from "react-router";

export async function uploadPdfAction({ request }: ActionFunctionArgs) {
  const formData = await request.formData();
  const file = formData.get("pdf-file") as File;

  if (!file || file.type !== "application/pdf") {
    return {
      error: "Please upload a valid PDF file.",
    };
  }

  try {
    const arrayBuffer = await file.arrayBuffer();
    const pdfDoc = await PDFDocument.load(arrayBuffer);
    const helveticaFont = await pdfDoc.embedFont(StandardFonts.HelveticaBold);

    const pages = pdfDoc.getPages();
    const text = "FAKE SIGNED";
    const fontSize = 60;

    for (const page of pages) {
      const { width, height } = page.getSize();
      
      page.drawText(text, {
        x: width / 2 - 150,
        y: height / 2 - 50,
        size: fontSize,
        font: helveticaFont,
        color: rgb(0.9, 0.1, 0.1),
        rotate: degrees(45),
        opacity: 0.4,
      });
    }

    const pdfBytes = await pdfDoc.save();
    const base64 = Buffer.from(pdfBytes).toString("base64");

    return {
      success: true,
      fileName: `signed_${file.name}`,
      fileSize: pdfBytes.length,
      signedFileBase64: base64,
    };
  } catch (error) {
    console.error("PDF Signing error:", error);
    return {
      error: "Failed to process and sign the PDF file.",
    };
  }
}
