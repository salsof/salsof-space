import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import TreehouseRoom from "./TreehouseRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.treehouse.name} · Salsof Space`,
  description: rooms.treehouse.text
};

export const dynamic = "force-dynamic";

export default async function TreehousePage() {
  const items = await loadRoom("treehouse");
  return (
    <RoomShell id="treehouse">
      <TreehouseRoom items={items} />
    </RoomShell>
  );
}
