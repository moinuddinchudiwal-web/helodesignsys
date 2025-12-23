"use client";

import FileUpload from "@/components/common/FileUpload";
import { useState } from "react";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <FileUpload
        label="Upload files"
        infoText="Accepts .png, .jpg, .pdf"
        accept=".png,.jpg,.jpeg,.pdf"
        variant="dropzone"
        multiple
        onChange={(files) => {
          console.log("files", files);
        }}
      />
    </div>
  );
}
