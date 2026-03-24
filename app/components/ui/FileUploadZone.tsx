import React from "react";
import { FileIcon, UploadIcon } from "./Icons";

interface FileUploadZoneProps {
  selectedFileName: string | null;
  onFileChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  accept?: string;
  maxSizeText?: string;
  name: string;
}

export const FileUploadZone: React.FC<FileUploadZoneProps> = ({
  selectedFileName,
  onFileChange,
  accept = "application/pdf",
  maxSizeText = "MAX. 10MB",
  name,
}) => {
  return (
    <div className="flex flex-col items-center justify-center w-full">
      <label
        htmlFor={name}
        className={`flex flex-col items-center justify-center w-full h-48 border-2 border-dashed rounded-xl cursor-pointer transition-colors ${
          selectedFileName
            ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20"
            : "border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700"
        }`}
      >
        <div className="flex flex-col items-center justify-center pt-5 pb-6 px-4 text-center">
          {selectedFileName ? (
            <>
              <FileIcon size={40} className="mb-4 text-blue-500" />
              <p className="mb-2 text-sm text-blue-600 dark:text-blue-400 font-medium truncate max-w-full">
                {selectedFileName}
              </p>
              <p className="text-xs text-blue-500 dark:text-blue-500">
                Click to change file
              </p>
            </>
          ) : (
            <>
              <UploadIcon size={40} className="mb-4 text-gray-400" />
              <p className="mb-2 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-semibold">Click to select file</span>
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                {maxSizeText}
              </p>
            </>
          )}
        </div>
        <input
          id={name}
          name={name}
          type="file"
          accept={accept}
          className="hidden"
          required
          onChange={onFileChange}
        />
      </label>
    </div>
  );
};
