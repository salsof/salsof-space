import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import MemoryRoom from "./MemoryRoom";

export const metadata = {
  title: `${rooms.memory.name} · Salsof Space`,
  description: blurbs.memory
};

export default function MemoryPage() {
  return (
    <RoomShell id="memory">
      <MemoryRoom />
    </RoomShell>
  );
}
