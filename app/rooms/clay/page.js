import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ClayRoom from "./ClayRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.clay.name} · Salsof Space`,
  description: blurbs.clay
};

export const dynamic = "force-dynamic";

export default async function ClayPage() {
  const items = await loadRoom("clay");
  return (
    <RoomShell id="clay">
      <ClayRoom items={items} />
      <GoldenKey room="clay" />
    </RoomShell>
  );
}
