import React from "react";
import { TAU } from "../constants";
import type { Expression } from "../timeline";

/**
 * Chibi girl (long brown hair, blunt bangs, "><" eyes, rosy cheeks) – Christmas version:
 * red Santa coat with white fur trim, Santa hat, green scarf, mittens and brown boots.
 *
 * Style: every outline is a curve (Q/C), with thin colored strokes instead of black ones,
 * soft gradients and blurred blush so the character looks round and soft.
 *
 * Coordinates: origin (0,0) is between the feet, facing right (+x).
 * About 232 units tall (including the hat).
 */

const C = {
  hair: "#5a4a44",
  hairDark: "#3b2f2d",
  hairLine: "#33282a",
  hairLight: "#8a7670",
  skin: "#fff1ea",
  skinShade: "#f7d6cc",
  skinLine: "#c98f84",
  blush: "#ff8a9a",
  line: "#3a2a2e",
  coat: "#e0404f",
  coatLight: "#f0606a",
  coatDark: "#b02a3c",
  coatLine: "#8e2234",
  fur: "#ffffff",
  furShade: "#dfe4f4",
  scarf: "#36a36b",
  scarfDark: "#1f7149",
  stocking: "#3d3045",
  boot: "#80502f",
  bootDark: "#5a361f",
  gold: "#ffcf4a",
  mouth: "#d8505c",
  mouthLine: "#8e2f3a",
  tongue: "#ff9aa3",
};

export interface SantaGirlProps {
  frame: number;
  running: boolean;
  stride: number;
  leap: number;
  expression: Expression;
  /** Head turn: 0 = looks straight at the viewer, 1 = 3/4 view toward the facing direction (+x). */
  turn: number;
}

