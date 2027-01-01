import { legacyRooms } from "../../lib/legacyRooms";
import { renderRoom } from "../../lib/renderRoom";

export const dynamic = "force-static";
export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(legacyRooms).map((room) => ({ room }));
}

export async function GET(request, { params }) {
  const { room } = await params;
  return new Response(await renderRoom(room), { headers: { "content-type": "text/html; charset=utf-8" } });
}
