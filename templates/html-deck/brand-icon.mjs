// 서비스 아이콘을 공식 출처에서 받는다. build.mjs와 app-icon.mjs가 함께 쓴다.
//   앱스토어 주소면 앱 아이콘을, 그 밖의 주소면 홈페이지에 등록된 아이콘을 받는다.
import { homedir } from "node:os";
import { join } from "node:path";
export const TYPES = { "image/png": "png", "image/jpeg": "jpg", "image/webp": "webp", "image/svg+xml": "svg" };
export const get = async (url) => {
  const r = await fetch(url, { headers: { "user-agent": "Mozilla/5.0" }, signal: AbortSignal.timeout(12000) });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return r;
};
const image = async (url) => {
  const r = await get(url), ext = TYPES[(r.headers.get("content-type") || "").split(";")[0]];
  if (!ext) throw new Error(`그림이 아닙니다: ${url}`);
  return { ext, bytes: Buffer.from(await r.arrayBuffer()) };
};
// 모든 덱에서 함께 쓰는 개인 목록. 스킬 폴더 밖이라 스킬을 업데이트해도 부딪히지 않는다.
export const USER_BRANDS = join(homedir(), ".config", "study-ppt", "brands.json");
// 한국 앱스토어에 없는 앱은 미국 앱스토어에서 찾는다.
export const lookup = async (id, countries = ["kr", "us"]) => {
  for (const country of countries) {
    const app = (await (await get(`https://itunes.apple.com/lookup?id=${encodeURIComponent(id)}&country=${country}`)).json()).results[0];
    if (app) return { ...app, country };
  }
};

export const fetchIcon = async (address) => {
  const id = (address.match(/^https:\/\/apps\.apple\.com\/.*\/id(\d+)/) || [])[1];
  if (id) {
    const app = await lookup(id);
    if (!app) throw new Error("앱을 찾지 못했습니다");
    return image(app.artworkUrl512.replace(/512x512bb\.\w+$/, "256x256bb.jpg"));
  }
  const page = await get(address), html = await page.text();
  const links = [...html.matchAll(/<link\b[^>]*>/gi)].map(([tag]) => {
    const attr = (k) => (tag.match(new RegExp(k + "\\s*=\\s*[\"']([^\"']+)", "i")) || [])[1] || "";
    return { rel: attr("rel").toLowerCase(), href: attr("href").replace(/&amp;/g, "&"), size: parseInt(attr("sizes")) || 0 };
  }).filter((l) => l.href);
  const bySize = (a, b) => b.size - a.size;
  // 여백이 들어 있는 큰 아이콘(apple-touch-icon)을 먼저, 없으면 가장 큰 파비콘을 쓴다.
  const found = [...links.filter((l) => l.rel.includes("apple-touch-icon")).sort(bySize), { href: "/apple-touch-icon.png" }, ...links.filter((l) => /(^|\s)icon(\s|$)/.test(l.rel)).sort(bySize)];
  for (const { href } of found) {
    try { return await image(new URL(href, page.url).href); } catch { /* 다음 후보 */ }
  }
  throw new Error("홈페이지에서 쓸 수 있는 아이콘을 찾지 못했습니다");
};
