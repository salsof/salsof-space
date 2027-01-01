import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import TeamRoom from "./TeamRoom";

export const metadata = {
  title: `${rooms.team.name} · Salsof Space`,
  description: rooms.team.text
};

export default function TeamPage() {
  return (
    <RoomShell id="team">
      <TeamRoom />
    </RoomShell>
  );
}
