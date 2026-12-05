import { copyFile, mkdir } from "node:fs/promises";

const pages = ["index.html", "about.html", "menu.html", "commitment.html", "access.html", "style.css"];
const assets = [
  "hero-wide.webp", "hero-mobile.webp", "mark.webp", "paper.webp", "about-art.webp",
  "interior.webp", "menu-art.webp", "ingredients-art.webp", "access-art.webp",
  "mochiy-display.woff2", "Mochiy-Pop-One-OFL.txt",
];

await mkdir(new URL("dist/assets/", import.meta.url), { recursive: true });
await Promise.all([...pages, ...assets.map((asset) => `assets/${asset}`)].map((file) =>
  copyFile(new URL(file, import.meta.url), new URL(`dist/${file}`, import.meta.url)),
));
