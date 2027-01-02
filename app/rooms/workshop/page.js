import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import { loadShelf } from "./load";
import WorkshopRoom from "./WorkshopRoom";

export const dynamic = "force-dynamic";

export const metadata = {
  title: `${rooms.workshop.name} · Salsof Space`,
  description: rooms.workshop.text
};

export default async function WorkshopPage() {
  const projects = await loadShelf();

  return (
    <RoomShell id="workshop">
      <WorkshopRoom projects={projects} />
    </RoomShell>
  );
}
