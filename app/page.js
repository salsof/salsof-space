import { beforePaint } from "./hotel/arrival";
import Hotel from "./hotel/Hotel";

export default function Home() {
  return (
    <>
      <Hotel />
      <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
    </>
  );
}
