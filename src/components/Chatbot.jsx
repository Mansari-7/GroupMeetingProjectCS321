"use client";
import { useState } from "react";

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="fixed bottom-5 right-5">
      {isOpen && (
        <div className="bg-white border rounded-lg p-4 mb-2">
          <h2>AI Chatbot</h2>
          <input
            type="text"
            placeholder="Ask a question"
            className="border p-2"
          />
          <button onClick={() => setIsOpen(false)}>Close</button>
        </div>
      )}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-blue-700 text-white p-3 rounded-lg"
      >
        Ask AI
      </button>
    </div>
  );
}
