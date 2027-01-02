import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import BottlesRoom from "./BottlesRoom";
import { loadBottles } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.bottles.name} · Salsof Space`,
  description: blurbs.bottles
};

export const dynamic = "force-dynamic";

export default async function BottlesPage() {
  const items = await loadBottles();
  return (
    <RoomShell id="bottles">
      <BottlesRoom items={items} />
    </RoomShell>
  );
}
