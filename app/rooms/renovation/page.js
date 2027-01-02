import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import RenovationRoom from "./RenovationRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.renovation.name} · Salsof Space`,
  description: blurbs.renovation
};

export const dynamic = "force-dynamic";

export default async function RenovationPage() {
  const items = await loadRoom("renovation");
  return (
    <RoomShell id="renovation">
      <RenovationRoom items={items} />
    </RoomShell>
  );
}
