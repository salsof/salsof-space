import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ScreeningRoom from "./ScreeningRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.screening.name} · Salsof Space`,
  description: blurbs.screening
};

export const dynamic = "force-dynamic";

export default async function ScreeningPage() {
  const items = await loadRoom("screening");
  return (
    <RoomShell id="screening">
      <ScreeningRoom items={items} />
    </RoomShell>
  );
}
