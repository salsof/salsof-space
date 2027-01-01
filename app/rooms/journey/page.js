import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import JourneyRoom from "./JourneyRoom";

export const metadata = {
  title: `${rooms.journey.name} · Salsof Space`,
  description: rooms.journey.text
};

export default function JourneyPage() {
  return (
    <RoomShell id="journey">
      <JourneyRoom />
    </RoomShell>
  );
}
