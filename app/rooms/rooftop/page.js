import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import RooftopRoom from "./RooftopRoom";

export const metadata = {
  title: `${rooms.rooftop.name} · Salsof Space`,
  description: blurbs.rooftop
};

export default function RooftopPage() {
  return (
    <RoomShell id="rooftop">
      <RooftopRoom />
      <GoldenKey room="rooftop" />
    </RoomShell>
  );
}
