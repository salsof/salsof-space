import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import MemoryRoom from "./MemoryRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.memory.name} · Salsof Space`,
  description: blurbs.memory
};

export const dynamic = "force-dynamic";

export default async function MemoryPage() {
  const items = await loadRoom("memory");
  return (
    <RoomShell id="memory">
      <MemoryRoom items={items} />
    </RoomShell>
  );
}
