/* 剑网三物价助手 · PWA service worker
 * 构建时 fa3f6af83b-live 会被替换成“应用壳”版本（不含 data.js）。
 * 新版本安装后不自动 skipWaiting，等页面上的更新提示确认后再切换。
 */
const VERSION = 'fa3f6af83b-live';
const CACHE = 'jx3-shell-' + VERSION;
const DATA_CACHE = 'jx3-data';
// 预缓存用 no-cache，不用 reload：
//   reload 会绕过 HTTP 缓存，把首屏刚下载过的文件整包再下一次，等于首访流量翻倍；
//   no-cache 只发条件请求，Pages 支持 ETag/304，没变化就是 0 字节确认，
//   内容变了才真正下载，所以缓存里仍然是当前版本，正确性不变。
const PRECACHE_MODE = 'no-cache';
const SHELL = [
  './',
  './index.html',
  './assets/app.bundle.css',
  './assets/app.bundle.js',
  './assets/breakthrough.js',
  './assets/breakthrough-model.js',
  './assets/breakthrough-data.js',
  './manifest.webmanifest',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(Promise.all([
    caches.open(CACHE).then((cache) => {
      return cache.addAll(SHELL.map((url) => new Request(url, { cache: PRECACHE_MODE })));
    }),
    // 价格数据单独放一个缓存：应用壳更新时仍保留，数据更新不触发 SW 升级。
    caches.open(DATA_CACHE).then((cache) => {
      return Promise.all([
        cache.add(new Request('./assets/data.js', { cache: PRECACHE_MODE })),
        cache.add(new Request('./assets/audit-data.js', { cache: PRECACHE_MODE })).catch(() => {})
      ]);
    }).catch(() => {})
  ]));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.filter((key) => key.indexOf('jx3-shell-') === 0 && key !== CACHE).map((key) => caches.delete(key))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // 根 SW 不能接管 /dev/ 预览：否则会把生产 index.html 返回给 dev，
  // 导致 dev 的 PWA/更新提示异常。dev 目录由 /dev/sw.js 自己管理。
  const IS_DEV_SW = self.location.pathname.includes('/dev/sw.js');
  if (!IS_DEV_SW && /\/dev(?:\/|$)/.test(url.pathname)) return;

  // 版本/更新说明永远走网络，避免被缓存成旧内容。
  if (url.pathname.endsWith('/version.json') || url.pathname.endsWith('/updates.json') || url.pathname.endsWith('/CHANGELOG.md')) {
    event.respondWith(fetch(request, { cache: 'no-store' }));
    return;
  }

  // 价格数据网络优先：后台更新只改 data.js，不新增 SW、不弹更新提示。
  // 离线时回退到上一次缓存的数据。
  if (url.pathname.endsWith('/assets/data.js') || url.pathname.endsWith('/assets/audit-data.js')) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            const key = url.pathname.endsWith('/assets/audit-data.js') ? './assets/audit-data.js' : './assets/data.js';
            caches.open(DATA_CACHE).then((cache) => cache.put(key, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => {
          return caches.open(DATA_CACHE)
            .then((cache) => cache.match(url.pathname.endsWith('/assets/audit-data.js') ? './assets/audit-data.js' : './assets/data.js'))
            .then((hit) => hit || caches.match(request));
        })
    );
    return;
  }

  // 物价历史/预计算走势是持续增长的数据，网络优先；离线时回退到上次缓存。
  if (url.pathname.includes('/price-history/') || url.pathname.includes('/price-trends/')) {
    event.respondWith(
      fetch(request, { cache: 'no-cache' })
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(DATA_CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return response;
        })
        .catch(() => caches.match(request))
    );
    return;
  }

  // 下载包不塞进 shell 缓存。
  if (url.pathname.includes('/downloads/')) return;

  if (request.mode === 'navigate') {
    // 优先使用缓存中的 index.html，保证 HTML 与 assets 来自同一个版本；
    // 新版本由 waiting SW + 更新提示切换，避免新旧文件混用导致布局错乱。
    event.respondWith(
      caches.match('./index.html').then((hit) => {
        if (hit) return hit;
        return fetch(request).then((response) => {
          if (response.ok) {
            const copy = response.clone();
            caches.open(CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          }
          return response;
        });
      })
    );
    return;
  }

  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) return hit;
      return fetch(request).then((response) => {
        if (response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches.open(CACHE).then((cache) => cache.put(request, copy)).catch(() => {});
        }
        return response;
      });
    })
  );
});
