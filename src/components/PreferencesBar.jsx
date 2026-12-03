"use client";

import { useState } from "react";
import { getSessions } from "@/app/actions";
import AskAI from "@/components/AskAI";

const COURSES = [
	"CS 110", "CS 112", "CS 211", "CS 262", "CS 310", "CS 321", "CS 330", "CS 367", "CS 471", "CS 483",
	"MATH 113", "MATH 114", "MATH 125", "MATH 203", "PHYS 106", "PHYS 160",
	"ECE 301", "ECE 285", "STAT 344", "IT 104",
];

export default function PreferencesBar({ onSearch, sessions }) {
	//Store a local variable for the current preferences state
	const defaultPrefs = {
    capacity: "",
    location: "",
    course: "",
    meetingTime: "",
  };
  const [preferences, setPreferences] = useState(defaultPrefs);

	//Event handler
	//When user changes their preferences:
	// 1. preferences are updated and getSessions() server action is called
	// 2. The new sessions and preferences are sent back to server to be sent as a prop to update the resultsdisplay client component
  async function handleChange(event) {
    const { name, value } = event.target;

		const newPreferences = {...preferences, [name]: value };
    setPreferences(newPreferences);

		const newSessions = await getSessions(newPreferences);
		onSearch(newSessions, newPreferences);
  }

  return (
    <aside className="sidenav mr-4 flex flex-col gap-1">
      <section className="bg-[rgb(162,199,83)] font-bold px-2 py-1">
        <header>Preferences ⚙︎</header>
      </section>

      <form>
        <section className="px-2 flex flex-col gap-0.5 mb-4">
          <label htmlFor="capacity">Capacity</label>
          <select
            name="capacity"
            id="capacity"
            value={preferences.capacity}
            onChange={handleChange}
          >
						<option value="">Any</option>
            <option value="3">3 or less</option>
            <option value="4">4</option>
            <option value="5">5 or more</option>
          </select>

          <label htmlFor="location">Location</label>
          <select
            name="location"
            id="location"
            value={preferences.location}
            onChange={handleChange}
          >
						<option value="">Any</option>
            <option value="In Person">In Person</option>
            <option value="Online">Online</option>
          </select>

          <label htmlFor="course">Course</label>
          <select
            name="course"
            id="course"
            value={preferences.course}
            onChange={handleChange}
          >
						{COURSES.map((c) => (
							<option key={c} value={c}>{c}</option>
						))}
          </select>

					{/* AskAI assistant for MeetingTime */}
					<span className="flex items-center gap-1">
						<label htmlFor="meetingTime">MeetingTime</label>
						<AskAI
							question="What meeting time would give me the highest match scores?"
							context={{ preferences, topSessions: sessions.slice(0, 3) }}
							side="left-0"
						/>
					</span>
          <input
            type="datetime-local"
            name="meetingTime"
            id="meetingTime"
            value={preferences.meetingTime}
            onChange={handleChange}
          />
        </section>
      </form>
    </aside>
  );
}