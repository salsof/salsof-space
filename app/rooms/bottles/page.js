import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import BottlesRoom from "./BottlesRoom";

export const metadata = {
  title: `${rooms.bottles.name} · Salsof Space`,
  description: blurbs.bottles
};

export default function BottlesPage() {
  return (
    <RoomShell id="bottles">
      <BottlesRoom />
    </RoomShell>
  );
}
