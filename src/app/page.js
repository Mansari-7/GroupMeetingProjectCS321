import HomeClient from "@/components/HomeClient";
import { getSessions } from "@/app/actions";

export default async function Home() {
	//On the server when the page first loads, sessions are loaded via getSessions() server action
  const defaultPrefs = {
    capacity: "",
    location: "",
    course: "",
    meetingTime: "",
  };
  const sessions = await getSessions(defaultPrefs);

  return (
		<HomeClient initialSessions={sessions}></HomeClient>
  );
}
