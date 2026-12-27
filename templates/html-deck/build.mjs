#!/usr/bin/env node
// 장면 목록(scenes.json)을 HTML 파일 하나로 만든다. 설치할 패키지가 없다.
// 사용: node build.mjs [scenes.json] [deck.html]
//   경로는 명령을 실행한 폴더 기준이다. 생략하면 ./scenes.json -> ./deck.html
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fetchIcon, USER_BRANDS } from "./brand-icon.mjs";

const here = (file) => new URL(file, import.meta.url);
const input = resolve(process.argv[2] || "scenes.json");
const output = resolve(process.argv[3] || "deck.html");

const fail = (msg) => { console.error("오류: " + msg); process.exit(1); };

let raw;
try { raw = JSON.parse(readFileSync(input, "utf8")); }
catch (e) { fail(`${input} 을(를) 읽을 수 없습니다: ${e.message}`); }
const scenes = Array.isArray(raw) ? raw : raw.scenes;
if (!Array.isArray(scenes) || !scenes.length) fail("장면이 하나 이상 있어야 합니다.");

const template = readFileSync(here("./deck.template.html"), "utf8");
// 아이콘 이름은 템플릿의 ICONS 목록에서 읽는다. 아이콘을 추가하면 검사도 따라온다.
const iconStart = template.indexOf("const ICONS = {");
const ICONS = [...template.slice(iconStart, template.indexOf("};", iconStart)).matchAll(/^\s+([a-z]+):/gm)].map((m) => m[1]);
const asset = (path) => here("./assets/" + path);
// 서비스 목록에는 이름과 공식 주소만 있다. 로고는 덱에 필요한 것만 받아 scenes.json 옆 icons 폴더에 둔다.
const iconDir = resolve(dirname(input), "icons");
const readBrands = (file) => (existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {});
const BRANDS = { ...readBrands(asset("brands/brands.json")), ...readBrands(USER_BRANDS), ...readBrands(resolve(iconDir, "brands.json")) };
const EMOJI = readdirSync(asset("emoji/")).filter((f) => f.endsWith(".png")).map((f) => f.slice(0, -4));
const IMAGE = { png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", svg: "image/svg+xml" };
const extOf = (f) => String(f).split(".").pop().toLowerCase();
// 아이콘으로 쓸 수 있는 것: 기본 아이콘, 앱 이름, 그림 파일(scenes.json 기준 경로), 글자 배지(letter:퍼)
const isFile = (n) => /[./]/.test(n) && Boolean(IMAGE[extOf(n)]);
const knownIcon = (n) => typeof n === "string" && (ICONS.includes(n) || Object.hasOwn(BRANDS, n) || /^letter:.$/u.test(n) || (isFile(n) && existsSync(resolve(dirname(input), n))));
// 기본 아이콘 이름마다 짝이 되는 입체 그림. 덱에 "icons": "line"을 쓰면 선 아이콘으로 나온다.
const SOLID = { code: "desktop", doc: "page", image: "picture", chat: "speech", settings: "gear", search: "search", clock: "alarm", user: "person", team: "people", check: "check", close: "cross", plus: "plus", arrow: "arrow", question: "question", warning: "warning", bolt: "bolt", memory: "brain", link: "link", calendar: "calendar", mail: "envelope", folder: "folder", play: "play", video: "movie", mic: "mic", globe: "globe", loop: "loop", money: "money", chart: "chart", trend: "trend", lock: "lock", shield: "shield", star: "star", heart: "heart", phone: "phone", laptop: "laptop", cloud: "cloud", robot: "robot", idea: "bulb", target: "target", flag: "flag", book: "books", pen: "pencil", home: "house", pin: "pin", rocket: "rocket", news: "newspaper", download: "inbox", upload: "outbox", trash: "trash", cart: "cart", eye: "eye", school: "school", building: "office" };
const THEMES = ["paper", "mint", "peach", "sky", "night"];
// 예전 덱에 적힌 테마 이름은 가까운 것으로 바꿔 읽는다.
const OLD_THEMES = { grid: "paper", warm: "peach", dots: "mint", news: "paper", plain: "paper", blueprint: "night" };
const themeOf = (n) => OLD_THEMES[n] || n;
const VIDEO_FILE = /\.(mp4|webm|mov|m4v)(\?.*)?$/i;
const isUrl = (v) => /^https?:\/\/\S+$/.test(String(v ?? ""));
const YOUTUBE = /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|shorts\/|live\/))[\w-]{11}/;