export const SantaGirl: React.FC<SantaGirlProps> = ({ frame, running, stride, leap, expression, turn }) => {
  const phi = (frame / stride) * TAU;
  const s = Math.sin(phi);

  let legFront = 0;
  let legBack = 0;
  // shoulder angle (negative = swing forward) and elbow angle (negative = forearm bends forward)
  let armFront = 0;
  let armBack = 0;
  let elbowFront = 0;
  let elbowBack = 0;
  let bob = 0;
  let lean = 0;
  let hairSway = 0;
  let tailSway = 0;
  let headTilt = 0;

  if (leap > 0) {
    // front arm reaches straight out for the pounce (without covering the face), back arm swings up for momentum
    armFront = -100 * leap;
    elbowFront = -12 * leap;
    armBack = -128 * leap;
    elbowBack = -28 * leap;
    legFront = -35 * leap;
    legBack = 45 * leap;
    lean = 10 * leap;
    hairSway = 8 * leap;
    tailSway = 18 * leap;
  } else if (running) {
    legFront = s * 38;
    legBack = -s * 38;
    // arms swing opposite to the legs; elbows stay bent so the forearms pump across the chest.
    // The forward arm straightens a little (so the mitten doesn't cover the face), the back arm bends more.
    // The forearm lags slightly behind the upper arm → a soft follow-through motion.
    const sLag = Math.sin(phi - 0.55);
    armFront = -s * 34;
    // back arm: swings far back and straightens so it peeks out behind the body instead of being fully hidden
    armBack = s > 0 ? s * 62 : s * 34;
    elbowFront = -64 + sLag * 16;
    elbowBack = -58 + sLag * 22;
    bob = Math.abs(Math.sin(phi)) * 12;
    lean = 7;
    hairSway = Math.sin(phi * 2) * 3 + 4;
    tailSway = Math.sin(phi * 2) * 10 + 8;
    // the head bobs slightly behind the body's rhythm → less stiff
    headTilt = Math.sin(phi * 2 - 0.9) * 2.2;
  } else {
    const breathe = Math.sin((frame / 50) * TAU);
    armFront = -10 + breathe * 2.5;
    armBack = 10 - breathe * 2.5;
    elbowFront = -18 - breathe * 3;
    elbowBack = -12 + breathe * 2;
    bob = (breathe + 1) * 1.5;
    hairSway = breathe * 1.5;
    tailSway = breathe * 4;
    headTilt = breathe * 0.8;
  }

  const scarfWave = (k: number) => Math.sin(frame / (running ? 7 : 20) + k) * (running ? 7 : 3);

  return (
    <g transform={`translate(0 ${-bob}) rotate(${lean} 0 -20)`} strokeLinejoin="round" strokeLinecap="round">
      <GirlDefs />

      {/* ---------- back hair (large mass, tips flow with the motion) ---------- */}
      <BackHair sway={hairSway} turn={turn} />

      {/* ---------- scarf tail flowing behind ---------- */}
      <path
        d={`M-4 -80 C-22 ${-86 + scarfWave(0)} -40 ${-82 + scarfWave(0.8)} -58 ${-80 + scarfWave(1.2)}
            C-60 ${-74 + scarfWave(1.2)} -59 ${-69 + scarfWave(1.2)} -56 ${-64 + scarfWave(1.2)}
            C-38 ${-68 + scarfWave(0.6)} -20 ${-70 + scarfWave(0.2)} -2 -68 Z`}
        fill={C.scarf}
        stroke={C.scarfDark}
        strokeWidth={1.8}
      />
      <path
        d={`M-58 ${-78 + scarfWave(1.2)} q-5 ${-1 + scarfWave(1.6) * 0.3} -8 -2 M-58 ${-71 + scarfWave(1.2)} q-5 ${scarfWave(1.6) * 0.3} -8 0 M-56 ${-65 + scarfWave(1.2)} q-5 ${1 + scarfWave(1.6) * 0.3} -8 2`}
        stroke={C.scarfDark}
        strokeWidth={2.6}
        fill="none"
      />

      {/* ---------- back arm ---------- */}
      <Arm x={-12} y={-71} shoulder={armBack} elbow={elbowBack} back />

      {/* ---------- legs ---------- */}
      <Leg x={-7} y={-26} angle={legBack} back />
      <Leg x={8} y={-26} angle={legFront} />

      {/* ---------- Santa coat (bell shape) ---------- */}
      <path
        d="M-18 -82 C-28 -68 -36 -46 -42 -28 Q4 -18 50 -28 C44 -46 38 -68 30 -82 Q6 -88 -18 -82 Z"
        fill="url(#sg-coat)"
        stroke={C.coatLine}
        strokeWidth={1.8}
      />
      {/* soft shading on the back of the body */}
      <path d="M-18 -82 C-28 -68 -36 -46 -42 -28 Q-28 -24 -14 -22 C-18 -44 -16 -66 -8 -84 Z" fill={C.coatDark} opacity={0.35} />
      {/* belt */}
      <path d="M-35 -48 Q6 -40 44 -48 Q46 -44 45 -40 Q6 -32 -37 -40 Q-37 -44 -35 -48 Z" fill="#3a2f3e" />
      <rect x={8} y={-48} width={13} height={11} rx={3.5} fill="none" stroke={C.gold} strokeWidth={3} />
      {/* vertical fur trim down the front */}
      <path d="M15 -78 C16 -62 17 -46 17 -28" stroke={C.fur} strokeWidth={8} fill="none" />
      <path d="M19 -76 C20 -60 21 -46 21 -30" stroke={C.furShade} strokeWidth={1.6} fill="none" opacity={0.8} />
      {/* puffy fur hem */}
      <path
        d="M-46 -33 Q4 -22 54 -33 C60 -29 59 -18 52 -15 Q4 -5 -42 -15 C-50 -17 -52 -29 -46 -33 Z"
        fill={C.fur}
        stroke={C.furShade}
        strokeWidth={1.8}
      />
      <path d="M-40 -19 Q4 -10 48 -19" stroke={C.furShade} strokeWidth={3} fill="none" opacity={0.7} />

      {/* ---------- head ---------- */}
      <g transform={`rotate(${headTilt} 6 -78)`}>
        <Head expression={expression} hairSway={hairSway} tailSway={tailSway} turn={turn} />
      </g>

      {/* ---------- scarf ---------- */}
      <path
        d="M-20 -86 C-4 -79 18 -79 32 -86 C37 -81 36 -73 31 -70 C16 -64 -4 -64 -19 -70 C-25 -74 -25 -82 -20 -86 Z"
        fill={C.scarf}
        stroke={C.scarfDark}
        strokeWidth={1.8}
      />
      <path d="M-9 -81 q1 5 0 11 M5 -79 q1 5 0 11 M19 -81 q1 5 0 11" stroke="#fff" strokeWidth={2.4} fill="none" opacity={0.8} />

      {/* ---------- front arm ---------- */}
      <Arm x={24} y={-71} shoulder={armFront} elbow={elbowFront} />
    </g>
  );
};

