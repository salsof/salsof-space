import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import ScreeningRoom from "./ScreeningRoom";

export const metadata = {
  title: `${rooms.screening.name} · Salsof Space`,
  description: blurbs.screening
};

export default function ScreeningPage() {
  return (
    <RoomShell id="screening">
      <ScreeningRoom />
    </RoomShell>
  );
}
