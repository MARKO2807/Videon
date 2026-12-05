import { useEffect, useState } from "react";
import { INTRO_PLAYS, INTRO_COUNT_MS, INTRO_OPEN_MS } from "../intro.js";
import "./BootIntro.css";

// A camera "power-on": viewfinder, film-leader countdown 3-2-1, STBY flips to
// REC, a flash, and the shutter opens onto the page. Once per session; any
// click or key skips it.
export default function BootIntro() {
  const [done, setDone] = useState(!INTRO_PLAYS);

  useEffect(() => {
    if (done) return;
    document.documentElement.classList.add("boot-lock");

    const finish = () => {
      // On an early skip, pull the hero's delayed entrance forward too.
      document.getElementById("top")?.style.setProperty("--intro-delay", "0s");
      setDone(true);
    };
    const timer = window.setTimeout(finish, INTRO_COUNT_MS + INTRO_OPEN_MS);
    window.addEventListener("pointerdown", finish);
    window.addEventListener("keydown", finish);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
      document.documentElement.classList.remove("boot-lock");
    };
  }, [done]);

  if (done) return null;

  return (
    <div className="boot" aria-hidden="true">
      <div className="boot-shutter boot-shutter--top" />
      <div className="boot-shutter boot-shutter--bottom" />

      <div className="boot-stage">
        <span className="boot-cross boot-cross--h" />
        <span className="boot-cross boot-cross--v" />

        <span className="boot-corner boot-corner--tl" />
        <span className="boot-corner boot-corner--tr" />
        <span className="boot-corner boot-corner--bl" />
        <span className="boot-corner boot-corner--br" />

        <div className="boot-status">
          <span className="boot-status-stby">STBY</span>
          <span className="boot-status-rec">
            <i /> REC
          </span>
        </div>
        <div className="boot-meta">4K · 25P</div>

        <div className="boot-leader">
          <span className="boot-ring boot-ring--outer" />
          <span className="boot-ring boot-ring--inner" />
          <span className="boot-sweep" />
          <span className="boot-num" style={{ "--i": 0 }}>3</span>
          <span className="boot-num" style={{ "--i": 1 }}>2</span>
          <span className="boot-num" style={{ "--i": 2 }}>1</span>
        </div>
      </div>

      <div className="boot-flash" />
    </div>
  );
}