/* ------------------------------------------------------------------ */

const GirlDefs: React.FC = () => (
  <defs>
    <linearGradient id="sg-hair" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#6a5851" />
      <stop offset="0.55" stopColor={C.hair} />
      <stop offset="1" stopColor="#463833" />
    </linearGradient>
    <linearGradient id="sg-coat" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor={C.coatLight} />
      <stop offset="0.6" stopColor={C.coat} />
      <stop offset="1" stopColor={C.coatDark} />
    </linearGradient>
    <radialGradient id="sg-skin" cx="0.55" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#fffaf6" />
      <stop offset="0.75" stopColor={C.skin} />
      <stop offset="1" stopColor={C.skinShade} />
    </radialGradient>
    <radialGradient id="sg-blush">
      <stop offset="0" stopColor={C.blush} stopOpacity="0.85" />
      <stop offset="0.55" stopColor={C.blush} stopOpacity="0.45" />
      <stop offset="1" stopColor={C.blush} stopOpacity="0" />
    </radialGradient>
    <linearGradient id="sg-iris" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#2e2028" />
      <stop offset="0.6" stopColor="#5a3a52" />
      <stop offset="1" stopColor="#a0708e" />
    </linearGradient>
    <clipPath id="sg-mouth-clip">
      <path d={MOUTH_PATH} />
    </clipPath>
  </defs>
);

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * "Mochi" face: wide top, chubby cheeks, round chin.
 * In 3/4 view (turn → 1) the chin shifts forward and the far cheek slims down.
 */
const facePath = (turn: number) =>
  `M-46 -122 C-46 -158 58 -158 58 -122 C58 ${-98 + 2 * turn} ${lerp(40, 50, turn)} -73 ${lerp(6, 22, turn)} -72 C${lerp(-28, -14, turn)} -73 -46 -96 -46 -122 Z`;
const MOUTH_PATH = "M-4 -94 Q6 -91 16 -94 C17 -84 12 -79 6 -79 C0 -79 -5 -84 -4 -94 Z";

