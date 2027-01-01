import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ClassroomRoom from "./ClassroomRoom";

export const metadata = {
  title: `${rooms.classroom.name} · Salsof Space`,
  description: blurbs.classroom
};

export default function ClassroomPage() {
  return (
    <RoomShell id="classroom">
      <ClassroomRoom />
      <GoldenKey room="classroom" />
    </RoomShell>
  );
}
