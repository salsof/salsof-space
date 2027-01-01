import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ClayRoom from "./ClayRoom";

export const metadata = {
  title: `${rooms.clay.name} · Salsof Space`,
  description: blurbs.clay
};

export default function ClayPage() {
  return (
    <RoomShell id="clay">
      <ClayRoom />
      <GoldenKey room="clay" />
    </RoomShell>
  );
}
