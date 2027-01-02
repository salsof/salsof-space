import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import RooftopRoom from "./RooftopRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.rooftop.name} · Salsof Space`,
  description: blurbs.rooftop
};

export const dynamic = "force-dynamic";

export default async function RooftopPage() {
  const items = await loadRoom("rooftop");
  return (
    <RoomShell id="rooftop">
      <RooftopRoom items={items} />
      <GoldenKey room="rooftop" />
    </RoomShell>
  );
}
