import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import BitesRoom from "./BitesRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.bites.name} · Salsof Space`,
  description: blurbs.bites
};

export const dynamic = "force-dynamic";

export default async function BitesPage() {
  const items = await loadRoom("bites");
  return (
    <RoomShell id="bites">
      <BitesRoom items={items} />
      <GoldenKey room="bites" />
    </RoomShell>
  );
}
