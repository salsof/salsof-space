import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import Scene from "../../components/Scene";
import { rooms } from "../../lib/rooms";
import CafeRoom from "./CafeRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.cafe.name} · Salsof Space`,
  description: rooms.cafe.text
};

export const dynamic = "force-dynamic";

export default async function CafePage() {
  const items = await loadRoom("cafe");
  return (
    <RoomShell id="cafe">
      <Scene image="cafe-room" alt={rooms.cafe.name} />
      <CafeRoom items={items} />
      <GoldenKey room="cafe" />
    </RoomShell>
  );
}