// 화면 문구와 글자 수 기준의 언어. 기본은 한국어다.
const LANGS = ["ko", "en"];
const lang = (!Array.isArray(raw) && raw.lang) || "ko";
// 글자 수는 공백과 문장부호를 포함해 센다. 영어 덱에서는 폭이 좁은 로마자를 0.6자로 센다.
const len = (t) => (lang === "ko" ? [...String(t ?? "")].length : Math.ceil([...String(t ?? "")].reduce((n, c) => n + (c.codePointAt(0) < 0x1100 ? 0.6 : 1), 0) - 1e-9));
const arr = (v) => (Array.isArray(v) ? v : []);
const list = (v, min, max) => Array.isArray(v) && v.length >= min && v.length <= max;
// 항목은 글자만 쓰거나 { text, icon } 으로 쓴다.
const textOf = (v) => (v && typeof v === "object" ? v.text : v);
const iconOf = (v) => (v && typeof v === "object" && v.icon !== false ? v.icon : undefined);
const first = (...checks) => checks.find(Boolean) || null;
// 길이 제한을 넘는 첫 항목을 찾아 설명을 돌려준다.
const tooLong = (what, values, max) => {
  const bad = arr(values).find((v) => len(v) > max);
  return bad === undefined ? null : `${what} "${bad}"이(가) ${len(bad)}자입니다. ${max}자 이하로 줄이세요`;
};
const badIcon = (what, names) => {
  const bad = arr(names).find((n) => n !== undefined && !knownIcon(n));
  if (bad === undefined) return null;
  if (typeof bad === "string" && isFile(bad)) return `${what}의 그림 파일 "${bad}"이(가) scenes.json 기준 경로에 없습니다`;
  return `${what}의 아이콘 "${bad}"은(는) 없습니다.\n    기본: ${ICONS.join(", ")}\n    앱: ${Object.keys(BRANDS).join(", ")}\n    없는 앱은 app-icon.mjs로 넣거나 "letter:첫글자"를 쓰세요`;
};
const badUrl = (what, v) => {
  const bad = arr(v).find((n) => n && typeof n === "object" && n.url !== undefined && !/^https?:\/\/\S+$/.test(n.url));
  return bad ? `${what}의 url "${bad.url}"은(는) http:// 또는 https:// 로 시작해야 함` : null;
};
// 글자 또는 { text, icon, url } 항목 목록을 검사한다.
const entries = (what, v, max) => first(
  arr(v).some((n) => !textOf(n)) && `빈 ${what} 항목이 있음`,
  tooLong(what, arr(v).map(textOf), max),
  badIcon(what, arr(v).map(iconOf)),
  badUrl(what, v),
);
const BADGES = ["+", "✓", "×", "?"];
const side = (name, c) => first(
  !c?.title && `${name}.title 필요`,
  tooLong(`${name}.title`, [c?.title], 12),
  c?.lines && !list(c.lines, 0, 4) && `${name}.lines는 4줄 이하의 배열`,
  entries(`${name}.lines`, c?.lines, 14),
  c?.badge && !BADGES.includes(c.badge) && `${name}.badge는 ${BADGES.join(" ")} 중 하나`,
  badIcon(name, [c?.icon]),
);

