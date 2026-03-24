import type { ActionFunctionArgs } from "react-router";
import PdfSigner from "~/features/pdf-signer/components/PdfSigner";
import { uploadPdfAction } from "~/features/pdf-signer/services/upload.server";

export async function action(args: ActionFunctionArgs) {
  return await uploadPdfAction(args);
}

export default function PdfSignerRoute() {
  return <PdfSigner />;
}
