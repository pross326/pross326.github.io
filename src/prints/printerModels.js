// Simplified 3D drawings of the two kinds of printer, and what each part does for the finished print.
// Units are roughly inches. x is left/right, y is up, z is toward you.
import { COLORS } from "./shop.js";

const STEEL = [176, 188, 208];
const DARK = [74, 86, 110];
const SHELL = [104, 118, 146];
const GOLD = [196, 158, 88];
const BLUE = [77, 168, 255];
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

function box(x, y, z, w, h, d, color, alpha = 1) {
  const [X, Y, Z] = [w / 2, h / 2, d / 2];
  const at = (a, b, c) => [x + a * X, y + b * Y, z + c * Z];
  return [
    [[0, 1, 0], [at(-1, 1, -1), at(-1, 1, 1), at(1, 1, 1), at(1, 1, -1)]],
    [[0, -1, 0], [at(-1, -1, -1), at(1, -1, -1), at(1, -1, 1), at(-1, -1, 1)]],
    [[0, 0, 1], [at(-1, -1, 1), at(1, -1, 1), at(1, 1, 1), at(-1, 1, 1)]],
    [[0, 0, -1], [at(-1, -1, -1), at(-1, 1, -1), at(1, 1, -1), at(1, -1, -1)]],
    [[1, 0, 0], [at(1, -1, -1), at(1, 1, -1), at(1, 1, 1), at(1, -1, 1)]],
    [[-1, 0, 0], [at(-1, -1, -1), at(-1, -1, 1), at(-1, 1, 1), at(-1, 1, -1)]],
  ].map(([normal, points]) => ({ normal, points, color, alpha }));
}

// A many-sided prism lying along x (a spool) or standing along y (a print layer)
function prism(axis, x, y, z, r, length, sides, color, { r2 = r, turn = 0 } = {}) {
  const ring = (end, radius) => Array.from({ length: sides }, (_, i) => {
    const a = turn + (i / sides) * Math.PI * 2;
    const [u, v] = [Math.cos(a) * radius, Math.sin(a) * radius];
    return axis === "x" ? [x + end, y + u, z + v] : [x + u, y + end, z + v];
  });
  const low = ring(-length / 2, r2);
  const high = ring(length / 2, r);
  const faces = low.map((_, i) => {
    const j = (i + 1) % sides;
    const a = turn + ((i + 0.5) / sides) * Math.PI * 2;
    return {
      normal: axis === "x" ? [0, Math.cos(a), Math.sin(a)] : [Math.cos(a), 0, Math.sin(a)],
      points: [low[i], low[j], high[j], high[i]],
      color,
    };
  });
  const cap = axis === "x" ? [1, 0, 0] : [0, 1, 0];
  return [...faces, { normal: cap, points: high, color }, { normal: cap.map((n) => -n), points: low, color }];
}

const sample = (floor) => Array.from({ length: 11 }, (_, i) =>
  prism("y", 0, floor + 0.2 + i * 0.4, 0, 1.5 + Math.sin(0.5 + i * 0.24) * 0.9, 0.4, 6, BLUE, { turn: i * 0.07 })).flat();

const toolhead = (y, z) => [
  ...box(0, y, z, 2.6, 3, 2.2, STEEL),
  ...box(0, y + 0.3, z + 1.2, 1.5, 1.5, 0.3, DARK),
  ...prism("y", 0, y - 1.95, z, 0.75, 0.9, 6, GOLD, { r2: 0.2 }),
];

