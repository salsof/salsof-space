import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import RenovationRoom from "./RenovationRoom";

export const metadata = {
  title: `${rooms.renovation.name} · Salsof Space`,
  description: blurbs.renovation
};

export default function RenovationPage() {
  return (
    <RoomShell id="renovation">
      <RenovationRoom />
    </RoomShell>
  );
}