// 도식마다 data에 무엇이 있어야 하는지 검사한다. 문제가 있으면 설명을 돌려준다.
const rules = {
  title: (d) => first(tooLong("sub", [d.sub], 40), badIcon("title", [d.icon]), d.icons && !list(d.icons, 1, 6) && "icons는 1~6개", badIcon("title", d.icons)),
  compare: (d) => first(
    !list(d.columns, 2, 4) && "columns는 2~4개",
    !list(d.rows, 1, 4) && "rows는 1~4개",
    d.cells && (!Array.isArray(d.cells) || d.cells.length !== arr(d.rows).length || d.cells.some((r) => !Array.isArray(r) || r.length !== arr(d.columns).length))
      && "cells는 rows x columns 크기의 표여야 함",
    entries("columns", d.columns, 12), tooLong("rows", arr(d.rows), 8),
    tooLong("cells", arr(d.cells).flat(), 6), tooLong("badge", [d.badge], 1),
  ),
  flow: (d) => first(!list(d.nodes, 2, 5) && "nodes는 2~5개", entries("nodes", d.nodes, 8), tooLong("caption", [d.caption], 24)),
  card: (d) => first(
    !d.title && "title 필요",
    tooLong("title", [d.title], 32),
    !(Array.isArray(d.lines) ? list(d.lines, 1, 6) : Number.isInteger(d.lines) && d.lines >= 1 && d.lines <= 6)
      && "lines는 1~6줄(글자 배열 또는 1~6의 숫자)",
    Array.isArray(d.lines) && entries("lines", d.lines, 30),
    d.pill && !textOf(d.pill) && "pill에 글자(text) 필요",
    tooLong("pill", [textOf(d.pill)], 10), badUrl("pill", [d.pill]),
  ),
  checklist: (d) => first(
    !list(d.items, 1, 4) && "items는 1~4개",
    arr(d.items).some((i) => !textOf(i)) && "items마다 글자(text) 필요",
    entries("items", d.items, 18),
    tooLong("title", [d.title], 10),
  ),
  progress: (d) => first(
    !list(d.items, 1, 4) && "items는 1~4개",
    arr(d.items).some((i) => !i?.label) && "items마다 label 필요",
    arr(d.items).some((i) => !(typeof i.percent === "number" && i.percent >= 0 && i.percent <= 100)) && "percent는 0~100의 숫자",
    tooLong("label", arr(d.items).map((i) => i.label), 16),
    tooLong("loop", [d.loop], 8),
  ),
  pair: (d) => first(side("left", d.left), side("right", d.right)),
  icons: (d) => first(
    !list(d.items, 2, 6) && "items는 2~6개",
    arr(d.items).some((i) => !i?.icon) && "items마다 icon 필요",
    badIcon("items", arr(d.items).map((i) => i.icon)),
    arr(d.items).some((i) => !i.label) && "items마다 label 필요",
    tooLong("label", arr(d.items).map((i) => i.label), 8),
    badUrl("items", d.items),
  ),
  cycle: (d) => first(!list(d.nodes, 3, 4) && "nodes는 3~4개", entries("nodes", d.nodes, 8), tooLong("center", [d.center], 8)),
  video: (d) => first(
    !d.src && "src 필요(영상 주소 또는 영상 파일)",
    /youtu\.?be/.test(d.src) && !YOUTUBE.test(d.src) && "유튜브 주소에 영상 ID가 없음(재생목록이나 채널 주소는 쓸 수 없음)",
    d.src && !isUrl(d.src) && !VIDEO_FILE.test(d.src) && "src는 영상 주소(https://...)이거나 .mp4 .webm .mov .m4v 파일이어야 함",
    d.start !== undefined && !(typeof d.start === "number" || /^\d+(:\d{1,2}){0,2}$/.test(String(d.start))) && 'start는 초(90) 또는 "1:30" 형식',
    tooLong("caption", [d.caption], 30),
    d.poster !== undefined && !isUrl(d.poster) && !(typeof d.poster === "string" && IMAGE[extOf(d.poster)]) && `poster는 그림 주소(https://...)이거나 ${Object.keys(IMAGE).join(", ")} 파일이어야 함`,
  ),
};
const FIELDS = ["headline", "diagram", "data", "note", "seconds", "theme", "source", "emoji", "time", "optional"];

