import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ReadingRoom from "./ReadingRoom";

export const metadata = {
  title: `${rooms.reading.name} · Salsof Space`,
  description: blurbs.reading
};

export default function ReadingPage() {
  return (
    <RoomShell id="reading">
      <ReadingRoom />
      <GoldenKey room="reading" />
    </RoomShell>
  );
}
