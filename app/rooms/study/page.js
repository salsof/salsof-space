import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import StudyRoom from "./StudyRoom";

export const metadata = {
  title: `${rooms.study.name} · Salsof Space`,
  description: rooms.study.text
};

export default function StudyPage() {
  return (
    <RoomShell id="study">
      <StudyRoom />
      <GoldenKey room="study" />
    </RoomShell>
  );
}
