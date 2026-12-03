"use client";
import { joinSession, leaveSession } from "@/app/actions";
import AskAI from "@/components/AskAI";

export default function ResultsDisplay({ sessions, prefs, onMemberChange }) {
	/*
	Event handlers
	When the user presses join/leave (in this client component):
	1. joinSession()/leaveSession() server action is called and the database is updated
	2. Client is updated to reflect this server action
	*/
  async function handleJoin(session) {
    const members = await joinSession(session.id, "You");
    onMemberChange(session.id, members);
  }
  async function handleLeave(session) {
    const members = await leaveSession(session.id, "You");
    onMemberChange(session.id, members);
  }

	//When the database has no sessions available
  if (sessions.length == 0) {
    return (
      <main>
        <p className="px-2 font-bold">No sessions found.</p>
      </main>
    );
  }

  return (
    <main className="flex flex-col gap-2 overflow-y-auto">
      <span className="flex w-full items-center gap-1">
        <p className="px-2 font-bold">Results shown below.</p>
				<AskAI
					question="Which session should I join first?"
					context={{ userPreferences: prefs, searchResults: sessions }}
					side="left-0"
				/>
      </span>
      {sessions.map((session) => (
        <SessionResult
          key={session.id}
          session={session}
					prefs={prefs}
          onJoin={() => handleJoin(session)}
					onLeave={() => handleLeave(session)}
        />
      ))}
    </main>
  );
}

function SessionResult({ session, prefs, onJoin, onLeave }) {
	const joined = session.members.includes("You");
	const isFull = session.members.length >= session.capacity;

  return (
    <article className="border rounded-sm bg-[rgb(248,255,216)]">
      <div className="flex">
        {/* Session Title */}
        <div className="p-2">
          <h1 className="font-extrabold">{session.name}</h1>
          <div>
            <span className="flex gap-1">
              <p>⏱︎ {session.time}</p>
            </span>
            <span className="flex gap-1">
              <p>🌐︎ {session.location}</p>
            </span>
          </div>
        </div>

        {/* Compatibility Score and Join Button */}
        <div className="flex flex-col ml-auto mr-2 gap-1">
					<div className="ml-auto mt-2 flex items-center gap-1">
						<p>{session.compatibility}% Match</p>
						<AskAI
							question="Why is this session a match for me?"
							context={{ userPreferences: prefs, thisSession: session }}
						/>
					</div>

          {joined ? (
						<div>
							<button
								type="button"
								onClick={onLeave}
								className="join-button"
							>
								Leave
							</button>
							<p className="ml-auto text-sm font-semibold text-[#315510]">✔ Joined</p>
						</div>
          ) : (
						<button
							type="button"
							onClick={onJoin}
							className={isFull ? "full-button" : "join-button"}
							disabled={isFull}
						>
							{isFull ? "Full": "Join"}
						</button>
					)}
        </div>
      </div>

      {/* SessionMembers and StudyProfile */}
      <div className="flex p-2 gap-2">
        <SessionMembers members={session.members} capacity={session.capacity} />
        <div className="border-l border-dashed px-2 ml-auto">
          <StudyProfile session={session} />
        </div>
      </div>
    </article>
  );
}

function StudyProfile({ session }) {
  return (
    <div className="grid grid-cols-[auto_1fr] gap-x-5 w-36">
      <p className="font-bold text-gray-600">Subject</p>
      <p className="text-right">{session.course.replace(" ", "")}</p>

      <p className="font-bold text-gray-600">Style</p>
      <p className="text-right">{session.style}</p>

			<span className="flex items-start gap-0.5">
				<p className="font-bold text-gray-600">Topics</p>
				<AskAI
					question="What do these topics mean?"
					context={{ course: session.course, topics: session.topics }}
				/>
			</span>
      <p className="text-right">{session.topics}</p>
    </div>
  );
}

function SessionMembers({ members, capacity }) {
  return (
    <section className="mr-2">
      <div className="flex flex-wrap gap-1 mt-1 mb-1">
        {members.map((name) => (
          <div key={name} className="flex gap-1">
            <span className="flex justify-center items-center w-6 h-6 rounded-full bg-[rgb(209,232,98)] text-[10px] text-[#3f5400]">
              {name
                .split(" ")
                .map((part) => part[0])
                .join("")}
            </span>
            <p className="mt-1">{name}</p>
          </div>
        ))}
      </div>
      <p>{members.length}/{capacity} members</p>
    </section>
  );
}