// Builds public/cv.pdf from cv/cv.html with a headless Chromium browser (Edge or Chrome).
// Usage: npm run cv   (set CHROME_PATH to use a specific browser)
import { execFileSync } from "node:child_process";
import { existsSync, statSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const source = resolve(root, "cv/cv.html");
const output = resolve(root, "public/cv.pdf");

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
  "/usr/bin/google-chrome",
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
].filter(Boolean);

const browser = candidates.find((path) => existsSync(path));
if (!browser) {
  console.error("No Chrome or Edge found. Set CHROME_PATH to a Chromium-based browser.");
  process.exit(1);
}

const before = existsSync(output) ? statSync(output).mtimeMs : 0;
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  "--no-pdf-header-footer",
  `--print-to-pdf=${output}`,
  pathToFileURL(source).href,
], { stdio: "ignore" });

if (!existsSync(output) || statSync(output).mtimeMs === before) {
  console.error("The browser ran but did not write public/cv.pdf.");
  process.exit(1);
}
console.log(`Wrote ${output} (${Math.round(statSync(output).size / 1024)} KB)`);
