import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import JourneyRoom from "./JourneyRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.journey.name} · Salsof Space`,
  description: rooms.journey.text
};

export const dynamic = "force-dynamic";

export default async function JourneyPage() {
  const items = await loadRoom("journey");
  return (
    <RoomShell id="journey">
      <JourneyRoom items={items} />
    </RoomShell>
  );
}
