import RoomShell from "../../components/RoomShell";
import { blurbs, rooms } from "../../lib/rooms";
import AboutRoom from "./AboutRoom";
import { loadRoom } from "../../lib/shelf";

export const metadata = {
  title: `${rooms.about.name} · Salsof Space`,
  description: blurbs.about
};

export const dynamic = "force-dynamic";

export default async function AboutPage() {
  const items = await loadRoom("about");
  return (
    <RoomShell id="about">
      <AboutRoom items={items} />
    </RoomShell>
  );
}
