"use client";

import { useRef, useState } from "react";
import Button from "@/shared/components/atoms/Button";
import Image from "next/image";
import addCoverIcon from "@/assets/icons/add-cover.svg";

export default function AddCoverBtn() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState();

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFile(event.target.files?.[0]);

    if (file) {
      console.log(file);
      // TODO: upload logic here

      // reset file
      setFile({});
    }
  };
  return (
    <>
      <div className="flex gap-2 items-center">
        <Button
          className="flex gap-3 ds-border-md ds-bg"
          variant="ghost"
          onClick={handleButtonClick}
        >
          <Image src={addCoverIcon} alt="image icon" /> <span>Add Cover</span>
        </Button>
        {file ? <span>{file.name}</span> : ""}
      </div>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={handleFileChange}
      />
    </>
  );
}
