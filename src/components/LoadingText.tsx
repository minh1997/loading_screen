import React from "react";
import { AbsoluteFill, continueRender, delayRender, useCurrentFrame } from "remotion";
import { TAU } from "../constants";

const FONT_FAMILY = "Mountains of Christmas";
const FONT_URL = "https://fonts.googleapis.com/css2?family=Mountains+of+Christmas:wght@700&display=block";
export const TEXT_FONT = `"${FONT_FAMILY}", "Papyrus", "Comic Sans MS", cursive`;

/**
 * Loads the Google font "Mountains of Christmas" (no extra package needed).
 * Without network access, it falls back to the backup fonts after 4 seconds instead of blocking the render.
 */
const useChristmasFont = () => {
  const [handle] = React.useState(() => delayRender("Loading Christmas font"));
  React.useEffect(() => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(handle);
      }
    };
    if (!document.getElementById("xmas-font")) {
      const link = document.createElement("link");
      link.id = "xmas-font";
      link.rel = "stylesheet";
      link.href = FONT_URL;
      document.head.appendChild(link);
    }
    const timeout = setTimeout(finish, 4000);
    const tryLoad = () =>
      document.fonts
        .load(`700 120px "${FONT_FAMILY}"`)
        .then((faces) => (faces.length ? finish() : setTimeout(tryLoad, 150)))
        .catch(finish);
    tryLoad();
    return () => clearTimeout(timeout);
  }, [handle]);
};

/** "Now Loading" text: letters ripple in a wave + words take turns hopping, like the original. */
export const LoadingText: React.FC<{ text: string }> = ({ text }) => {
  useChristmasFont();
  const frame = useCurrentFrame();
  const words = text.split(" ");

  // every 150 frames one word hops (taking turns). 150 divides 1800.
  const HOP_PERIOD = 150;
  const cycle = Math.floor(frame / HOP_PERIOD);
  const local = frame % HOP_PERIOD;
  const hoppingWord = cycle % words.length;

  let letterIndex = 0;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", top: -40 }}>
      <div
        style={{
          display: "flex",
          gap: 46,
          fontFamily: TEXT_FONT,
          fontWeight: 700,
          fontSize: 132,
          color: "#fffdf7",
          textShadow: "0 0 18px rgba(255,236,200,0.75), 0 0 42px rgba(255,170,200,0.45), 0 4px 0 rgba(120,80,150,0.25)",
          letterSpacing: 4,
        }}
      >
        {words.map((word, wi) => {
          // letters hop up one after another, "Lo-a-d-i-n-g" style (like the original)
          const isHopping = wi === hoppingWord && local < 48;
          return (
            <div key={wi} style={{ display: "flex", position: "relative" }}>
              {word.split("").map((ch, ci) => {
                const i = letterIndex++;
                const wave = Math.sin((frame / 90) * TAU - i * 0.55) * 5;
                let hop = 0;
                if (isHopping) {
                  const p = (local - ci * 4) / 22;
                  if (p > 0 && p < 1) hop = Math.sin(p * Math.PI) * 38;
                }
                const scaleY = hop > 0 ? 1 + hop / 400 : 1;
                return (
                  <span
                    key={ci}
                    style={{
                      display: "inline-block",
                      position: "relative",
                      transform: `translateY(${wave - hop}px) scaleY(${scaleY})`,
                    }}
                  >
                    {ch}
                    {wi === 0 && ci === 0 ? <SantaHat frame={frame} /> : null}
                  </span>
                );
              })}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

/** Small Santa hat perched at an angle on the first letter. */
const SantaHat: React.FC<{ frame: number }> = ({ frame }) => {
  const swing = Math.sin((frame / 90) * TAU) * 6;
  return (
    <svg
      width={120}
      height={110}
      viewBox="-60 -80 120 110"
      style={{ position: "absolute", left: -18, top: -52, overflow: "visible", transform: "rotate(-14deg)" }}
    >
      <g>
        <path d="M-38 6 Q-30 -50 6 -62 Q34 -70 46 -40 Q30 -50 20 -40 Q30 -10 34 6 Z" fill="#e23b4a" />
        <path d="M-38 6 Q-30 -50 6 -62 Q-6 -30 -8 6 Z" fill="#b82838" opacity={0.6} />
        <g transform={`rotate(${swing} 34 -40)`}>
          <circle cx={48} cy={-36} r={12} fill="#fff" />
        </g>
        <rect x={-44} y={-2} width={84} height={20} rx={10} fill="#fff" />
      </g>
    </svg>
  );
};