/** Back hair mass – the tips curl outward slightly and trail behind when running. */
const BackHair: React.FC<{ sway: number; turn: number }> = ({ sway, turn }) => {
  const t = -sway * 1.4; // hair tips trail backward (−x)
  const d = `M6 -182
    C52 -182 80 -152 76 -112
    C76 -92 80 -72 ${90 + t * 0.4} -54
    C76 -54 68 -58 60 -64
    C61 -57 58 -51 ${50 + t * 0.4} -46
    C42 -52 32 -60 20 -62
    L-8 -62
    C-22 -60 -34 -54 ${-44 + t} -44
    C-48 -52 -52 -58 -58 -64
    C-64 -58 -74 -54 ${-92 + t} -50
    C-80 -70 -74 -92 -72 -116
    C-72 -154 -40 -182 6 -182 Z`;
  // 3/4 view → more of the back of the head is visible
  return (
    <g transform={`translate(${-6 * turn} 0)`}>
      <path d={d} fill="url(#sg-hair)" stroke={C.hairLine} strokeWidth={2} />
      {/* a few inner hair strands */}
      <path d={`M-56 -110 C-60 -90 -62 -72 ${-74 + t} -56`} stroke={C.hairDark} strokeWidth={1.6} fill="none" opacity={0.55} />
      <path d={`M-40 -100 C-42 -82 -42 -66 ${-46 + t} -50`} stroke={C.hairDark} strokeWidth={1.4} fill="none" opacity={0.45} />
      <path d={`M66 -104 C66 -86 70 -70 ${78 + t * 0.4} -58`} stroke={C.hairDark} strokeWidth={1.4} fill="none" opacity={0.45} />
    </g>
  );
};

/**
 * Coat-sleeve arm made of 2 segments: upper arm (rotates at the shoulder) and forearm (rotates at the elbow).
 * Drawn in 2 passes – first a slightly larger shape in the outline color, then the main fill – so the
 * two segments read as one piece with no visible seam at the elbow.
 */
const UPPER_LEN = 17;
const UPPER_PATH = "M-6.5 -3 C-7.6 5 -7.8 12 -7.4 17 Q0 21.5 7.4 17 C7.8 12 7.6 5 6.5 -3 Q0 -6.5 -6.5 -3 Z";
const FORE_PATH = "M-7.2 -3 C-8.6 4 -10.6 10 -12 15.5 Q0 20 12 15.5 C10.6 10 8.6 4 7.2 -3 Q0 -6 -7.2 -3 Z";
const CUFF_PATH = "M-13 13.5 Q0 9.5 13 13.5 C16.5 15.5 16.5 20.5 12.5 21.5 Q0 25.5 -12.5 21.5 C-16.5 20.5 -16.5 15.5 -13 13.5 Z";

const Arm: React.FC<{ x: number; y: number; shoulder: number; elbow: number; back?: boolean }> = ({
  x,
  y,
  shoulder,
  elbow,
  back,
}) => {
  const sleeve = back ? C.coatDark : "url(#sg-coat)";
  const mitten = back ? C.scarfDark : C.scarf;
  const cuff = back ? C.furShade : C.fur;

  const shape = (outline: boolean) => {
    const fillOf = (f: string, line: string) => (outline ? line : f);
    const sw = outline ? 3.6 : 0;
    const strokeOf = (line: string) => (outline ? line : "none");
    return (
      <g>
        {/* upper arm */}
        <path d={UPPER_PATH} fill={fillOf(sleeve, C.coatLine)} stroke={strokeOf(C.coatLine)} strokeWidth={sw} />
        <g transform={`translate(0 ${UPPER_LEN - 2}) rotate(${elbow})`}>
          {/* round elbow joint so the bend has no sharp corner */}
          <circle cx={0} cy={0} r={7.2} fill={fillOf(sleeve, C.coatLine)} stroke={strokeOf(C.coatLine)} strokeWidth={sw} />
          {/* flared forearm */}
          <path d={FORE_PATH} fill={fillOf(sleeve, C.coatLine)} stroke={strokeOf(C.coatLine)} strokeWidth={sw} />
          {/* mitten (thumb points forward/up) */}
          <circle cx={0} cy={26} r={7.2} fill={fillOf(mitten, C.scarfDark)} stroke={strokeOf(C.scarfDark)} strokeWidth={sw * 0.8} />
          <ellipse cx={6.2} cy={22.5} rx={3.1} ry={3.7} transform="rotate(-20 6.2 22.5)" fill={fillOf(mitten, C.scarfDark)} stroke={strokeOf(C.scarfDark)} strokeWidth={sw * 0.8} />
          {/* fur cuff */}
          <path d={CUFF_PATH} fill={fillOf(cuff, C.furShade)} stroke={strokeOf(C.furShade)} strokeWidth={sw * 0.8} />
        </g>
      </g>
    );
  };

  return (
    <g transform={`translate(${x} ${y}) rotate(${shoulder})`}>
      {shape(true)}
      {shape(false)}
      {/* subtle elbow crease when bent deeply */}
      <path
        d="M-5 14 Q0 17.5 5 14"
        stroke={C.coatLine}
        strokeWidth={1.3}
        fill="none"
        opacity={Math.min(0.6, Math.abs(elbow) / 120)}
      />
    </g>
  );
};

