#!/usr/bin/env node
// 새 서비스의 공식 아이콘 주소를 등록한다. 인터넷이 필요하다. 덱 폴더에서 실행한다.
// 그림은 저장하지 않는다. 덱을 만들 때 build.mjs가 필요한 것만 받아 덱 옆 icons 폴더에 둔다.
//   찾기:  node app-icon.mjs "퍼플렉시티"            (--country us: 다른 나라 앱스토어에서 찾기)
//   등록:  node app-icon.mjs --id 1668000334 --name perplexity --label "Perplexity" --aka "퍼플렉시티"
//   앱이 없는 회사: node app-icon.mjs --site https://cursor.com --name cursor --label "Cursor"  (공식 홈페이지에 등록된 아이콘)
// 등록한 것은 이 덱(icons/brands.json)에서만 쓴다. --global을 붙이면 내 모든 덱에서 쓴다(~/.config/study-ppt/brands.json).
// --aka: 덱에서 이 이름이 나오면 아이콘을 자동으로 붙인다(쉼표로 여러 개). label은 자동으로 포함된다.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fetchIcon, get, lookup, USER_BRANDS } from "./brand-icon.mjs";
const args = process.argv.slice(2);
const opt = (k) => { const i = args.indexOf("--" + k); return i < 0 ? undefined : args[i + 1]; };
const stop = (msg) => { console.error(msg); process.exit(1); };
const save = (name, entry) => {
  const file = args.includes("--global") ? USER_BRANDS : resolve("icons/brands.json");
  mkdirSync(dirname(file), { recursive: true });
  const all = existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
  all[name] = { ...entry, aka: [...new Set([entry.label, ...(opt("aka") || "").split(",").map((s) => s.trim())])].filter(Boolean) };
  writeFileSync(file, JSON.stringify(all, null, 2) + "\n");
  return file;
};
const country = opt("country");
if (country !== undefined && !/^[a-z]{2}$/.test(country)) stop("--country 는 kr, us 같은 두 글자 나라 코드로 쓴다.");

if (!opt("id") && !opt("site")) {
  if (!args[0] || args[0].startsWith("--")) stop('사용: node app-icon.mjs "앱 이름"  또는  --id 번호 --name 영문이름 --label 표시이름');
  let results = [];
  for (const c of country ? [country] : ["kr", "us"]) {
    results = (await (await get("https://itunes.apple.com/search?" + new URLSearchParams({ term: args[0], country: c, entity: "software", limit: "8" }))).json()).results;
    if (results.length) break;
  }
  if (!results.length) stop("앱을 찾지 못했습니다. 공식 홈페이지가 있으면 --site 로 등록한다.");
  results.forEach((a) => console.log(`${a.trackId}\t${a.trackName}\t(${a.sellerName})`));
  console.log("\n이름이 비슷한 다른 앱이 많다. 괄호 안의 개발사가 맞는지 확인하고 --id 로 등록한다.");
} else {
  const name = opt("name");
  if (!/^[a-z][a-z0-9]*$/.test(name || "")) stop("--name 은 영문 소문자와 숫자로 쓴다.");
  try {
    const app = opt("id") && await lookup(opt("id"), country ? [country] : undefined);
    if (opt("id") && !app) stop("앱을 찾지 못했습니다.");
    const url = app ? `https://apps.apple.com/${app.country}/app/id${app.trackId}` : opt("site");
    await fetchIcon(url); // 실제로 받아지는지 확인한 뒤에 등록한다.
    const host = app ? "" : new URL(url).hostname;
    const file = save(name, { label: opt("label") || app?.trackName || name, app: app?.trackName || host, seller: app?.sellerName || host, url });
    console.log(`등록: ${name} = ${app ? `${app.trackName} (${app.sellerName})` : host}\n저장: ${file}`);
  } catch (e) {
    stop(`아이콘을 받지 못했습니다: ${e.message}\n공식 자료실에서 받은 로고를 덱 폴더의 icons/${name}.png 로 두고 "./icons/${name}.png"로 쓰거나 "letter:첫글자"를 쓴다.`);
  }
}
