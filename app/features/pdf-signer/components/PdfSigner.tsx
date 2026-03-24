import { Form, useActionData, useNavigation } from "react-router";
import { useEffect, useCallback, useState } from "react";
import { Button } from "~/components/ui/Button";
import { Alert } from "~/components/ui/Alert";
import { FileUploadZone } from "~/components/ui/FileUploadZone";
import { SuccessIcon, ViewIcon } from "~/components/ui/Icons";

export default function PdfSigner() {
  const [selectedFileName, setSelectedFileName] = useState<string | null>(null);
  const actionData = useActionData() as {
    success?: boolean;
    error?: string;
    fileName?: string;
    signedFileBase64?: string;
  };
  const navigation = useNavigation();
  const isUploading = navigation.state === "submitting";

  const openPdfInNewTab = useCallback(() => {
    if (!actionData?.signedFileBase64) return;

    try {
      const byteArray = Uint8Array.from(
        atob(actionData.signedFileBase64),
        (c) => c.charCodeAt(0)
      );
      const blob = new Blob([byteArray], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      window.open(url, "_blank");
    } catch (e) {
      console.error("Error opening PDF:", e);
    }
  }, [actionData?.signedFileBase64]);

  useEffect(() => {
    if (actionData?.success && actionData?.signedFileBase64) {
      openPdfInNewTab();
    }
  }, [actionData, openPdfInNewTab]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    setSelectedFileName(file ? file.name : null);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-50 dark:bg-gray-900">
      <div className="w-full max-w-md p-8 space-y-8 bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-100 dark:border-gray-700">
        <header className="text-center space-y-2">
          <h1 className="text-3xl font-extrabold tracking-tight text-gray-900 dark:text-white">
            PDF SIGNER
          </h1>
          <p className="text-gray-500 dark:text-gray-400">
            Upload your PDF to sign it
          </p>
        </header>

        <Form method="post" encType="multipart/form-data" className="space-y-6">
          <FileUploadZone
            name="pdf-file"
            selectedFileName={selectedFileName}
            onFileChange={handleFileChange}
          />

          <Button type="submit" isLoading={isUploading}>
            Upload and Sign
          </Button>
        </Form>

        {actionData?.error && (
          <Alert type="error">{actionData.error}</Alert>
        )}

        {actionData?.success && (
          <div className="space-y-4">
            <Alert type="success">
              <div className="flex items-center space-x-2">
                <SuccessIcon className="text-green-500" />
                <p className="font-medium">File signed successfully!</p>
              </div>
            </Alert>

            <Button variant="success" onClick={openPdfInNewTab}>
              <ViewIcon className="mr-2" />
              View Signed PDF
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
