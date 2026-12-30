// Every photo in ./gallery becomes a gallery entry. See gallery/README.txt.
const files = import.meta.glob("./gallery/*.{jpg,jpeg,png,webp,avif,JPG,JPEG,PNG}", { eager: true, import: "default" });

// Labels that differ from the file name. Renaming the file works too.
const LABELS = {
  "12-open-frame-cradle": "Psoas release tool",
};

// Shown as an example only, because the design's license doesn't allow selling prints.
const NOT_FOR_SALE = ["12-open-frame-cradle"];

function captionFrom(path) {
  const name = path.split("/").pop().replace(/\.\w+$/, "");
  if (LABELS[name]) return LABELS[name];
  if (/^(img|dsc|dscn|pxl|mvimg|image|photo|screenshot)[-_ ]?\d*/i.test(name)) return ""; // camera names say nothing
  const words = name.replace(/^\d+[-_. ]+/, "").replace(/[-_]+/g, " ").trim();
  return /^\d*$/.test(words) ? "" : words[0].toUpperCase() + words.slice(1);
}

export const PHOTOS = Object.entries(files)
  .sort(([a], [b]) => a.localeCompare(b, undefined, { numeric: true }))
  .map(([path, src]) => ({
    src,
    caption: captionFrom(path),
    forSale: !NOT_FOR_SALE.some((name) => path.includes(name)),
  }));
