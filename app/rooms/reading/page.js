import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ReadingRoom from "./ReadingRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.reading.name} · Salsof Space`,
  description: blurbs.reading
};

export const dynamic = "force-dynamic";

export default async function ReadingPage() {
  const items = await loadRoom("reading");
  return (
    <RoomShell id="reading">
      <ReadingRoom items={items} />
      <GoldenKey room="reading" />
    </RoomShell>
  );
}
