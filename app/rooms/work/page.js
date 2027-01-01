import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import WorkRoom from "./WorkRoom";

export const metadata = {
  title: `${rooms.work.name} · Salsof Space`,
  description: blurbs.work
};

export default function WorkPage() {
  return (
    <RoomShell id="work">
      <WorkRoom />
    </RoomShell>
  );
}
