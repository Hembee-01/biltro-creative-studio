// Run with Node.js from the project root. No packages or network access required.
import { copyFileSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const files = [
  "style.css", "script.js", "motion.js", "projects.js",
  "assets/contact/contact.js",
  "biltro-footer.js",
  "assets/services/services.js", "assets/services/services.png",
  "assets/fonts/Montserrat-LICENSE.txt",
  "assets/fonts/montserrat-latin-wght-normal.woff2",
  "assets/fonts/montserrat-latin-wght-italic.woff2",
  "assets/logos/biltro-logo.png", "assets/logos/favicon.png",
  "assets/images/biltro-social.png",
  "assets/images/hero-creator-480.webp", "assets/images/hero-creator-1024.webp",
  "assets/images/network-background.jpg", "assets/images/orange-dot-pattern.png",
  "assets/images/span-preview.jpg",
  "assets/images/super.jpg",
  "assets/images/metricflow.jpg",
  "assets/images/medsimplify.svg",
  "assets/images/founder-ridwan.webp",
  "assets/images/founder-mubarak.webp", "assets/images/founder-uthman.png",
  "assets/vendor/gsap/gsap.min.js", "assets/vendor/gsap/ScrollTrigger.min.js"
];

const productionURL = "https://hembee-01.github.io/biltro-creative-studio/";
const base = new URL(process.argv[2] ?? productionURL);
if (base.protocol !== "https:" || base.username || base.password || base.search || base.hash) {
  throw new Error("Use the HTTPS site address including any repository path, without credentials, query or fragment.");
}
if (!base.pathname.endsWith("/")) base.pathname += "/";
const page = base.href.replaceAll("&", "&amp;");
const html = readFileSync("index.html", "utf8")
  .replace('<biltro-contact id="contact" demo>', '<biltro-contact id="contact">')
  .replace("</title>", () => `</title>
    <link rel="canonical" href="${page}">
    <meta property="og:url" content="${page}">
    <meta name="twitter:url" content="${page}">`)
  .replaceAll('content="assets/images/biltro-social.png"', () => `content="${page}assets/images/biltro-social.png"`);

for (const file of files) {
  mkdirSync(dirname("dist/" + file), { recursive: true });
  copyFileSync(file, "dist/" + file);
}
writeFileSync("dist/index.html", html);
writeFileSync("dist/.nojekyll", "");
