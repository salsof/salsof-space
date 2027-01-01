import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import YogaRoom from "./YogaRoom";

export const metadata = {
  title: `${rooms.yoga.name} · Salsof Space`,
  description: rooms.yoga.text
};

export default function YogaPage() {
  return (
    <RoomShell id="yoga">
      <YogaRoom />
      <GoldenKey room="yoga" />
    </RoomShell>
  );
}
