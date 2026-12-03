'use server'
import { db } from "@/app/db";

export async function getSessions(prefs) {
	// Score out of 100: course 40, capacity 20, location 20, time 20.
	const rows = db.prepare(`
		SELECT *, ROUND(CourseScore + CapacityScore + LocationScore + TimeScore, 2) AS Compatibility
		FROM (
			SELECT *,
				(CourseName = @course OR @course = '') * 40 AS CourseScore,

				(@capacity = 0
					OR (@capacity = 3 AND Capacity <= 3)
					OR (@capacity = 4 AND Capacity = 4)
					OR (@capacity >= 5 AND Capacity >= 5)) * 20 AS CapacityScore,

				(@location = '' OR (@location = 'Online') = (Location = 'Online')) * 20 AS LocationScore,

				IIF(@meetingTime = '', 20,
					MAX(0, 20 - ABS(julianday(MeetingTime) - julianday(@meetingTime)) * 24 * 20.0 / @windowHours)) AS TimeScore
			FROM SESSION_RESULT
		)
		ORDER BY Compatibility DESC
	`).all({
		course: prefs.course,
		capacity: Number(prefs.capacity),
		location: prefs.location,
		meetingTime: prefs.meetingTime.replace("T", " "),
		windowHours: 48
	});

	// Build the shape ResultsDisplay expects
	const sessions = [];
	for (const row of rows) {
		const members = getMembers(row.SessionID);
		const topics = getTopics(row.SessionID);

		sessions.push({
			id: row.SessionID,
			name: row.SessionTitle,
			course: row.CourseName,
			time: row.MeetingTime,
			location: row.Location,
			compatibility: row.Compatibility,
			scores: {
				course: row.CourseScore,
				capacity: row.CapacityScore,
				location: row.LocationScore,
				meetingTime: row.TimeScore,
			},
			capacity: row.Capacity,
			members: members,
			style: row.StudyStyle,
			topics: topics,
		});
	}

	return sessions;
}

function getTopics(sessionID) {
	return db
		.prepare("SELECT TopicName FROM SESSION_TOPIC WHERE SessionID = ?")
		.all(sessionID)
		.map((t) => t.TopicName)
		.join(", ");
}

function getMembers(sessionID) {
	return db
		.prepare("SELECT MemberName FROM SESSION_MEMBER WHERE SessionID = ?")
		.all(sessionID)
		.map((m) => m.MemberName);
}

export async function joinSession(sessionID, newMember) {
	db.prepare(`
		INSERT INTO SESSION_MEMBER VALUES (?, ?)
	`).run(sessionID, newMember);

	return getMembers(sessionID);
}

export async function leaveSession(sessionID, memberToRemove) {
	db.prepare(`
		DELETE FROM SESSION_MEMBER WHERE SessionID = ? AND MemberName = ?
	`).run(sessionID, memberToRemove);

	return getMembers(sessionID);
}