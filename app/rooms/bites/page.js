import GoldenKey from "../../components/GoldenKey";
import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import BitesRoom from "./BitesRoom";

export const metadata = {
  title: `${rooms.bites.name} · Salsof Space`,
  description: blurbs.bites
};

export default function BitesPage() {
  return (
    <RoomShell id="bites">
      <BitesRoom />
      <GoldenKey room="bites" />
    </RoomShell>
  );
}
