import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import StaffRoom from "./StaffRoom";

export const metadata = {
  title: `${rooms.staff.name} · Salsof Space`,
  description: blurbs.staff
};

export default function StaffPage() {
  return (
    <RoomShell id="staff">
      <StaffRoom />
    </RoomShell>
  );
}