// 출처: 글자, { label, url }, 또는 그 배열(최대 3개).
const checkSource = (src) => {
  const all = [].concat(src);
  if (!all.length || all.length > 3) return "source는 1~3개";
  for (const s of all) {
    const label = typeof s === "string" ? s : s?.label;
    if (!label) return "source마다 label 필요";
    if (len(label) > 40) return `source "${label}"이(가) ${len(label)}자입니다. 40자 이하로 줄이세요`;
    if (typeof s === "object" && s.url !== undefined && !/^https?:\/\/\S+$/.test(s.url)) return `source url "${s.url}"은(는) http:// 또는 https:// 로 시작해야 함`;
  }
  return null;
};

const deckTheme = themeOf((!Array.isArray(raw) && raw.theme) || "paper");
scenes.forEach((s) => { if (s?.theme) s.theme = themeOf(s.theme); });
// data 안에서 화면에 글자로 나오는 항목을 모두 꺼낸다.
const ITEM_KEYS = ["columns", "nodes", "lines", "items", "pill"];
const itemsOf = (d) => !d || typeof d !== "object" ? [] : [...ITEM_KEYS.flatMap((k) => (Array.isArray(d[k]) ? d[k] : k === "pill" && d[k] ? [d[k]] : [])), ...["left", "right"].flatMap((k) => arr(d[k]?.lines))]
  .map((v) => (v && typeof v === "object" ? { ...v, text: String(v.text ?? v.label ?? "") } : { text: String(v ?? "") }));
