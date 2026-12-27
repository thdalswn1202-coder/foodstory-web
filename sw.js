/* 푸드스토리 단독 웹판(PWA) 서비스 워커 — 오프라인에서도 게임이 열리게 캐시한다.
 * 버전을 올리면 이전 캐시를 지우고 새 파일을 다시 받는다. 모든 경로는 상대 경로(./)라
 * https://user.github.io/foodstory-web/ 같은 하위 경로 배포에서도 그대로 동작한다. */
const SW_VERSION = 'foodstory-web-v1.1.0';
const CACHE_NAME = SW_VERSION;
const PRECACHE = ["./", "./index.html", "./game-store.js", "./manifest.json", "./icons/icon-192.png", "./icons/icon-512.png", "./icons/apple-touch-icon.png", "./assets/img/hero.webp", "./assets/img/bg/abyss.webp", "./assets/img/bg/cave.webp", "./assets/img/bg/cheese.webp", "./assets/img/bg/farm.webp", "./assets/img/bg/fruit.webp", "./assets/img/bg/home.webp", "./assets/img/bg/potato.webp", "./assets/img/bg/room.webp", "./assets/img/bg/sea.webp", "./assets/img/bg/sky.webp", "./assets/img/bg/snow.webp", "./assets/img/bg/veggie.webp", "./assets/img/bg/village.webp", "./assets/img/bg/volcano.webp", "./assets/img/pets/axolotl.webp", "./assets/img/pets/baby_bear.webp", "./assets/img/pets/baby_bird.webp", "./assets/img/pets/baby_trex.webp", "./assets/img/pets/cat.webp", "./assets/img/pets/dolphin.webp", "./assets/img/pets/frog.webp", "./assets/img/pets/hamster.webp", "./assets/img/pets/lizard.webp", "./assets/img/pets/rabbit.webp", "./assets/img/pets/slime.webp", "./assets/img/pets/slime_cat.webp", "./assets/img/pets/slime_dragon.webp", "./assets/img/pets/slime_frog.webp", "./assets/img/pets/slime_rabbit.webp", "./assets/img/pets/turtle.webp", "./assets/img/pets_evo/axolotl.webp", "./assets/img/pets_evo/baby_bear.webp", "./assets/img/pets_evo/baby_bird.webp", "./assets/img/pets_evo/baby_trex.webp", "./assets/img/pets_evo/cat.webp", "./assets/img/pets_evo/dolphin.webp", "./assets/img/pets_evo/frog.webp", "./assets/img/pets_evo/hamster.webp", "./assets/img/pets_evo/lizard.webp", "./assets/img/pets_evo/rabbit.webp", "./assets/img/pets_evo/slime.webp", "./assets/img/pets_evo/slime_cat.webp", "./assets/img/pets_evo/slime_dragon.webp", "./assets/img/pets_evo/slime_frog.webp", "./assets/img/pets_evo/slime_rabbit.webp", "./assets/img/pets_evo/turtle.webp", "./assets/img/villains/abyss.webp", "./assets/img/villains/cave.webp", "./assets/img/villains/cheese.webp", "./assets/img/villains/farm.webp", "./assets/img/villains/fruit.webp", "./assets/img/villains/home.webp", "./assets/img/villains/potato.webp", "./assets/img/villains/sea.webp", "./assets/img/villains/sky.webp", "./assets/img/villains/snow.webp", "./assets/img/villains/veggie.webp", "./assets/img/villains/village.webp", "./assets/img/villains/volcano.webp", "./assets/img/tex/starry_wall.webp", "./assets/img/tex/wood_floor.webp", "./assets/img/ui/egg_normal.webp", "./assets/img/ui/egg_rainbow.webp", "./assets/img/ui/item_chest.webp", "./assets/img/ui/item_clue.webp", "./assets/img/sheet_crop_apple.webp", "./assets/img/sheet_crop_carrot.webp", "./assets/img/sheet_crop_potato.webp", "./assets/img/sheet_crop_rice.webp", "./assets/img/sheet_crop_strawberry.webp", "./assets/img/sheet_dishes.webp", "./assets/img/sheet_furn.webp", "./assets/img/sheet_items_a.webp", "./assets/img/sheet_items_b.webp"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => Promise.all(PRECACHE.map((url) =>
        cache.add(new Request(url, { cache: 'reload' })).catch(() => null)
      )))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys
        .filter((k) => k.indexOf('foodstory-web-') === 0 && k !== CACHE_NAME)
        .map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // 외부 요청은 건드리지 않는다(게임은 외부 요청 0건)

  // 페이지 열기(내비게이션)는 항상 네트워크를 먼저 보고, 오프라인이면 캐시의 index.html
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  // 그림·스크립트·매니페스트: 캐시 먼저, 없으면 네트워크(받은 것은 캐시에 저장)
  event.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res && res.status === 200 && res.type === 'basic') {
          const copy = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
        }
        return res;
      }).catch(() => hit);
    })
  );
});
