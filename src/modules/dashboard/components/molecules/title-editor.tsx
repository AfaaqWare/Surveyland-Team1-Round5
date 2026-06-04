"use client";
import React, { useState } from "react";
import Button from "@/shared/components/atoms/Button";
import Input from "@/shared/components/atoms/Input";

export default function TitleEditor() {
  const [isEditMode, setIsEditMode] = useState(false);
  const [title, setTitle] = useState("untitled");

  function inputHandler(e) {
    setTitle(e.target.value);
  }
  function btnHandler(e) {
    setIsEditMode((prev) => !prev);
  }

  return (
    <div className="ds-bg py-3.5 px-4.5 rounded-md w-full flex items-center justify-between">
      {isEditMode ? (
        <Input
          type="text"
          value={title}
          className="max-w-md px-3"
          onChange={inputHandler}
        />
      ) : (
        <span>{title}</span>
      )}
      <Button size="md" onClick={btnHandler}>
        {isEditMode ? "Save" : "Edit"}
      </Button>
    </div>
  );
}
