"use client";

import { useState } from "react";

interface TodoInputProps {
  onAdd: (text: string) => void;
}

export default function TodoInput({ onAdd }: TodoInputProps) {
  const [text, setText] = useState("");

  return (
    <div className="flex gap-2 mt-5">
      <input
        className="border px-3 py-2 rounded w-full"
        placeholder="Enter a todo..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <button
        className="bg-blue-600 text-white px-4 py-2 rounded"
        onClick={() => {
          if (!text.trim()) return;
          onAdd(text);
          setText("");
        }}
      >
        Add
      </button>
    </div>
  );
}
