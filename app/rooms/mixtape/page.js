import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import MixtapeRoom from "./MixtapeRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.mixtape.name} · Salsof Space`,
  description: rooms.mixtape.text
};

export const dynamic = "force-dynamic";

export default async function MixtapePage() {
  const items = await loadRoom("mixtape");
  return (
    <RoomShell id="mixtape">
      <MixtapeRoom items={items} />
      <GoldenKey room="mixtape" />
    </RoomShell>
  );
}
