"use client";

import { Upload, X } from "lucide-react";
import { ChangeEvent, DragEvent, useRef, useState } from "react";

interface FileUploadProps {
  label?: string;
  infoText?: string;
  accept?: string;
  error?: string;
  multiple?: boolean;
  variant?: "button" | "dropzone";
  required?: boolean;
  disabled?: boolean;
  maxSize?: number;
  maxFiles?: number;
  validationMessage?: string;
  onChange?: (files: File[]) => void;
}

const FileUpload = ({
  label,
  infoText,
  accept = ".png,.jpg,.jpeg,.pdf",
  error,
  multiple = false,
  variant = "button",
  required = false,
  disabled = false,
  maxSize = 5,
  maxFiles = 5,
  validationMessage = "Upload failed. Invalid file format",

  onChange,
}: FileUploadProps) => {
  const [files, setFiles] = useState<File[]>([]);
  const [fileTypeError, setFileTypeError] = useState(error);
  const [isDragging, setIsDragging] = useState(false);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const allowed = accept.replace(/\s/g, "").split(",");

  const validateFiles = (selectedFiles: FileList) => {
    let validFiles: File[] = [];
    let hasError = false;

    Array.from(selectedFiles).forEach((file) => {
      const ext = "." + file.name.split(".").pop()?.toLowerCase();

      if (!allowed.includes(ext)) {
        hasError = true;
        setFileTypeError(validationMessage);
        return;
      }

      if (file.size / (1024 * 1024) > maxSize) {
        hasError = true;
        setFileTypeError(`File too large. Max size ${maxSize}MB`);
        return;
      }

      validFiles.push(file);
    });

    if (hasError) return null;
    setFileTypeError("");

    return validFiles;
  };

  const updateFiles = (newFiles: File[]) => {
    let updated = multiple ? [...files, ...newFiles] : newFiles.slice(0, 1);

    if (updated.length > maxFiles) {
      setFileTypeError(`Maximum ${maxFiles} files allowed`);
      return;
    }

    setFiles(updated);
    onChange?.(updated);
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const validFiles = validateFiles(e.target.files);
    if (!validFiles) return;

    updateFiles(validFiles);

    e.target.value = "";
  };

  const onDragOver = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (disabled) return;
    setIsDragging(true);
  };

  const onDragLeave = () => setIsDragging(false);

  const onDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    if (disabled) return;

    setIsDragging(false);

    if (!e.dataTransfer.files) return;

    const validFiles = validateFiles(e.dataTransfer.files);
    if (!validFiles) return;

    updateFiles(validFiles);
  };

  const removeFile = (index: number) => {
    const updated = files.filter((_, i) => i !== index);
    setFiles(updated);
    onChange?.(updated);
  };

  const handlePreview = (file: File) => {
    const url = URL.createObjectURL(file);
    window.open(url, "_blank");
    setTimeout(() => URL.revokeObjectURL(url), 5000);
  };

  return (
    <div className="space-y-2 w-full max-w-md opacity-100">
      {label && (
        <label className="font-medium text-sm flex gap-1">
          {label}
          {required && <span className="text-red-500">*</span>}
        </label>
      )}

      {infoText && <p className="text-gray-500 text-sm">{infoText}</p>}

      {variant === "button" && (
        <label
          className={`border border-gray-300 rounded-lg px-4 py-3 flex items-center justify-center cursor-pointer transition ${
            disabled ? "cursor-not-allowed opacity-50" : "hover:bg-gray-50"
          }`}
        >
          <div className="flex items-center gap-2 text-gray-700">
            <Upload size={18} />
            <span>{multiple ? "Browse Files" : "Browse"}</span>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept={accept}
            multiple={multiple}
            disabled={disabled}
            required={required}
            className="hidden"
            onChange={handleFileChange}
          />
        </label>
      )}

      {variant === "dropzone" && (
        <div
          className={`border-2 rounded-lg p-6 flex flex-col items-center justify-center transition ${
            isDragging ? "border-blue-500 bg-blue-50" : "border-dashed border-gray-300"
          } ${disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"}`}
          onDragOver={onDragOver}
          onDragLeave={onDragLeave}
          onDrop={onDrop}
          onClick={() => fileInputRef.current?.click()}
        >
          <Upload size={26} className="mb-2 text-gray-600" />

          <p className="text-gray-700 text-sm text-center">Drag & drop or browse files</p>
          <p className="text-gray-500 text-xs">Accepts {accept}</p>

          <label
            className={`mt-3 px-4 py-2 bg-black text-white rounded-md text-sm cursor-pointer ${
              disabled ? "opacity-40 cursor-not-allowed" : "hover:bg-opacity-80"
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            Browse
            <input
              ref={fileInputRef}
              type="file"
              accept={accept}
              multiple={multiple}
              required={required}
              disabled={disabled}
              className="hidden"
              onChange={handleFileChange}
            />
          </label>
        </div>
      )}

      {fileTypeError && (
        <p className="text-red-600 text-sm flex items-center mt-1">{fileTypeError}</p>
      )}

      {files.length > 0 && (
        <div className="space-y-3 mt-3">
          {files.map((file, index) => (
            <div
              key={index}
              className="border border-gray-300 p-3 rounded-lg flex items-center justify-between bg-gray-50"
            >
              <div className="flex items-center gap-3">
                <div className="bg-gray-200 rounded-md w-10 h-10 flex items-center justify-center">
                  <Upload size={20} className="text-gray-600" />
                </div>

                <div>
                  <p className="text-sm font-medium">{file.name}</p>
                  <button
                    onClick={() => handlePreview(file)}
                    className="text-blue-600 text-sm underline cursor-pointer"
                  >
                    Preview
                  </button>
                </div>
              </div>

              {!disabled && (
                <button onClick={() => removeFile(index)}>
                  <X
                    size={20}
                    className="text-gray-600 cursor-pointer hover:text-black"
                  />
                </button>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FileUpload;