const FAKE_LINK = /(영상|링크|원문|데모)\s*(보기|열기|재생)|눌러|클릭|(watch|play|open)\s+(the\s+)?(video|demo|link)|click here/i;
// 글자에 서비스 이름이 있으면 그 앱 아이콘 이름을 돌려준다. 긴 이름을 먼저 본다("Claude Duet"이 "Claude"보다 먼저).
const ALIASES = Object.entries(BRANDS).flatMap(([name, b]) => arr(b.aka).map((aka) => [aka, name])).sort((a, b) => b[0].length - a[0].length);
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const brandOf = (text) => ALIASES.find(([aka]) => (/^[\x20-\x7e]+$/.test(aka) ? new RegExp(`(^|[^A-Za-z0-9])${escapeRe(aka)}(?![A-Za-z0-9])`) : new RegExp(`(^|[^가-힣])${escapeRe(aka)}`)).test(text))?.[1];
// 아이콘을 안 쓴 항목에 앱 아이콘을 자동으로 붙인다. 절반 넘게 붙을 때만 붙여 들쭉날쭉해지지 않게 한다. "icon": false면 붙이지 않는다.
const autoIcons = (d, where) => {
  const fill = (items) => {
    const free = items.map((v) => (v && typeof v === "object" ? v.icon === undefined : typeof v === "string"));
    const found = items.map((v, i) => (free[i] ? brandOf(String(textOf(v) ?? "")) : undefined));
    const have = items.filter((v, i) => found[i] || iconOf(v)).length;
    if (!found.some(Boolean) || have * 2 <= items.length) return items;
    const bare = items.filter((v, i) => free[i] && !found[i]).map(textOf);
    if (bare.length) warnings.push(`${where}: ${bare.map((b) => `"${b}"`).join(", ")}에만 아이콘이 없습니다. app-icon.mjs로 찾아 넣거나 "letter:첫글자"를 쓰세요.`);
    return items.map((v, i) => (found[i] ? { ...(typeof v === "object" ? v : { text: v }), icon: found[i] } : v));
  };
  const out = { ...d };
  ["columns", "nodes", "lines", "items"].forEach((k) => { if (Array.isArray(d[k])) out[k] = fill(d[k]); });
  // 카드는 창 제목에 서비스 이름이 있으면 제목 앞에 붙인다.
  if (Array.isArray(d.lines) && d.title && brandOf(d.title)) out.titleIcon = brandOf(d.title);
  if (d.left?.title && d.right?.title && d.left.icon === undefined && d.right.icon === undefined) {
    const [l, r] = [brandOf(d.left.title), brandOf(d.right.title)];
    if (l && r) { out.left = { ...d.left, icon: l }; out.right = { ...d.right, icon: r }; }
  }
  return out;
};
const iconStyle = (!Array.isArray(raw) && raw.icons) || "3d";
const problems = [];
if (!["3d", "line"].includes(iconStyle)) problems.push('icons는 "3d" 또는 "line"이어야 합니다.');
const warnings = [];
if (!LANGS.includes(lang)) problems.push(`lang "${lang}"은(는) 없습니다. 가능한 값: ${LANGS.join(", ")}`);
if (!THEMES.includes(deckTheme)) problems.push(`theme "${deckTheme}"은(는) 없습니다. 가능한 값: ${THEMES.join(", ")}`);
scenes.forEach((s, i) => {
  const where = `장면 ${i + 1}`;
  if (!s || typeof s !== "object") return problems.push(`${where}: 장면은 { } 객체여야 합니다.`);
  if (!s.headline) problems.push(`${where}: headline이 없습니다.`);
  else if (len(s.headline) > 28) problems.push(`${where}: headline이 ${len(s.headline)}자입니다(공백 포함). 28자 이하로 줄이세요(권장 18자 안팎).`);
  const extra = Object.keys(s).filter((k) => !FIELDS.includes(k));
  if (extra.length) problems.push(`${where}: 알 수 없는 필드 ${extra.join(", ")}. 도식 내용은 data 안에 넣으세요.`);
  if (s.theme !== undefined && !THEMES.includes(s.theme)) problems.push(`${where}: theme "${s.theme}"은(는) 없습니다. 가능한 값: ${THEMES.join(", ")}`);
  if (s.source !== undefined) { const why = checkSource(s.source); if (why) problems.push(`${where}: ${why}`); }
  if (s.emoji !== undefined && !EMOJI.includes(s.emoji)) problems.push(`${where}: emoji "${s.emoji}"은(는) 없습니다. 가능한 값: ${EMOJI.join(", ")}`);
  if (s.note !== undefined && ![].concat(s.note).every((l) => typeof l === "string")) problems.push(`${where}: note는 글자 또는 글자 배열이어야 합니다.`);
  if (s.time !== undefined && (typeof s.time !== "string" || len(s.time) > 12)) problems.push(`${where}: time은 "20~45분"처럼 12자 이하의 글자여야 합니다.`);
  if (s.optional !== undefined && typeof s.optional !== "boolean") problems.push(`${where}: optional은 true 또는 false여야 합니다.`);
  if (!rules[s.diagram]) return problems.push(`${where}: diagram "${s.diagram}"은(는) 없습니다. 가능한 값: ${Object.keys(rules).join(", ")}`);
  const why = rules[s.diagram](s.data || {});
  if (why) problems.push(`${where} (${s.diagram}): ${why}`);
  // 누를 수 있어 보이는데 안 눌리는 글자, 메모에만 있는 주소를 알려준다.
  const items = itemsOf(s.data);
  items.filter((v) => !v.url && FAKE_LINK.test(v.text)).forEach((v) =>
    warnings.push(`${where}: "${v.text}"은(는) 누를 수 있어 보이지만 url이 없습니다. { "text": "${v.text}", "url": "..." }로 쓰세요.`));
  if (s.diagram !== "video" && /https?:\/\//.test([].concat(s.note || []).join(" ")) && !items.some((v) => v.url) && !s.source)
    warnings.push(`${where}: 주소가 메모에만 있어 화면에서 누를 수 없습니다. 항목에 url로 넣으세요.`);
  // 영상 파일은 덱에 넣지 않고 deck.html 옆에 둔다. 없으면 알려준다.
  const src = s.diagram === "video" && s.data?.src;
  const poster = s.diagram === "video" && s.data?.poster;
  if (poster && !isUrl(poster) && !existsSync(resolve(dirname(output), poster)))
    warnings.push(`${where}: 표지 그림 ${poster} 이(가) deck.html 기준 경로에 없습니다. 발표 전에 그 자리에 두세요.`);
  if (src && !/^https?:/.test(src) && !existsSync(resolve(dirname(output), src)))
    warnings.push(`${where}: 영상 파일 ${src} 이(가) deck.html 기준 경로에 없습니다. 발표 전에 그 자리에 두세요.`);
});
const emojiCount = scenes.filter((s) => s?.emoji).length;
if (emojiCount > Math.max(3, Math.ceil(scenes.length / 3))) warnings.push(`이모지가 ${emojiCount}장에 있습니다. 덱마다 서너 곳만 쓰는 편이 정돈돼 보입니다.`);
if (problems.length) fail("장면 목록에 문제가 있습니다.\n- " + problems.join("\n- "));

const weights = { Medium: 500, Bold: 700, ExtraBold: 800 };
// 평소에는 자주 쓰는 글자만 담은 가벼운 글꼴을 넣고, 거기에 없는 드문 한글이 있으면 전체 글꼴을 넣는다.
const common = new Set(readFileSync(here("./fonts/subset-chars.txt"), "utf8"));
const rare = [...new Set(JSON.stringify(raw).match(/[\u00a1-\u33ff\uac00-\ud7a3]/g) || [])].filter((c) => !common.has(c));
const fontCss = Object.entries(weights).map(([name, weight]) => {
  const b64 = readFileSync(here(`./fonts/Pretendard-${name}${rare.length ? "" : ".subset"}.woff2`)).toString("base64");
  return `@font-face{font-family:"Pretendard";font-weight:${weight};font-display:block;src:url(data:font/woff2;base64,${b64}) format("woff2");}`;
}).join("\n");

const escapeHtml = (t) => t.replace(/&/g, "&amp;").replace(/</g, "&lt;");
// 장면마다 테마를 정해 넣는다(장면에 없으면 덱 테마).
const resolved = scenes.map((s, i) => ({ ...s, theme: s.theme || (s.diagram === "title" ? "night" : deckTheme), data: ["checklist", "card", "compare", "flow", "cycle", "pair"].includes(s.diagram) ? autoIcons(s.data || {}, `장면 ${i + 1}`) : s.data }));
// 쓰인 앱 아이콘과 이모지만 덱에 넣는다. 가져온 아이콘은 처음 나온 장면에 출처 링크를 단다.
const dataUri = (path, ext) => `data:${IMAGE[ext]};base64,${readFileSync(path).toString("base64")}`;
const used = { lang, icons: {}, emoji: {}, world: scenes.some((s) => s.diagram === "title") ? dataUri(asset("world.webp"), "webp") : "" };
const iconNames = (v) => {
  if (Array.isArray(v)) return v.flatMap(iconNames);
  if (!v || typeof v !== "object") return [];
  return [v.icon, v.titleIcon, ...arr(v.icons)].filter((n) => typeof n === "string").concat(Object.values(v).flatMap(iconNames));
};
// 이 덱에 쓰인 로고를 받는다. 이미 icons 폴더에 있으면 그것을 쓴다. 못 받으면 첫 글자 배지로 대신한다.
const logos = {};
await Promise.all([...new Set(resolved.flatMap((s) => iconNames(s.data)))].filter((n) => Object.hasOwn(BRANDS, n) && !ICONS.includes(n)).map(async (n) => {
  const saved = Object.keys(IMAGE).map((ext) => resolve(iconDir, `${n}.${ext}`)).find((f) => existsSync(f));
  if (saved) return void (logos[n] = dataUri(saved, extOf(saved)));
  try {
    const { ext, bytes } = await fetchIcon(BRANDS[n].url);
    mkdirSync(iconDir, { recursive: true });
    writeFileSync(resolve(iconDir, `${n}.${ext}`), bytes);
    logos[n] = `data:${IMAGE[ext]};base64,${bytes.toString("base64")}`;
  } catch {
    const first = [...BRANDS[n].label][0].toUpperCase().replace(/[<&]/g, "");
    used.icons[n] = "data:image/svg+xml;base64," + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" fill="#0F0F10"/><text x="50" y="70" font-family="sans-serif" font-size="56" font-weight="800" text-anchor="middle" fill="#FDFDFD">${first}</text></svg>`).toString("base64");
    warnings.push(`${BRANDS[n].label} 아이콘을 받지 못해 글자 "${first}"로 대신했습니다. 인터넷이 되는 곳에서 다시 빌드하거나 공식 로고를 icons/${n}.png 로 두세요.`);
  }
}));
resolved.forEach((s) => {
  const credit = [];
  iconNames(s.data).forEach((n) => {
    if (used.icons[n] || n.startsWith("letter:")) return;
    if (ICONS.includes(n)) {
      if (iconStyle === "3d" && SOLID[n]) used.icons[n] = dataUri(asset(`emoji/${SOLID[n]}.png`), "png");
      return;
    }
    const b = Object.hasOwn(BRANDS, n) && BRANDS[n];
    used.icons[n] = b ? logos[n] : dataUri(resolve(dirname(input), n), extOf(n));
    if (b) credit.push({ label: b.label, url: b.url });
  });
  if (credit.length) s.credit = credit;
  if (!s.source && iconNames(s.data).some((n) => isFile(n) && extOf(n) !== "svg")) warnings.push(`"${s.headline}": 가져온 그림이 있는데 source가 없습니다.`);
  if (s.emoji) used.emoji[s.emoji] = dataUri(asset(`emoji/${s.emoji}.png`), "png");
});
// 유튜브 썸네일을 덱에 넣어 둔다. 못 받으면(인터넷 없음) 덱을 열 때 불러온다.
await Promise.all(resolved.filter((s) => s.diagram === "video" && !s.data.poster).map(async (s) => {
  const id = s.data.src.match(YOUTUBE)?.[0].slice(-11);
  if (!id) return;
  for (const name of ["maxresdefault", "hqdefault"]) {
    try {
      const res = await fetch(`https://i.ytimg.com/vi/${id}/${name}.jpg`, { signal: AbortSignal.timeout(6000) });
      if (!res.ok) continue;
      s.data = { ...s.data, thumb: `data:image/jpeg;base64,${Buffer.from(await res.arrayBuffer()).toString("base64")}` };
      return;
    } catch { /* 다음 크기를 시도한다 */ }
  }
  warnings.push(`"${s.headline}": 유튜브 썸네일을 받지 못했습니다. 주소가 맞는지, 인터넷이 되는지 확인하세요.`);
}));
// 라이선스가 요구하는 고지문을 덱에 함께 넣는다.
const licenses = ["phosphor-icons", "pretendard", ...(emojiCount || ICONS.some((n) => used.icons[n]) ? ["fluentui-emoji"] : [])]
  .map((n) => `<!-- ${n}\n${readFileSync(asset(`licenses/${n}-LICENSE.txt`), "utf8").trim()}\n-->`).join("\n");
const title = (!Array.isArray(raw) && raw.title) || scenes[0].headline;

// 데이터 안에 </script> 가 있어도 HTML이 깨지지 않게 한다.
const scenesJson = JSON.stringify(resolved).replace(/</g, "\\u003c");

const html = template
  .replace('<html lang="ko">', `<html lang="${lang}">`)
  .replace("__TITLE__", () => escapeHtml(title))
  .replace("/*__FONTS__*/", () => fontCss)
  .replace("/*__SCENES__*/[]", () => scenesJson)
  .replace('/*__ASSETS__*/{"icons":{},"emoji":{},"world":"","lang":"ko"}', () => JSON.stringify(used))
  .replace("<!--__LICENSES__-->", () => licenses);

writeFileSync(output, html);
warnings.forEach((w) => console.warn("주의: " + w));
console.log(`완료: ${output} (슬라이드 ${scenes.length}장, ${(Buffer.byteLength(html) / 1024 / 1024).toFixed(1)}MB)`);
