// Everything you'd change day to day lives here: prices, items, printers and filament.
import {
  mdiViewGridOutline, mdiHook, mdiFormatText, mdiCellphone, mdiWrenchOutline,
  mdiLinkVariant, mdiCubeOutline, mdiLightbulbOutline,
} from "@mdi/js";

// Sends to the same Formspree form (and inbox) as the portfolio's contact form
export const FORM_ENDPOINT = "https://formspree.io/f/mzzppagp";
export const EMAIL = "pross326@gmail.com";

// Filament costs you roughly $0.01 to $0.02 a gram. The printer runs unattended, so hours are cheap.
export const PRICING = { setup: 7, perGram: 0.05, perHour: 0.6, minimum: 12, newColor: 5 };

// What customers see. Size alone can't tell you a print's weight, so show a range, not one number.
export function priceRange(spec, quantity = 1, extra = 0) {
  const { setup, perGram, perHour, minimum } = PRICING;
  const typical = setup + quantity * (spec.grams * perGram + spec.hours * perHour);
  const low = Math.max(minimum, Math.floor(typical * 0.8)) + extra;
  const high = Math.max(minimum, Math.ceil(typical * 1.2)) + extra;
  return high - low < 3 ? `About ${money(low)}` : `${money(low)} to ${money(high)}`;
}

export const money = (n) => (Number.isInteger(n) ? `$${n}` : `$${n.toFixed(2)}`);

// Typical weight and print time for each size. Check these against real slicer numbers.
export const SIZES = [
  { id: "small", label: "Small", inches: 2, like: "a keychain or a hook", grams: 20, hours: 1 },
  { id: "medium", label: "Medium", inches: 4, like: "a phone stand", grams: 60, hours: 2.5 },
  { id: "large", label: "Large", inches: 6, like: "a desk organizer", grams: 120, hours: 5 },
  { id: "xl", label: "XL", inches: 8, like: "a big planter", grams: 350, hours: 13 },
];

// The three ways to start a request
export const STARTS = [
  { value: "link", icon: mdiLinkVariant, label: "I found something online", hint: "Paste its link" },
  { value: "file", icon: mdiCubeOutline, label: "I have a 3D file", hint: "Share it from Drive or Dropbox" },
  { value: "idea", icon: mdiLightbulbOutline, label: "I just have an idea", hint: "Describe it and I'll find or design it" },
];

// These no longer appear on the page, but Marketplace links still open the form with one picked.
// Link a Marketplace listing straight to an item with /3d-printing/?item=<id>
// `ask` is the question the form shows when someone picks that item.
// To show a photo: put it in public/prints/ and add  photo: "/prints/name.webp"
export const ITEMS = [
  { id: "bins", icon: mdiViewGridOutline, name: "Drawer bins", desc: "Set of four Gridfinity bins, sized to your drawer.", ask: "What size is your drawer, and what will you keep in it?", grams: 140, hours: 5 },
  { id: "pegboard", icon: mdiHook, name: "Pegboard holders", desc: "Hooks, shelves and tool holders that fit an IKEA Skådis board.", ask: "What do you want to hang?", grams: 45, hours: 2 },
  { id: "sign", icon: mdiFormatText, name: "Name signs", desc: "A name or short phrase for a desk, door or shelf.", ask: "What should it say, and where will it go?", grams: 90, hours: 4 },
  { id: "stand", icon: mdiCellphone, name: "Phone or headphone stand", desc: "Tell me which device and I'll match the fit.", ask: "Which phone or headphones is it for?", grams: 60, hours: 2.5 },
  { id: "part", icon: mdiWrenchOutline, name: "Replacement parts", desc: "Clips, knobs, brackets and caps, made from your measurements.", ask: "What is the part for, and what are its measurements?", grams: 20, hours: 1 },
];

// Pictures live in public/prints/. Swap in your own photos under the same names.
export const PRINTERS = [
  {
    name: "Bambu Lab P1S with AMS 2 Pro", photo: "/prints/p1s.webp", enclosed: true,
    desc: "Fully enclosed, so drafts can't disturb a print. The unit on top keeps filament dry and switches between up to four colors in one print. It levels its own bed and cancels out vibration, which keeps surfaces smooth.",
  },
  {
    name: "Bambu Lab A1", photo: "/prints/a1.webp",
    desc: "For everyday, single-color prints. It checks its height, bed level, vibration and nozzle pressure before every job, then adjusts the flow of plastic as it goes. That keeps corners sharp and results consistent.",
  },
];

// Colors in stock. Add or remove a line when that changes.
export const COLORS = [
  { name: "Black", hex: "#16181D" },
  { name: "White", hex: "#F4F5F7" },
  { name: "Red", hex: "#D0312D" },
  { name: "Blue", hex: "#1F5FD0" },
  { name: "Purple", hex: "#7A3FBF" },
  { name: "Pink", hex: "#F28AB2" },
];
export const MAX_COLORS = 4; // the AMS holds four spools
export const OTHER = "Another color";

export const FILAMENTS = [
  { name: "PLA", desc: "Strong enough for most things around the house. It can soften in a hot car or in direct summer sun." },
];

export const QUESTIONS = [
  { q: "Where do I find something to print?", a: "Search a free model site like MakerWorld, Printables or Thingiverse for what you want, such as \"headphone stand\". Copy the page's address and paste it into the form below. If you can't find one, describe it and I'll look." },
  { q: "What will it look like?", a: "It's solid plastic with a slightly matte finish. The printer builds it in thin layers, so you'll see fine lines up close, and there can be small marks where the print needed support. Colors can look a little different from your screen." },
  { q: "How long does it take?", a: "Small things print in an hour or two, and big ones can run most of a day. I'll give you a date with your price." },
  { q: "How strong is it?", a: "Good for organizers, stands, signs and light-duty parts. Thin pieces can snap, and heat softens the plastic, so keep it out of hot cars. Don't use it for anything that keeps someone safe or holds a heavy load." },
  { q: "Can I use it for food or drinks?", a: "I don't recommend it. Food gets trapped between the layers, and a dishwasher can warp it." },
  { q: "What if I need something bigger than 10 inches?", a: "I can often print it in pieces that fit together. Tell me the full size and I'll let you know." },
  { q: "What if something's wrong with my print?", a: "I check every print before it goes out, and I won't send one with a problem. If it gets damaged in shipping, send me a photo and I'll reprint it for free. If the measurements you gave me were off, I can print it again as a new order." },
];
