import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ClassroomRoom from "./ClassroomRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.classroom.name} · Salsof Space`,
  description: blurbs.classroom
};

export const dynamic = "force-dynamic";

export default async function ClassroomPage() {
  const items = await loadRoom("classroom");
  return (
    <RoomShell id="classroom">
      <ClassroomRoom items={items} />
      <GoldenKey room="classroom" />
    </RoomShell>
  );
}
