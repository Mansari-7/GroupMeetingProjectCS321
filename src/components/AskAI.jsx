"use client";
import { useState } from "react";
import { askAI } from "@/app/assistant";

// A ✦ button. Clicking it sends the question + the data next to it (context) to the AI
// and shows both in a pop-up. side = "right-0" or "left-0" picks which way the pop-up opens.
export default function AskAI({ question, context, side = "right-0" }) {
	const [open, setOpen] = useState(false);
	const [answer, setAnswer] = useState("");

	async function toggle() {
		if (open) {
			setOpen(false);
			return;
		}
		setOpen(true);
		setAnswer("Thinking...");
		setAnswer(await askAI(question, context));
	}

	return (
		<span className="relative inline-block">
			<button type="button" onClick={toggle} title="Ask AI" className="px-1">✦</button>
			{open && (
				<div className={`absolute top-full ${side} z-30 mt-1 w-60 border bg-white p-2 text-black`}>
					<p className="font-bold">Q: {question}</p>
					<p className="mt-1">A: {answer}</p>
				</div>
			)}
		</span>
	);
}