/** Short legs, round boots with fur trim. */
const Leg: React.FC<{ x: number; y: number; angle: number; back?: boolean }> = ({ x, y, angle, back }) => (
  <g transform={`translate(${x} ${y}) rotate(${angle})`}>
    <path d="M-5.5 -2 C-6 8 -5 14 -4.5 18 L5 18 C5.5 13 6.5 7 5.5 -2 Z" fill={back ? "#2c2233" : C.stocking} />
    <path
      d="M-7.5 14 C-9 21 -7 28 1 28 C9 28.5 18 28 19.5 24 C20 18.5 13 16 7.5 14.5 Z"
      fill={back ? C.bootDark : C.boot}
      stroke="#4a2c1b"
      strokeWidth={1.6}
    />
    <ellipse cx={0} cy={14.5} rx={9} ry={4.2} fill={back ? C.furShade : C.fur} stroke={C.furShade} strokeWidth={1.2} />
  </g>
);

/* ------------------------------------------------------------------ */

/** Lower edge of the bangs: notch points (dipping up); between two notches is a clump of hair that bulges down. */
const BANG_NOTCHES: [number, number][] = [
  [63, -121],
  [47, -127],
  [31, -129],
  [12, -131],
  [-4, -130],
  [-24, -128],
  [-42, -122],
  [-58, -112],
];

const bangsPath = () => {
  let d = "M-62 -106 C-72 -156 -38 -186 6 -186 C52 -186 84 -156 74 -106";
  let prev: [number, number] = [74, -106];
  for (const n of BANG_NOTCHES) {
    // hair clump bulging down between two notches
    const bulge = 7;
    d += ` C${prev[0] - 3} ${prev[1] + bulge} ${n[0] + 3} ${n[1] + bulge} ${n[0]} ${n[1]}`;
    prev = n;
  }
  d += ` C${prev[0] - 2} ${prev[1] + 6} -60 -100 -62 -106 Z`;
  return d;
};
const BANGS_PATH = bangsPath();

/** Hair shadow on the forehead (follows the bangs edge, shifted down a few units). */
const bangShadowPath = () => {
  let d = "M80 -100 L74 -100";
  let prev: [number, number] = [74, -100];
  for (const n of BANG_NOTCHES) {
    const p: [number, number] = [n[0], n[1] + 7];
    d += ` C${prev[0] - 3} ${prev[1] + 6} ${p[0] + 3} ${p[1] + 6} ${p[0]} ${p[1]}`;
    prev = p;
  }
  return d + " L-70 -96 L-70 -170 L80 -170 Z";
};
const BANG_SHADOW_PATH = bangShadowPath();

/**
 * Positions of the facial features for a given head turn.
 * Turning toward +x: the face's center line moves right, the far eye (+x) moves to the edge of the face and narrows,
 * the near eye (−x) stays almost the same, and more hair shows at the back of the head (−x).
 */
const faceLayout = (turn: number) => ({
  nearEyeX: lerp(-14, 6, turn),
  nearEyeSx: lerp(1, 1.04, turn),
  farEyeX: lerp(28, 44, turn),
  farEyeSx: lerp(1, 0.68, turn),
  mouthX: lerp(6, 25, turn),
  mouthSx: lerp(1, 0.85, turn),
  nearBlushX: lerp(-26, -10, turn),
  nearBlushRx: lerp(15, 16, turn),
  farBlushX: lerp(39, 51, turn),
  farBlushRx: lerp(14, 8, turn),
});
type FaceLayout = ReturnType<typeof faceLayout>;

