import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import LobbyRoom from "./LobbyRoom";

export const metadata = {
  title: `${rooms.lobby.name} · Salsof Space`,
  description: rooms.lobby.text
};

export default function LobbyPage() {
  return (
    <RoomShell id="lobby">
      <LobbyRoom />
      <GoldenKey room="lobby" />
    </RoomShell>
  );
}
