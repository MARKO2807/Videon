import "./Wordmark.css";

// A small version of the hero's neon frame: the name in a glowing pill with a
// camera-style REC light, so the logo reads as video rather than code.
export default function Wordmark() {
  return (
    <span className="wordmark">
      <span className="wordmark-rec" aria-hidden="true" />
      <span className="wordmark-name">Videon</span>
    </span>
  );
}
