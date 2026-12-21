// Builds public/klynstar-catalog.pdf from data/products.json with a local Chrome.
// Run after changing products: npm run catalog   (set CHROME_PATH if Chrome is elsewhere)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { pathToFileURL } from "node:url";

const root = path.resolve(import.meta.dirname, "..");
const json = (f) => JSON.parse(readFileSync(path.join(root, "data", f), "utf8"));
const products = json("products.json");
const categories = json("categories.json");
const config = readFileSync(path.join(root, "src/config/siteConfig.ts"), "utf8");
const pick = (re) => config.match(re)?.[1] ?? "";
const mobile = pick(/mobile: "([^"]+)"/), email = pick(/email: "([^"]+)"/);
const phones = [...pick(/phones: \[([^\]]+)\]/).matchAll(/"([^"]+)"/g)].map((m) => m[1]).join(" / ");
const minimum = pick(/freeDeliveryMinimum: "([^"]+)"/);

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
const url = (p) => pathToFileURL(path.join(root, "public", p)).href;

const item = (p) => `<li><div class="ph"><img src="${url(p.image)}"></div><b>${esc(p.name)}</b>
${p.sizes.length ? `<p>${esc(p.sizes.join(", "))}</p>` : ""}${p.colors.length ? `<p>${esc(p.colors.join(", "))}</p>` : ""}<p>Sold per ${esc(p.unit)}</p></li>`;

const html = `<!doctype html><html lang="en"><meta charset="utf-8"><title>Klynstar Marketing product catalog</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:wght@600;700&family=Figtree:wght@400;500;600&display=block">
<style>
@page{size:A4;margin:14mm 13mm}@page:first{margin:0}
*{box-sizing:border-box;margin:0;padding:0}body{font:400 9pt/1.35 Figtree,sans-serif;color:#171c14;-webkit-print-color-adjust:exact}
h1,h2{font-family:'Bricolage Grotesque',sans-serif;letter-spacing:-.03em}
.cover{height:296mm;background:#263021;color:#fff;padding:24mm 20mm;display:flex;flex-direction:column;break-after:page}
.cover img{width:26mm}.cover h1{font-size:58pt;line-height:.98;margin-top:auto}.cover>p{font-size:14pt;margin:8mm 0 16mm;color:#dfe2d8;max-width:125mm}
.contact{border-top:1px solid #ffffff40;padding-top:7mm;font-size:12pt;line-height:1.7}.contact b{font-size:20pt;font-family:'Bricolage Grotesque'}
section+section{margin-top:9mm}h2{font-size:21pt;line-height:1.1;break-after:avoid}.blurb{color:#5c6355;margin:1mm 0 4mm;font-size:10pt;break-after:avoid}
ul{list-style:none;display:grid;grid-template-columns:repeat(4,1fr);gap:4mm}li{break-inside:avoid}
.ph{height:33mm;border:1px solid #dfe2d8;border-radius:3mm;padding:2.5mm;margin-bottom:1.5mm;display:flex;align-items:center;justify-content:center}
.ph img{max-width:100%;max-height:100%;object-fit:contain}li b{font-weight:600;line-height:1.2;display:block}li p{color:#5c6355;font-size:7.8pt}
.end{margin-top:10mm;background:#263021;color:#fff;border-radius:4mm;padding:8mm;break-inside:avoid;font-size:11pt}.end h2{margin-bottom:2mm}
</style>
<div class="cover"><img src="${pathToFileURL(path.join(root, "src/app/icon.svg")).href}"><h1>Product catalog</h1>
<p>Janitorial and custodial supplies from Klynstar Marketing. ${products.length} items in ${categories.length} categories.</p>
<div class="contact"><b>${mobile}</b><br>${phones}<br>${email}</div></div>
${categories.map((c) => `<section><h2>${esc(c.name)}</h2><p class="blurb">${esc(c.blurb)}</p><ul>${products.filter((p) => p.category === c.id).map(item).join("")}</ul></section>`).join("")}
<div class="end"><h2>Ask for a quote</h2><p>Send us the items and quantities you need: ${mobile} (Viber), ${phones}, or ${email}.</p><p>Free delivery in Metro Manila for orders of ${minimum} and up.</p></div></html>`;

const dir = mkdtempSync(path.join(tmpdir(), "klynstar-catalog-"));
const out = path.join(root, "public", "klynstar-catalog.pdf");
try {
  const page = path.join(dir, "catalog.html");
  writeFileSync(page, html);
  const chrome = process.env.CHROME_PATH ?? "C:/Program Files/Google/Chrome/Application/chrome.exe";
  execFileSync(chrome, ["--headless=new", "--disable-gpu", `--user-data-dir=${path.join(dir, "profile")}`, "--no-pdf-header-footer", "--virtual-time-budget=8000", `--print-to-pdf=${out}`, pathToFileURL(page).href], { stdio: "ignore", timeout: 60000 });
  console.log(`${out} (${(statSync(out).size / 1e6).toFixed(1)} MB)`);
} finally {
  rmSync(dir, { recursive: true, force: true, maxRetries: 5, retryDelay: 200 });
}
