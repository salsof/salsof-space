import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import GoldenKey from "./GoldenKey";
import TrophyRoom from "./TrophyRoom";

export const metadata = {
  title: `${rooms.trophy.name} · Salsof Space`,
  description: rooms.trophy.text
};

export default function TrophyPage() {
  return (
    <RoomShell id="trophy">
      <TrophyRoom />
      <GoldenKey />
    </RoomShell>
  );
}
