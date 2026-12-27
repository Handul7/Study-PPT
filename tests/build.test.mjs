// 실행: node --test tests/*.test.mjs   (인터넷 없이 돈다)
import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("..", import.meta.url));
const at = (p) => join(root, p);
const dir = mkdtempSync(join(tmpdir(), "study-ppt-"));
const run = (input, output) => spawnSync(process.execPath, [at("templates/html-deck/build.mjs"), input, output], { cwd: dir, encoding: "utf8" });
let n = 0;
const build = (deck) => {
  const input = join(dir, `${++n}.json`), output = join(dir, `${n}.html`);
  writeFileSync(input, JSON.stringify(deck));
  const r = run(input, output);
  return { ok: r.status === 0, log: r.stdout + r.stderr, html: () => readFileSync(output, "utf8") };
};
const flow = (nodes, more = {}) => ({ ...more, scenes: [{ headline: "제목", diagram: "flow", data: { nodes } }] });
const video = (data) => ({ scenes: [{ headline: "영상", diagram: "video", data }] });

for (const [example, demo] of [["scenes.example.en.json", "docs/index.html"], ["scenes.example.json", "docs/ko/index.html"]]) {
  test(`${example} builds, and ${demo} is up to date`, () => {
    const output = join(dir, example + ".html");
    const r = run(at("templates/html-deck/" + example), output);
    assert.equal(r.status, 0, r.stdout + r.stderr);
    assert.ok(readFileSync(output, "utf8") === readFileSync(at(demo), "utf8"), "run scripts/build-demo.sh");
  });
}

const bad = {
  "unknown diagram": { scenes: [{ headline: "제목", diagram: "nope", data: {} }] },
  "unknown theme": flow(["가", "나"], { theme: "nope" }),
  "unknown language": flow(["가", "나"], { lang: "xx" }),
  "unknown icon": flow([{ text: "가", icon: "nope" }, "나"]),
  "too few nodes": flow(["가"]),
  "too long text": flow(["아홉글자가넘는노드글", "나"]),
  "too long headline": { scenes: [{ headline: "가".repeat(29), diagram: "flow", data: { nodes: ["가", "나"] } }] },
  "video poster that is not a picture": video({ src: "clip.mp4", poster: "poster.txt" }),
  "a percent over 100": { scenes: [{ headline: "제목", diagram: "progress", data: { items: [{ label: "가", percent: 120 }] } }] },
};
for (const [name, deck] of Object.entries(bad)) {
  test(`rejects ${name}`, () => { const r = build(deck); assert.equal(r.ok, false, r.log); });
}

test("a missing poster is a warning", () => {
  const r = build(video({ src: "https://vimeo.com/1", poster: "missing.png" }));
  assert.ok(r.ok, r.log);
  assert.match(r.log, /missing\.png/);
});

test("English decks get English labels and room for longer words", () => {
  assert.equal(build(flow(["Check memory", "Answer"])).ok, false);
  const r = build(flow(["Check memory", "Answer"], { lang: "en" }));
  assert.ok(r.ok, r.log);
  assert.match(r.html(), /<html lang="en">/);
});

test("rare characters bring in the full font", () => {
  assert.ok(build(flow(["쀍", "나"])).html().length > build(flow(["가", "나"])).html().length + 1e6);
});

test("every language has the same labels", () => {
  const html = readFileSync(at("templates/html-deck/deck.template.html"), "utf8");
  const keys = (l) => [...html.match(new RegExp(`\\n    ${l}: \\{ (.*) \\},\\n`))[1].matchAll(/(\w+): "/g)].map((m) => m[1]);
  assert.ok(keys("ko").length > 30);
  assert.deepEqual(keys("en"), keys("ko"));
  for (const [, k] of html.matchAll(/data-(?:t|label)="(\w+)"/g)) assert.ok(keys("ko").includes(k), k);
});

test("sync-skills.sh uses the name in SKILL.md", () => {
  const name = readFileSync(at("SKILL.md"), "utf8").match(/^name: (.+)$/m)[1];
  assert.match(readFileSync(at("scripts/sync-skills.sh"), "utf8"), new RegExp(`^NAME="${name}"`, "m"));
});
