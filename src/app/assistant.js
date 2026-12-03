"use server";
import ollama from "ollama";

const instructions = `You are the Study Session Finder assistant.
Answer in at most 3 short plain-text sentences, using only the context you are given. Do not ask follow-up questions.
Match score (out of 100): course 40, capacity 20, location 20, meeting time 20.
Time points shrink the further a session is from the chosen time and reach 0 at 48 hours apart.
Results are sorted by match score, highest first. "You" is the current user.`;

export async function askAI(question, context) {
	try {
		const res = await ollama.chat({
			model: "qwen3:4b-instruct",
			think: false,
			messages: [
				{ role: "system", content: instructions },
				{ role: "user", content: `Context: ${JSON.stringify(context)}\n\nQuestion: ${question}` },
			],
		});
		return res.message.content;
	} catch {
		return "The AI service is unavailable. Make sure Ollama is running.";
	}
}
