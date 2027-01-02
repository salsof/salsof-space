import { memo } from "react";

export default memo(function Markup({ root, real }) {
  return (
    <section ref={root} id="bottles" aria-label="Message bottles">
      <div className="bq-room"></div>
      <p className="demo-note">{real ? "Each letter opens only with its own secret answer." : "All letters, questions and answers here are samples."}</p>
      <dialog className="bq-dialog" aria-labelledby="bq-name"></dialog>
    </section>
  );
});
