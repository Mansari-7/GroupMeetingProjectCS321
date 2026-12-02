'use client'
import TopBar from "@/components/TopBar";
import PreferencesBar from "@/components/PreferencesBar";
import ResultsDisplay from "@/components/ResultsDisplay";
import { useState } from 'react';

export default function HomeClient({ initialSessions }) {
	//Stores current sessions state
	const [sessions, setSessions] = useState(initialSessions);

	//The members in a session are updated and sent back to client
	function changeMembers(id, members) {
		setSessions(sessions.map((session) => (session.id === id ? {...session, members: members} : session)))
	}

	return (
		<div className="app flex flex-col gap-4 h-screen">
			<TopBar />
			<div className="flex min-h-0 pb-2">
				<div className="self-start">
					<PreferencesBar onSearch={setSessions}/>
				</div>
				<ResultsDisplay sessions={sessions} onMemberChange={changeMembers}/>
			</div>
		</div>
	);
}
