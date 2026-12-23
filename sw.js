/* 新春闖關：離線快取
 * 改了網站內容後，把 VERSION 加 1，平板重新打開就會換成新版（或在工作人員面板按「更新網站」）。
 */
const VERSION = "v1";
const CORE = [
"./",
"./index.html",
"./manifest.webmanifest",
"./shared/config.js",
"./shared/common.js",
"./fonts/lxgwwenkaitc-regular.css",
"./fonts/lxgwwenkaitc-bold.css",
"./icons/icon-192.png",
"./icons/icon-512.png",
"./icons/apple-touch-icon.png",
"./treasure/",
"./treasure/index.html",
"./treasure/lib/pannellum.js",
"./treasure/lib/pannellum.css",
"./treasure/images/pano.jpg",
"./lamp/",
"./lamp/index.html",
"./sound/",
"./sound/index.html",
"./sound/sounds/1.m4a",
"./sound/sounds/2.m4a",
"./sound/sounds/3.m4a",
"./sound/sounds/4.m4a",
"./sound/sounds/5.m4a",
"./sound/sounds/6.m4a",
"./sound/sounds/7.m4a",
"./sound/sounds/intro.m4a"
];
const FONTS = ["./fonts/files/lxgwwenkaitc-bold-subset-100.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-101.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-102.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-103.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-104.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-105.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-106.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-107.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-108.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-109.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-110.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-111.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-112.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-113.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-114.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-115.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-116.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-117.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-118.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-119.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-21.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-22.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-23.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-24.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-25.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-26.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-27.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-28.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-29.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-30.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-31.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-32.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-33.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-34.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-35.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-36.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-37.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-38.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-39.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-4.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-40.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-41.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-42.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-43.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-44.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-45.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-46.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-47.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-48.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-49.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-5.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-50.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-51.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-52.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-53.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-54.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-55.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-56.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-57.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-58.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-59.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-6.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-60.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-61.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-62.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-63.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-64.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-65.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-66.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-67.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-68.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-69.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-70.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-71.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-72.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-73.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-74.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-75.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-76.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-77.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-78.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-79.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-80.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-81.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-82.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-83.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-84.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-85.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-86.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-87.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-88.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-89.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-90.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-91.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-97.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-98.woff2", "./fonts/files/lxgwwenkaitc-bold-subset-99.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-100.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-101.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-102.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-103.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-104.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-105.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-106.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-107.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-108.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-109.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-110.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-111.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-112.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-113.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-114.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-115.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-116.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-117.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-118.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-119.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-21.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-22.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-23.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-24.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-25.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-26.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-27.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-28.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-29.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-30.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-31.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-32.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-33.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-34.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-35.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-36.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-37.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-38.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-39.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-4.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-40.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-41.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-42.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-43.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-44.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-45.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-46.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-47.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-48.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-49.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-5.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-50.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-51.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-52.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-53.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-54.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-55.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-56.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-57.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-58.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-59.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-6.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-60.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-61.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-62.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-63.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-64.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-65.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-66.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-67.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-68.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-69.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-70.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-71.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-72.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-73.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-74.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-75.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-76.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-77.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-78.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-79.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-80.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-81.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-82.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-83.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-84.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-85.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-86.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-87.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-88.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-89.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-90.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-91.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-97.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-98.woff2", "./fonts/files/lxgwwenkaitc-regular-subset-99.woff2"];

self.addEventListener("install", e => {
  e.waitUntil((async () => {
    const c = await caches.open("core-" + VERSION);
    await c.addAll(CORE);
    const f = await caches.open("fonts-v1");     // 字型不常改，獨立一份
    await Promise.allSettled(FONTS.map(async u => { if (!(await f.match(u))) await f.add(u); }));
    self.skipWaiting();
  })());
});
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k.startsWith("core-") && k !== "core-" + VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});

// 聲音檔：Safari 會分段要（Range），從快取切一段回去
async function rangeResponse(req, res){
  const range = req.headers.get("range"); if (!range || !res) return res;
  const buf = await res.arrayBuffer(), m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  const start = m[1] ? +m[1] : 0, end = m[2] ? Math.min(+m[2], buf.byteLength - 1) : buf.byteLength - 1;
  return new Response(buf.slice(start, end + 1), { status: 206, headers: {
    "Content-Type": res.headers.get("Content-Type") || "audio/mp4",
    "Content-Range": `bytes ${start}-${end}/${buf.byteLength}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes" } });
}

self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  // 網頁：先上網拿最新的，拿不到（或太慢）就用存著的
  if (req.mode === "navigate") {
    e.respondWith((async () => {
      try {
        const net = await Promise.race([fetch(req), new Promise((_, rej) => setTimeout(() => rej(), 3500))]);
        const c = await caches.open("core-" + VERSION); c.put(new URL(req.url).pathname, net.clone());
        return net;
      } catch(_) {
        return (await caches.match(req, { ignoreSearch: true })) || (await caches.match("./index.html")) || Response.error();
      }
    })());
    return;
  }
  // 其他檔案：有存就直接用，沒有再上網拿並存起來
  e.respondWith((async () => {
    const plain = new Request(req.url.split("#")[0]);
    let hit = await caches.match(plain, { ignoreSearch: true });
    if (!hit) {
      try {
        const net = await fetch(plain);
        if (net.ok) { const c = await caches.open(req.url.includes("/fonts/") ? "fonts-v1" : "core-" + VERSION); c.put(plain, net.clone()); }
        hit = net;
      } catch(_) { return Response.error(); }
    }
    return req.headers.get("range") ? rangeResponse(req, hit.clone()) : hit;
  })());
});
