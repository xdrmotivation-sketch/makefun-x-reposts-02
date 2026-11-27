// Entry: makefun-x-reposts-02 — prints the entry's post list summary.
// Node 22, stdlib only, no network, deterministic.
import { readFileSync } from "node:fs";
const posts = (JSON.parse(readFileSync(new URL("POSTS.json", import.meta.url), "utf8")) as { posts: string[] }).posts;
console.log(`entry posts: ${posts.length}`);
for (const p of [...posts].sort()) console.log(` - ${p}`);
