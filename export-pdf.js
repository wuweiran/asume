import { chromium } from "playwright";
import { pathToFileURL } from "node:url";
import path from "node:path";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
const source = pathToFileURL(path.resolve("index.html")).href;
const outputPath = process.argv[2] ?? "resume-template.pdf";

await page.goto(source, { waitUntil: "networkidle" });
await page.pdf({
  path: outputPath,
  format: "A4",
  printBackground: true,
  preferCSSPageSize: true,
  margin: { top: "0", right: "0", bottom: "0", left: "0" }
});

await browser.close();
console.log(`Created ${outputPath}`);