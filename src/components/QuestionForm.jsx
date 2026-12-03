"use client";

import { useState } from "react";
import { askAI } from "@/app/assistant";

export default function QuestionForm() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();

    const trimmedQuestion = question.trim();

    if (!trimmedQuestion || isLoading) return;

    setIsLoading(true);
    setError("");
    setAnswer("");

    try {
      const aiResponse = await askAI(trimmedQuestion);
      setAnswer(aiResponse);
    } catch {
      setError("Unable to get an AI response. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-4 p-4">
      <form onSubmit={handleSubmit} className="flex flex-col gap-2">
        <label htmlFor="ai-question" className="font-semibold">
          Ask the AI Assistant
        </label>

        <textarea
          id="ai-question"
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          placeholder="Ask a question about study sessions..."
          rows={3}
          className="w-full rounded-md border border-gray-300 p-3 text-black bg-white"
        />

        <button
          type="submit"
          disabled={!question.trim() || isLoading}
          className="rounded-md bg-[#a2c753] px-4 py-2 font-semibold text-black disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isLoading ? "Sending..." : "Send"}
        </button>
      </form>

      <div className="flex flex-col gap-2">
        <h3 className="font-semibold">AI Response</h3>

        <div
          aria-live="polite"
          className="min-h-24 whitespace-pre-wrap rounded-md border border-gray-300 bg-white p-3 text-black"
        >
          {isLoading
            ? "Thinking..."
            : error || answer || "The AI response will appear here."}
        </div>
      </div>
    </div>
  );
}
