import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { rooms } from "../../lib/rooms";
import MixtapeRoom from "./MixtapeRoom";

export const metadata = {
  title: `${rooms.mixtape.name} · Salsof Space`,
  description: rooms.mixtape.text
};

export default function MixtapePage() {
  return (
    <RoomShell id="mixtape">
      <MixtapeRoom />
      <GoldenKey room="mixtape" />
    </RoomShell>
  );
}
