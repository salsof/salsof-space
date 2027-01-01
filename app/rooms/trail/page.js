import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import TrailRoom from "./TrailRoom";

export const metadata = {
  title: `${rooms.trail.name} · Salsof Space`,
  description: blurbs.trail
};

export default function TrailPage() {
  return (
    <RoomShell id="trail">
      <TrailRoom />
    </RoomShell>
  );
}
