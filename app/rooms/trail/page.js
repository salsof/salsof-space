import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import TrailRoom from "./TrailRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.trail.name} · Salsof Space`,
  description: blurbs.trail
};

export const dynamic = "force-dynamic";

export default async function TrailPage() {
  const items = await loadRoom("trail");
  return (
    <RoomShell id="trail">
      <TrailRoom items={items} />
    </RoomShell>
  );
}
