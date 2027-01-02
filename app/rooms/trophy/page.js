import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import GoldenKey from "../../components/GoldenKey";
import TrophyRoom from "./TrophyRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.trophy.name} · Salsof Space`,
  description: rooms.trophy.text
};

export const dynamic = "force-dynamic";

export default async function TrophyPage() {
  const items = await loadRoom("trophy");
  return (
    <RoomShell id="trophy">
      <TrophyRoom items={items} />
      <GoldenKey room="trophy" />
    </RoomShell>
  );
}
