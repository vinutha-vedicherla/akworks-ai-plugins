// Checks every manifest: valid JSON, server URLs only on mcp.akworks.app, no secrets, prices or private names.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { createHash } from "node:crypto";

const ALLOWED = new Set(["https://mcp.akworks.app/mcp", "https://mcp.akworks.app/public/mcp"]);
const PLAIN_DENY = ["prospecting", "inventory extractor", "akworks.app/admin", "sk_live", "sk_test", "price_", "prod_", "akw_free_", "akw_partner_"];
// Private names, stored as sha256 of the lowercased words (one to four words, with or without spaces).
const HASHED_DENY = new Set(["7bbd1f9c9b5465f60ff61555f7e284786df45b52a23fb748e08c7e76b9e43e7c", "1f007c9e76d44f154f143a9c170a1807a744355c912903fa1da092b9decdd1b1",
  "42846c62cd992f0803a312063fa4183e16fffb97b44d061a337a9c3ff24d9d1b", "141896c6e8bb444ab4f17cd6bbcd68369d8d5a8a19486ccceeac74decd933808",
  "14946548510ab83f92c43555e4ff2d4819edf1931450db73629ddb4eb1a0e00b", "086fa3a80f3a6fa8e3fc88678f26d96270408a01ccf54ade12b3abf9d5b2f712",
  "2927151df8467fc6674f1a8c0d7d5ab2f3986d0dfbcd79cdefe54de8fc04f4c4", "c679663d61e6e0933ac0553688a475c996abaa9aba65ee267909d67999657f0a",
  "279a2cd442ec7f1d429a4858e102cfe6afa8bf63dab18f3ac51c9834fdf46467"]);
const files = (d) => readdirSync(d).flatMap((f) => { if ([".git", "node_modules"].includes(f)) return []; const p = join(d, f); return statSync(p).isDirectory() ? files(p) : /\.(json|md|sh|mjs)$/.test(f) ? [p] : []; });
const sha = (s) => createHash("sha256").update(s).digest("hex");
let bad = 0;
const fail = (f, m) => { bad++; console.error(`FAIL ${f}: ${m}`); };
for (const f of files(".")) {
  if (f === join("scripts", "check.mjs")) continue;
  const text = readFileSync(f, "utf8"), low = text.toLowerCase();
  if (f.endsWith(".json")) {
    let j; try { j = JSON.parse(text); } catch (e) { fail(f, "invalid JSON"); continue; }
    // Server URLs: anything under mcpServers / servers / remotes, plus links.json's server fields.
    const walk = (o, k = "", inServer = false) => {
      if (typeof o === "string") { if (inServer && ["url", "serverUrl", "httpUrl", "server", "public_only"].includes(k) && !ALLOWED.has(o)) fail(f, `server URL not allowed: ${o}`); }
      else if (o && typeof o === "object") for (const [kk, v] of Object.entries(o)) walk(v, kk, inServer || ["mcpServers", "servers", "remotes"].includes(kk));
    };
    walk(j, "", f.endsWith("links.json"));
  }
  for (const d of PLAIN_DENY) if (low.includes(d)) fail(f, `contains "${d}"`);
  if (/\.(json|md)$/.test(f) && /\$\s?\d/.test(text)) fail(f, "contains a price");
  const words = low.replace(/[^a-z0-9]+/g, " ").trim().split(/\s+/);
  for (let n = 1; n <= 4; n++) for (let i = 0; i + n <= words.length; i++) { const w = words.slice(i, i + n); if (HASHED_DENY.has(sha(w.join(" "))) || HASHED_DENY.has(sha(w.join("")))) fail(f, "contains a private name"); }
}
if (bad) { console.error(`${bad} problem(s)`); process.exit(1); }
console.log("ok: all manifests valid, URLs on mcp.akworks.app, nothing private");
