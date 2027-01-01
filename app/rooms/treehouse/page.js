import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import TreehouseRoom from "./TreehouseRoom";

export const metadata = {
  title: `${rooms.treehouse.name} · Salsof Space`,
  description: rooms.treehouse.text
};

export default function TreehousePage() {
  return (
    <RoomShell id="treehouse">
      <TreehouseRoom />
    </RoomShell>
  );
}
