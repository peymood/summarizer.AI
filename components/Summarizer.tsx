"use client";

import { useState } from "react";
import { summarize } from "@/lib/summarizer";

export default function Summarizer() {
  const [text, setText] = useState("");
  const [summary, setSummary] = useState("");
  const [loading, setLoading] = useState(false);

  const textGeneration = async () => {
    if (!text.trim()) return;

    setLoading(true);

    try {
      const result = await summarize(text);

      setSummary(result[0].summary_text);
      setText("");
    } catch (err) {
      console.error(err);
      setSummary("Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-screen flex flex-col">
      {/* Header */}
      <div className="py-5 border-b">
        <h1 className="text-center text-3xl font-bold">AI Text Summarizer</h1>
      </div>

      {/* Summary */}
      <div className="overflow-y-auto p-4">
        {summary ? (
          <div className="max-w-4xl mx-auto border rounded-xl p-6">
            {summary}
          </div>
        ) : (
          <p className="text-center text-gray-500 mt-10">
            Your summary will appear here...
          </p>
        )}
      </div>

      {/* Input */}
      <div className="border-t p-5">
        <div className="max-w-4xl mx-auto flex gap-3">
          <textarea
            className="w-full min-h-32 border rounded-xl p-3 resize-none"
            placeholder="Write your text..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          
          <button
            onClick={textGeneration}
            disabled={loading}
            className="bg-blue-600 text-white px-6 rounded-xl cursor-pointer max-h-24 "
          >
            {loading ? "Loading..." : "Summarize"}
          </button>
        </div>
      </div>
    </div>
  );
}
