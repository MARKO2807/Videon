import { useEffect, useState } from "react";
import "./Wordmark.css";

const NAME = "Videon";
const TYPE_MS = 150;
const DELETE_MS = 80;
const HOLD_MS = 2200;

export default function Wordmark() {
  const [count, setCount] = useState(NAME.length);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer;
    if (!deleting && count === NAME.length) {
      timer = setTimeout(() => setDeleting(true), HOLD_MS);
    } else if (deleting && count === 0) {
      timer = setTimeout(() => setDeleting(false), 400);
    } else {
      timer = setTimeout(
        () => setCount((c) => c + (deleting ? -1 : 1)),
        deleting ? DELETE_MS : TYPE_MS
      );
    }
    return () => clearTimeout(timer);
  }, [count, deleting]);

  return (
    <span className="wordmark">
      <span className="wordmark-bracket">&lt;</span>
      <span className="wordmark-name">
        {/* Holds the full width so the closing bracket — and the header nav
            beside it — never shift while the name types in and out. */}
        <span className="wordmark-ghost" aria-hidden="true">
          {NAME}
        </span>
        <span className="wordmark-typed">
          {NAME.slice(0, count)}
          <span className="wordmark-caret" aria-hidden="true" />
        </span>
      </span>
      <span className="wordmark-bracket">/&gt;</span>
    </span>
  );
}
