// Rebuilds public/Shahid-Ayyub-UI-Developer-Resume.pdf from resume-source/resume.html
// using headless Google Chrome. Run: npm run resume
import { execFileSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const candidates = [
  process.env.CHROME_PATH,
  "C:/Program Files/Google/Chrome/Application/chrome.exe",
  "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
].filter(Boolean);
const browser = candidates.find((p) => existsSync(p));
if (!browser) {
  console.error("Chrome or Edge not found. Set CHROME_PATH to your browser executable.");
  process.exit(1);
}

const src = pathToFileURL(resolve("resume-source/resume.html")).href;
const out = resolve("public/Shahid-Ayyub-UI-Developer-Resume.pdf");
execFileSync(browser, [
  "--headless=new",
  "--disable-gpu",
  `--user-data-dir=${mkdtempSync(join(tmpdir(), "resume-"))}`,
  "--no-pdf-header-footer",
  `--print-to-pdf=${out}`,
  src,
], { stdio: "ignore" });
console.log("Resume PDF written to", out);
