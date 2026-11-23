import { readFileSync, existsSync } from "node:fs";
import { join } from "node:path";

const root = new URL("../", import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, "$1");
const out = join(root, "out");
if (!existsSync(out)) {
  console.log("verify-seo: skipped. The site now builds as a server app, so there is no static out folder.");
  process.exit(0);
}
const failures = [];

function read(relativePath) {
  const path = join(out, relativePath);
  if (!existsSync(path)) {
    failures.push(`Missing exported file: ${relativePath}`);
    return "";
  }
  return readFileSync(path, "utf8");
}

function expect(content, pattern, message) {
  if (!pattern.test(content)) failures.push(message);
}

function reject(content, pattern, message) {
  if (pattern.test(content)) failures.push(message);
}

const home = read("index.html");
const refSheet = read(join("furry-ref-sheet-commission", "index.html"));
const speciesHub = read(join("species", "index.html"));
const faq = read(join("faq", "index.html"));
const blog = read(join("blog", "furry-ref-sheet-cost", "index.html"));
const privacy = read(join("privacy", "index.html"));
const sitemap = read("sitemap.xml");
const robots = read("robots.txt");
const llms = read("llms.txt");

expect(home, /<link rel="canonical" href="https:\/\/www\.refpaw\.com\/"/, "Home canonical is not www.refpaw.com.");
expect(home, /<meta property="og:url" content="https:\/\/www\.refpaw\.com\/"/, "Home is missing its Open Graph URL.");
expect(home, /"@type":"Organization"/, "Home is missing Organization JSON-LD.");
expect(home, /"@type":"WebSite"/, "Home is missing WebSite JSON-LD.");
expect(refSheet, /"@type":"Service"/, "Ref sheet page is missing Service JSON-LD.");
expect(refSheet, /"@type":"AggregateOffer"/, "Ref sheet page is missing price structured data.");
expect(refSheet, /"@type":"BreadcrumbList"/, "Ref sheet page is missing BreadcrumbList JSON-LD.");
expect(faq, /"@type":"FAQPage"/, "FAQ page is missing FAQPage JSON-LD.");
expect(blog, /datePublished/, "Cost guide is missing a publish date.");
expect(speciesHub, /Fursona species guides and art commissions/, "Species index was not exported.");
expect(privacy, /What we do with your information/, "Privacy page was not exported.");
expect(llms, /https:\/\/www\.refpaw\.com\/commissions\//, "llms.txt is missing service links.");
expect(sitemap, /https:\/\/www\.refpaw\.com\/species\//, "Sitemap is missing the species hub.");
expect(sitemap, /https:\/\/www\.refpaw\.com\/privacy\//, "Sitemap is missing the privacy page.");
expect(sitemap, /https:\/\/www\.refpaw\.com\/blog\/furry-ref-sheet-cost\//, "Sitemap is missing the cost guide.");
reject(sitemap, /furry-ref-sheet-cost-2026/, "Sitemap still lists the dated cost URL.");
reject(sitemap, /\/(start|queue|terms|brandbook)\//, "Sitemap contains a noindex utility route.");
reject(sitemap, /\/species\/(dragon|protogen)\//, "Sitemap contains a species page without matching portfolio work.");
expect(robots, /Sitemap: https:\/\/www\.refpaw\.com\/sitemap\.xml/, "robots.txt points at the wrong sitemap.");
reject(robots, /Disallow:/, "robots.txt still disallows a noindex page.");
reject(robots, /^Host:/m, "robots.txt still sends a Host line.");

for (const [name, html] of [
  ["home", home],
  ["ref sheet", refSheet],
]) {
  reject(html, /From \$\[/, `${name} contains a bracketed price in metadata or copy.`);
  reject(html, /mailto:(?:%5B|\[)/i, `${name} contains a bracketed mailto link.`);
  reject(html, /Replace this paragraph before launch|Confirm them in/, `${name} contains a developer placeholder.`);
}

if (failures.length) {
  console.error(`SEO verification failed (${failures.length}):`);
  failures.forEach((failure) => console.error(`- ${failure}`));
  process.exit(1);
}

console.log("SEO verification passed.");
