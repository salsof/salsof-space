import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import AboutRoom from "./AboutRoom";

export const metadata = {
  title: `${rooms.about.name} · Salsof Space`,
  description: blurbs.about
};

export default function AboutPage() {
  return (
    <RoomShell id="about">
      <AboutRoom />
    </RoomShell>
  );
}
