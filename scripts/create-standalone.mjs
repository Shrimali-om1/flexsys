import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";

const root = process.cwd();
const htmlPath = path.join(root, ".next", "server", "app", "index.html");
const logoPath = path.join(root, "public", "flexsys-logo.png");
const cataloguePath = path.join(root, "public", "flexsys-product-catalogue.pdf");
const faviconPath = path.join(root, "app", "favicon.ico");
const outputPath = path.join(root, "flexsys-website-preview.html");

const sourceHtml = await readFile(htmlPath, "utf8");
const cssHref = sourceHtml.match(/href="(\/_next\/static\/chunks\/[^"]+\.css)"/)?.[1];

if (!cssHref) {
  throw new Error("Could not find the generated stylesheet in the production HTML.");
}

const cssPath = path.join(root, ".next", ...cssHref.split("/").filter(Boolean).slice(1));

const [css, logo, catalogue, favicon] = await Promise.all([
  readFile(cssPath, "utf8"),
  readFile(logoPath),
  readFile(cataloguePath),
  readFile(faviconPath),
]);

const logoData = `data:image/png;base64,${logo.toString("base64")}`;
const catalogueData = `data:application/pdf;base64,${catalogue.toString("base64")}`;
const faviconData = `data:image/x-icon;base64,${favicon.toString("base64")}`;

let html = sourceHtml;

// Remove framework runtime resources; the server-rendered markup is enough for this preview.
html = html.replace(/<link rel="preload" as="script"[^>]*>/g, "");
html = html.replace(/<script\b[^>]*src="\/_next\/[^"]*"[^>]*><\/script>/g, "");
html = html.replace(/<script>\(self\.__next_f=self\.__next_f\|\|\[\]\)\.push\(\[0\]\)<\/script>/g, "");
html = html.replace(/<script>self\.__next_f\.push\([\s\S]*?<\/script>/g, "");
html = html.replace(/<div hidden="">[\s\S]*?<\/div>/, "");

// Make the file completely portable.
html = html.replace(
  /<link rel="stylesheet" href="\/_next\/static\/chunks\/[^"]+" data-precedence="next"\/>/,
  `<style>${css}\n.reveal{opacity:1!important;transform:none!important}</style>`
);
html = html.replace(
  /<link rel="icon" href="[^"]+" sizes="256x256" type="image\/x-icon"\/>/,
  `<link rel="icon" href="${faviconData}" type="image/x-icon"/>`
);
html = html.replace(/<img\b([^>]*?)\s+srcSet="[^"]*"([^>]*?)\s+src="[^"]*"\/>/g, (_, before, after) => {
  return `<img${before}${after} src="${logoData}"/>`;
});
html = html.replace(/href="\/flexsys-product-catalogue\.pdf"/g, `href="${catalogueData}"`);

// Repair legacy text encoding sequences present in the original project source.
const replacements = new Map([
  ["â€”", "—"],
  ["â€“", "–"],
  ["âˆ’", "−"],
  ["â†’", "→"],
  ["â—†", "◆"],
  ["â€º", "›"],
  ["â€œ", "“"],
  ["â€", "”"],
  ["â€™", "’"],
  ["Â·", "·"],
  ["Â©", "©"],
  ["Â°C", "°C"],
  ["ðŸ‡®ðŸ‡³", "🇮🇳"],
]);

for (const [broken, repaired] of replacements) {
  html = html.replaceAll(broken, repaired);
}

const previewScript = `
<script>
const menuButton = document.querySelector(".nav-toggle");
const navInner = document.querySelector(".nav-inner");

menuButton?.addEventListener("click", function () {
  const isOpen = navInner.classList.toggle("nav-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
});

document.addEventListener("click", function (event) {
  const link = event.target.closest('a[href^="#"]');
  if (!link) return;
  navInner?.classList.remove("nav-open");
  menuButton?.setAttribute("aria-expanded", "false");
  const id = link.getAttribute("href");
  if (!id || id === "#") return;
  const target = document.querySelector(id);
  if (target) {
    event.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });
  }
});
</script>`;

html = html.replace("</body>", `${previewScript}</body>`);
await writeFile(outputPath, html, "utf8");

console.log(`Created ${outputPath}`);
