import { copyFile, mkdir } from "node:fs/promises";

const pages = ["index.html", "about.html", "menu.html", "commitment.html", "access.html", "style.css"];
const assets = [
  "neighborhood-hero.webp", "neighborhood-mobile.webp", "neighborhood-tablet.webp",
  "neighborhood-mark.webp",
  "neighborhood-paper.webp", "neighborhood-about.webp", "neighborhood-interior.webp",
  "neighborhood-menu.webp", "neighborhood-produce.webp", "neighborhood-access.webp",
  "neighborhood-fish.webp", "neighborhood-pork.webp", "neighborhood-vegetables.webp",
  "neighborhood-market.webp", "neighborhood-fire.webp", "neighborhood-mincho.woff2",
  "Shippori-Mincho-B1-OFL.txt",
];

await mkdir(new URL("dist/assets/", import.meta.url), { recursive: true });
await Promise.all([...pages, ...assets.map((asset) => `assets/${asset}`)].map((file) =>
  copyFile(new URL(file, import.meta.url), new URL(`dist/${file}`, import.meta.url)),
));
