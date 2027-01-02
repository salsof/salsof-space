import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import TeamRoom from "./TeamRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.team.name} · Salsof Space`,
  description: rooms.team.text
};

export const dynamic = "force-dynamic";

export default async function TeamPage() {
  const items = await loadRoom("team");
  return (
    <RoomShell id="team">
      <TeamRoom items={items} />
    </RoomShell>
  );
}
