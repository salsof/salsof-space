import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import Scene from "../../components/Scene";
import { rooms } from "../../lib/rooms";
import CafeRoom from "./CafeRoom";

export const metadata = {
  title: `${rooms.cafe.name} · Salsof Space`,
  description: rooms.cafe.text
};

export default function CafePage() {
  return (
    <RoomShell id="cafe">
      <Scene image="cafe-room" alt={rooms.cafe.name} />
      <CafeRoom />
      <GoldenKey room="cafe" />
    </RoomShell>
  );
}