const Head: React.FC<{ expression: Expression; hairSway: number; tailSway: number; turn: number }> = ({
  expression,
  hairSway,
  tailSway,
  turn,
}) => {
  const lockTip = -hairSway * 0.8;
  const L = faceLayout(turn);
  const face = facePath(turn);
  return (
    <g>
      <defs>
        <clipPath id="sg-face-clip">
          <path d={face} />
        </clipPath>
      </defs>
      {/* face */}
      <path d={face} fill="url(#sg-skin)" stroke={C.skinLine} strokeWidth={1.6} />
      <g clipPath="url(#sg-face-clip)">
        <g transform={`translate(${4 * turn} 0)`}>
          <path d={BANG_SHADOW_PATH} fill={C.skinShade} opacity={0.75} />
        </g>
        {/* soft blush */}
        <ellipse cx={L.nearBlushX} cy={-93} rx={L.nearBlushRx} ry={10.5} fill="url(#sg-blush)" />
        <ellipse cx={L.farBlushX} cy={-93} rx={L.farBlushRx} ry={10.5} fill="url(#sg-blush)" />
        <path
          d={`M${L.nearBlushX - 5} -91 l3 -5 M${L.nearBlushX + 1} -91 l3 -5 M${L.farBlushX - 4} -91 l${3 * L.farEyeSx} -5 M${L.farBlushX + 2 * L.farEyeSx} -91 l${3 * L.farEyeSx} -5`}
          stroke="#f07a8c"
          strokeWidth={1.3}
          opacity={0.45}
        />
      </g>
      {/* tiny nose – only visible when the head is turned */}
      {turn > 0.05 && (
        <path d={`M${lerp(6, 33, turn)} -99 q2.5 2 0 3.5`} stroke={C.skinLine} strokeWidth={1.4} fill="none" opacity={0.75 * turn} />
      )}

      <Face expression={expression} layout={L} />

      {/* bangs + top of the head */}
      <g transform={`translate(${4 * turn} 0) rotate(${-hairSway * 0.3} 6 -150)`}>
        <path d={BANGS_PATH} fill="url(#sg-hair)" stroke={C.hairLine} strokeWidth={2} />
        {/* strands on the bangs */}
        {BANG_NOTCHES.slice(0, -1).map(([nx, ny], i) => (
          <path key={i} d={`M${nx} ${ny} C${nx + 1} ${ny - 10} ${nx + 3} ${ny - 18} ${nx + 6} ${ny - 26}`} stroke={C.hairDark} strokeWidth={1.4} fill="none" opacity={0.5} />
        ))}
        {/* a few pointed wisps hanging from the gaps in the bangs */}
        {[1, 3, 5].map((i) => {
          const [nx, ny] = BANG_NOTCHES[i];
          return (
            <path
              key={`w${i}`}
              d={`M${nx - 2.5} ${ny - 2} C${nx - 2} ${ny + 3} ${nx - 0.5} ${ny + 6} ${nx + 0.5} ${ny + 9} C${nx + 1.5} ${ny + 5} ${nx + 2.5} ${ny + 2} ${nx + 2.5} ${ny - 2} Z`}
              fill={C.hairDark}
            />
          );
        })}
        {/* hair highlight ring */}
        <path d="M-44 -150 C-30 -160 -10 -164 6 -163" stroke={C.hairLight} strokeWidth={5} fill="none" opacity={0.8} />
        <path d="M18 -163 C32 -162 46 -156 56 -148" stroke={C.hairLight} strokeWidth={4} fill="none" opacity={0.6} />
      </g>

      {/* side locks framing the face */}
      <path
        d={`M-48 -126 C-62 -112 -62 -90 ${-58 + lockTip} -66 C-52 -78 -46 -96 -40 -118 Z`}
        fill="url(#sg-hair)"
        stroke={C.hairLine}
        strokeWidth={1.8}
        transform={`translate(${-3 * turn} 0)`}
      />
      <path
        d={`M58 -128 C74 -116 76 -92 ${72 + lockTip} -62 C64 -76 60 -96 52 -118 Z`}
        fill="url(#sg-hair)"
        stroke={C.hairLine}
        strokeWidth={1.8}
        transform={`translate(${4 * turn} 0)`}
      />

      {/* ---------- Santa hat ---------- */}
      <g transform={`translate(${2 * turn} 0) rotate(-9 6 -176)`}>
        <g transform={`rotate(${tailSway} -4 -216)`}>
          <path
            d="M-6 -219 C-28 -229 -52 -220 -60 -200 C-54 -198 -48 -202 -43 -207 C-30 -214 -14 -212 2 -208 Z"
            fill={C.coat}
            stroke={C.coatLine}
            strokeWidth={1.8}
          />
          <Pompom x={-60} y={-196} />
        </g>
        <path d="M-42 -179 C-38 -206 -12 -222 16 -219 C36 -216 50 -200 54 -180 Z" fill="url(#sg-coat)" stroke={C.coatLine} strokeWidth={1.8} />
        <path d="M-42 -179 C-38 -206 -12 -222 16 -219 C0 -208 -8 -194 -10 -179 Z" fill={C.coatDark} opacity={0.3} />
        {/* puffy fur brim */}
        <path
          d="M-50 -170 C-53 -181 -38 -187 6 -187 C50 -187 64 -181 62 -170 C60 -164 50 -166 40 -167 C20 -170 -8 -170 -34 -167 C-44 -165 -49 -165 -50 -170 Z"
          fill={C.fur}
          stroke={C.furShade}
          strokeWidth={1.8}
        />
        <path d="M-38 -173 C-18 -176 30 -176 50 -173" stroke={C.furShade} strokeWidth={2.4} fill="none" opacity={0.7} />
        {/* holly sprig decoration */}
        <path d="M40 -180 q8 -12 18 -6 q-6 2 -6 8 q-6 -4 -12 -2 Z" fill={C.scarf} stroke={C.scarfDark} strokeWidth={1} />
        <path d="M40 -180 q-12 -8 -6 -18 q2 6 8 6 q-4 6 -2 12 Z" fill={C.scarf} stroke={C.scarfDark} strokeWidth={1} />
        <circle cx={40} cy={-180} r={4} fill="#e8283c" />
        <circle cx={45} cy={-184} r={3.5} fill="#e8283c" />
        <circle cx={39} cy={-181.5} r={1.2} fill="#fff" opacity={0.8} />
      </g>
    </g>
  );
};

