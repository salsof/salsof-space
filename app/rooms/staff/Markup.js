import { memo } from "react";

export default memo(function Markup({ root }) {
  return <section ref={root} id="secret" aria-label="Staff Only" />;
});
