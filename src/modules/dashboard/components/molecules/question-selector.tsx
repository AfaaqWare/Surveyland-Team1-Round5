"use client";
import React from "react";
import { useState } from "react";
import Title from "@/shared/components/atoms/Title";

export default function QuestionSelector() {
  const [value, setValue] = useState("");
  const [type, setType] = useState("comment");

  return (
    <div className="ds-bg p-7 rounded-md w-full">
      <div className="flex gap-2 w-full max-w-md items-center min-w-full">
        <Title size="md">Q1</Title>

        <div className="flex gap-3 ds-border-gray w-full">
          <input
            type="text"
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="Enter Your Question"
            className="flex-1 px-3 py-2 ds-border-gray-right"
          />

          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="px-3 py-2 mr-2"
          >
            <option className="ds-bg" value="msq">
              Multi Choice
            </option>
            <option className="ds-bg" value="text">
              Comment Box
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