/** Hat pompom – a few overlapping circles for a fluffy feel. */
const Pompom: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={12.5} fill={C.fur} stroke={C.furShade} strokeWidth={1.8} />
    <circle cx={-3} cy={-3} r={6} fill="#fff" />
    <path d="M-6 7 Q2 10 9 3" stroke={C.furShade} strokeWidth={2} fill="none" />
  </g>
);

/** "><" eye, tapered at both ends and thick at the corner. dir = 1 → ">" ; dir = -1 → "<". */
const chevron = (cx: number, cy: number, dir: 1 | -1) => {
  const end = cx - dir * 11;
  const apex = cx + dir * 10;
  const inner = cx + dir * 3;
  return `M${end} ${cy - 10} Q${cx} ${cy - 5} ${apex} ${cy} Q${cx} ${cy + 5} ${end} ${cy + 10} Q${cx - dir * 2} ${cy + 4} ${inner} ${cy} Q${cx - dir * 2} ${cy - 4} ${end} ${cy - 10} Z`;
};

/** Scales a feature horizontally around its own center (used for foreshortened eyes). */
const squeeze = (cx: number, sx: number) => `translate(${cx} 0) scale(${sx} 1) translate(${-cx} 0)`;

const Face: React.FC<{ expression: Expression; layout: FaceLayout }> = ({ expression, layout: L }) => {
  const mouthT = `translate(${L.mouthX - 6} 0) ${squeeze(6, L.mouthSx)}`;
  if (expression === "happy") {
    return (
      <g>
        {/* >< eyes */}
        <path d={chevron(-14, -108, 1)} fill={C.line} stroke={C.line} strokeWidth={1.6} transform={`translate(${L.nearEyeX + 14} 0) ${squeeze(-14, L.nearEyeSx)}`} />
        <path d={chevron(28, -108, -1)} fill={C.line} stroke={C.line} strokeWidth={1.6} transform={`translate(${L.farEyeX - 28} 0) ${squeeze(28, L.farEyeSx)}`} />
        {/* wide open smile */}
        <g transform={mouthT}>
          <path d={MOUTH_PATH} fill={C.mouth} />
          <g clipPath="url(#sg-mouth-clip)">
            <ellipse cx={6} cy={-80} rx={8} ry={5} fill={C.tongue} />
          </g>
          <path d={MOUTH_PATH} fill="none" stroke={C.mouthLine} strokeWidth={1.5} />
        </g>
      </g>
    );
  }
  const big = expression === "surprised";
  const ry = big ? 12.5 : 11;
  return (
    <g>
      {[
        { ex: -13, x: L.nearEyeX + 1, sx: L.nearEyeSx },
        { ex: 27, x: L.farEyeX - 1, sx: L.farEyeSx },
      ].map(({ ex, x, sx }) => (
        <g key={ex} transform={`translate(${x - ex} 0) ${squeeze(ex, sx)}`}>
          <ellipse cx={ex} cy={-105} rx={big ? 8.5 : 8} ry={ry} fill="url(#sg-iris)" />
          <ellipse cx={ex} cy={-105} rx={big ? 8.5 : 8} ry={ry} fill="none" stroke={C.line} strokeWidth={1.4} />
          {/* thick, curved upper lashes */}
          <path d={`M${ex - 11} ${-105 - ry + 3} Q${ex} ${-105 - ry - 4} ${ex + 11} ${-105 - ry + 2}`} stroke={C.line} strokeWidth={3.4} fill="none" />
          <circle cx={ex + 2.5} cy={-110} r={3.4} fill="#fff" />
          <circle cx={ex - 3} cy={-99} r={1.7} fill="#fff" opacity={0.9} />
        </g>
      ))}
      {/* eyebrows */}
      <g stroke={C.hairDark} strokeWidth={2.2} fill="none" opacity={0.8}>
        <path
          d={big ? "M-21 -128 Q-13 -133 -5 -129" : "M-21 -126 Q-13 -124 -5 -127"}
          transform={`translate(${L.nearEyeX + 14} 0) ${squeeze(-13, L.nearEyeSx)}`}
        />
        <path
          d={big ? "M19 -129 Q27 -133 35 -128" : "M19 -127 Q27 -129 35 -125"}
          transform={`translate(${L.farEyeX - 28} 0) ${squeeze(27, L.farEyeSx)}`}
        />
      </g>
      <g transform={mouthT}>
        {big ? (
          <path d="M2 -88 C2 -82 10 -82 10 -88 C10 -95 2 -95 2 -88 Z" fill={C.mouth} stroke={C.mouthLine} strokeWidth={1.4} />
        ) : (
          <path d="M-1 -88 Q2.5 -84 6 -88 Q9.5 -84 13 -88" stroke={C.mouthLine} strokeWidth={2} fill="none" />
        )}
      </g>
    </g>
  );
};
