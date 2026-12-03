'use client'
import TopBar from "@/components/TopBar";
import PreferencesBar from "@/components/PreferencesBar";
import ResultsDisplay from "@/components/ResultsDisplay";
import { useState } from 'react';
import QuestionForm from "./QuestionForm";

export default function HomeClient({ initialSessions }) {
	//Stores current sessions state
	const [sessions, setSessions] = useState(initialSessions);
	const [prefs, setPrefs] = useState({}); // current preferences, used as AI context

	function handleSearch(newSessions, newPrefs) {
		setSessions(newSessions);
		setPrefs(newPrefs);
	}

	//The members in a session are updated and sent back to client
	function changeMembers(id, members) {
		setSessions(sessions.map((session) => (session.id === id ? {...session, members: members} : session)))
	}

	return (
		<div className="app flex flex-col gap-4 h-screen">
			<TopBar />
			<div className="flex min-h-0 pb-2">
				<div className="self-start">
					<PreferencesBar onSearch={handleSearch} sessions={sessions}/>
				</div>
				<ResultsDisplay sessions={sessions} prefs={prefs} onMemberChange={changeMembers}/>
			</div>
		</div>
	);
}