// `wall` is the way an outer panel faces, and `layer` settles what is drawn over what.
// Each group moves by `out` when the printer is pulled apart. `moves` parts also travel while printing.
export const MODELS = {
  enclosed: [
    {
      id: "dryer", name: "Filament dryer", stat: "4 spools", dot: [4.6, 22.6, 0],
      text: "Holds four colors in a sealed box and dries them at up to 65°C. Damp plastic prints rough, so dry plastic matters. It also swaps colors in the middle of a print.",
      groups: [{ out: [0, 10.5, 0], layer: 60, faces: [
        ...box(0, 17.4, 0, 13, 1.8, 9, DARK),
        ...COLORS.slice(1, 5).flatMap((c, i) => prism("x", -4.65 + i * 3.1, 20, 0, 2.7, 2.1, 14, hex(c.hex))),
        ...box(0, 20.6, 0, 13, 4.6, 9, STEEL, 0.13),
      ] }],
    },
    {
      id: "motion", name: "Motion system", stat: "20 in. per second", dot: [5.6, 14, -3],
      text: "The print head can travel at up to 20 inches a second. The printer cancels out its own vibration as it goes, which keeps walls smooth instead of rippled.",
      groups: [{ out: [0, 4.5, 0], faces: [
        ...box(-5.6, 13.6, 0, 0.8, 0.8, 12, STEEL), ...box(5.6, 13.6, 0, 0.8, 0.8, 12, STEEL),
        ...box(0, 13.6, -0.9, 10.4, 0.6, 0.6, STEEL),
        ...[[-5.6, -5.6], [5.6, -5.6], [-5.6, 5.6], [5.6, 5.6]].flatMap(([x, z]) => box(x, 13.6, z, 1.5, 1.3, 1.5, DARK)),
      ] }],
    },
    {
      id: "head", name: "Print head", stat: "0.4 mm nozzle", dot: [0, 13.6, 1.2],
      text: "Melts plastic at up to 300°C and lays it down through an opening about as wide as four sheets of paper. That's how fine the detail can get.",
      groups: [{ out: [0, 1.6, 0], moves: "head", faces: toolhead(12.4, 0.6) }],
    },
    {
      id: "bed", name: "Heated bed", stat: "Levels itself", dot: [4.6, 5.4, 4.6],
      text: "The printer measures the bed and corrects for any tilt, so the first layer goes down flat. The heat holds your print in place, and the textured sheet gives the bottom an even finish.",
      groups: [
        { out: [0, -2.4, 0], faces: box(0, 4.6, 0, 10.6, 0.7, 10.6, DARK) },
        { out: [0, -0.8, 0], faces: [...box(0, 5.1, 0, 10.2, 0.2, 10.2, GOLD), ...sample(5.2)] },
      ],
    },
    {
      id: "body", name: "Enclosed body", stat: "Closed on all sides", dot: [5.8, 15.6, 7],
      text: "Walls and a door keep drafts away while it prints. Steady air helps layers bond and makes corners less likely to curl up.",
      groups: [
        { out: [0, 7.2, 0], see: true, layer: 45, faces: box(0, 16.35, 0, 14, 0.3, 14, SHELL) },
        { out: [0, -5, 0], layer: -60, faces: box(0, 0, 0, 14, 1.8, 14, SHELL) },
        { out: [-6, 0, 0], see: true, wall: [-1, 0, 0], faces: box(-6.8, 8.6, 0, 0.4, 15.4, 14, SHELL) },
        { out: [6, 0, 0], see: true, wall: [1, 0, 0], faces: box(6.8, 8.6, 0, 0.4, 15.4, 14, SHELL) },
        { out: [0, 0, -6], see: true, wall: [0, 0, -1], faces: box(0, 8.6, -6.8, 13.2, 15.4, 0.4, SHELL) },
        { out: [0, 0, 7], wall: [0, 0, 1], faces: [
          ...box(0, 8.4, 6.8, 11, 13, 0.15, STEEL, 0.14),
          ...box(0, 15.6, 6.8, 13.2, 1.4, 0.4, SHELL), ...box(0, 1.4, 6.8, 13.2, 1, 0.4, SHELL),
          ...box(-6.05, 8.4, 6.8, 1.1, 13, 0.4, SHELL), ...box(6.05, 8.4, 6.8, 1.1, 13, 0.4, SHELL),
        ] },
      ],
    },
    {
      id: "camera", name: "Camera", stat: "Live view", dot: [-5.4, 13, 5.2],
      text: "Lets me check on a long print without standing next to it, and stop it if something looks wrong.",
      groups: [{ out: [-7, 4, -1], layer: 40, faces: [...box(-5.4, 12, 5.2, 2, 1.9, 1.7, STEEL), ...prism("x", -4.25, 12, 5.2, 0.6, 0.4, 12, DARK)] }],
    },
  ],
  open: [
    {
      id: "frame", name: "Metal frame", stat: "Steel and aluminum", dot: [6.6, 13, -0.6],
      text: "A stiff frame keeps the print head steady, so each layer lands right on top of the last one.",
      groups: [{ out: [0, 5, -6], faces: [
        ...box(-6.6, 8.8, -1.6, 1.4, 14, 1.8, STEEL), ...box(6.6, 8.8, -1.6, 1.4, 14, 1.8, STEEL),
        ...box(0, 16.3, -1.6, 14.6, 1.2, 1.8, SHELL),
      ] }],
    },
    {
      id: "motion", name: "Motion system", stat: "20 in. per second", dot: [-4.6, 10.5, 0.4],
      text: "The print head can travel at up to 20 inches a second on metal rails. The printer measures its own vibration and cancels it out, so walls come out smooth.",
      groups: [{ out: [0, 4, 0], faces: [...box(0, 10.5, -0.1, 14.6, 1, 1, STEEL), ...box(7.6, 10.5, -0.1, 1.6, 1.9, 1.7, DARK)] }],
    },
    {
      id: "head", name: "Print head", stat: "0.4 mm nozzle", dot: [0, 11.9, 1.8],
      text: "A sensor reads the pressure in the nozzle and adjusts the flow of plastic as it prints. That keeps corners sharp and surfaces even.",
      groups: [{ out: [0, 4, 6], moves: "head", faces: toolhead(10.6, 1.5) }],
    },
    {
      id: "bed", name: "Heated bed", stat: "10 by 10 inches", dot: [4.6, 3.3, 4.6],
      text: "Your print sits on a warm, textured sheet that holds it still while it's built, then lets go when it cools. The texture gives the bottom an even finish.",
      groups: [
        { out: [0, -1.6, 0], moves: "bed", faces: box(0, 2.5, 0, 10.6, 0.6, 10.6, DARK) },
        { out: [0, 0, 0], moves: "bed", faces: [...box(0, 2.95, 0, 10.2, 0.2, 10.2, GOLD), ...sample(3.05)] },
      ],
    },
    {
      id: "base", name: "Self-tuning", stat: "Before every print", dot: [4.5, 0.6, 6.4],
      text: "Before each job it checks its height, bed level, vibration and nozzle pressure, then corrects itself. There's no guesswork, so prints come out consistent.",
      groups: [{ out: [0, -6, 0], layer: -60, faces: [...box(0, 0.6, 0, 13, 1.9, 13, SHELL), ...box(-3.4, 1.7, 0, 0.7, 0.4, 12, STEEL), ...box(3.4, 1.7, 0, 0.7, 0.4, 12, STEEL)] }],
    },
    {
      id: "camera", name: "Camera", stat: "Live view", dot: [-7.9, 8.4, 0],
      text: "Lets me check on a long print without standing next to it, and stop it if something looks wrong.",
      groups: [{ out: [-4, 0, 2], faces: [...box(-7.9, 7.4, 0, 1.8, 1.9, 2, STEEL), ...prism("x", -6.85, 7.4, 0, 0.6, 0.4, 12, DARK)] }],
    },
  ],
};
