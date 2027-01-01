import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import WorkshopRoom from "./WorkshopRoom";

export const metadata = {
  title: `${rooms.workshop.name} · Salsof Space`,
  description: rooms.workshop.text
};

export default function WorkshopPage() {
  return (
    <RoomShell id="workshop">
      <WorkshopRoom />
    </RoomShell>
  );
}
