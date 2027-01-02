import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import LobbyRoom from "./LobbyRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.lobby.name} · Salsof Space`,
  description: rooms.lobby.text
};

export const dynamic = "force-dynamic";

export default async function LobbyPage() {
  const items = await loadRoom("lobby");
  return (
    <RoomShell id="lobby">
      <LobbyRoom items={items} />
      <GoldenKey room="lobby" />
    </RoomShell>
  );
}
