import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import StudyRoom from "./StudyRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.study.name} · Salsof Space`,
  description: rooms.study.text
};

export const dynamic = "force-dynamic";

export default async function StudyPage() {
  const items = await loadRoom("study");
  return (
    <RoomShell id="study">
      <StudyRoom items={items} />
      <GoldenKey room="study" />
    </RoomShell>
  );
}
