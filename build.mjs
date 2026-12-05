import { copyFile, mkdir } from "node:fs/promises";

const pages = ["index.html", "about.html", "menu.html", "commitment.html", "access.html", "style.css"];
const assets = [
  "evening-hero.webp", "evening-mobile.webp", "evening-mark.webp", "evening-about.webp",
  "evening-interior.webp", "evening-menu.webp", "evening-produce.webp", "evening-access.webp",
  "evening-mincho.woff2", "Shippori-Mincho-OFL.txt",
];

await mkdir(new URL("dist/assets/", import.meta.url), { recursive: true });
await Promise.all([...pages, ...assets.map((asset) => `assets/${asset}`)].map((file) =>
  copyFile(new URL(file, import.meta.url), new URL(`dist/${file}`, import.meta.url)),
));
