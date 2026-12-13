/* مغامرات بوظا — عامل الخدمة (Service Worker)
   يخزّن ملفات اللعبة على الجهاز لتعمل بدون إنترنت، ويحدّثها في الخلفية.
   عند تعديل اللعبة ونشرها: غيّر رقم النسخة VERSION ليصل التحديث للاعبين. */
const VERSION = 'boza-v49';
const CORE = [
  './',
  'index.html',
  'assets/sfx-data.js',
  'assets/grenade.png',
  'assets/chest.webp',
  'assets/chest_grass.png',
  'assets/switch.png',
  'assets/gate_post.png',
  'assets/gate_plate.png',
  'assets/mon_lava.webp',
  'assets/mon_skel.webp',
  'assets/mon_tree.webp',
  'assets/mon_cyc.webp',
  'assets/casings.png',
  'assets/heart.webp',
  'assets/laundry.webp',
  'manifest.webmanifest',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/icon-maskable-512.png',
  'icons/apple-touch-icon.png',
  'icons/favicon-64.png',
  'assets/monsters/bat.png',
  'assets/monsters/demon.png',
  'assets/monsters/hound.png',
  'assets/monsters/wraith.png',
  'assets/monsters/jars.png',
  'assets/monsters/wheels.png',
  'assets/lantern_on.png',
  'assets/lantern_off.png',
  'assets/nenna.png',
  'assets/monsters/beetle.png',
  'assets/monsters/scorp.png',
  'assets/bg/00.webp',
  'assets/bg/01.webp',
  'assets/bg/02.webp',
  'assets/bg/03.webp',
  'assets/bg/04.webp',
  'assets/bg/05.webp',
  'assets/bg/06.webp',
  'assets/bg/07.webp',
  'assets/bg/08.webp',
  'assets/bg/09.webp',
  'assets/bg/10.webp',
  'assets/kids/boza.png',
  'assets/kids/tota.png',
  'assets/kids/heads.png',
  'assets/kids/tf0.png',
  'assets/kids/tf1.png',
  'assets/kids/tf2.png',
  'assets/weapons/atlas.png',
  'assets/shop/booth.png',
  'assets/shop/booth3.png',
  'assets/fx/a10.png',
  'assets/fx/atlas8.png',
  'assets/fx/tank3.png',
  'assets/audio/music.mp3',
  'assets/audio/boss.mp3',
  'assets/flag.png',
  'assets/donkey.png',
  'assets/barrier.png',
  'assets/shops/pJ.png',
  'assets/shops/pP.png',
  'assets/shops/pC.png',
  'assets/kids/throw.png',
  'assets/kids/tota_rpg.png',
  'assets/kids/rpg_fx.png',
  'assets/dashbtn.png',
  'assets/bg/11.webp',
  'assets/bg/12.webp',
  'assets/shops/pPharm.png',
  'assets/shops/pDag.png',
  'assets/fire.png',
  'assets/sfx-steps.js',
  'assets/thoughts.png',
  'assets/donkey2.webp',
  'assets/rock.png',
  'assets/barrel_n.webp',
  'assets/barrel_a.webp',
  'assets/plank_short.png',
  'assets/plank_mid.png',
  'assets/plank_long.png',
  'assets/fx/tank3_d1.png',
  'assets/fx/tank3_d2.png',
  'assets/fx/tank3_d3.png',
  'assets/kids/fat.png',
  'assets/fx/bike.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(CORE); }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (keys) { return Promise.all(keys.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); })
      .then(function () { return self.clients.claim(); })
  );
});

/* الشبكة أولًا عشان أي تحديث يظهر على طول، والذاكرة احتياطي لما مفيش إنترنت */
self.addEventListener('fetch', function (e) {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;
  e.respondWith(
    fetch(req, { cache: 'no-store' }).then(function (res) {
      if (res && res.ok) {
        const copy = res.clone();
        caches.open(VERSION).then(function (c) { c.put(req, copy); });
      }
      return res;
    }).catch(function () {
      return caches.match(req, { ignoreSearch: true }).then(function (hit) {
        return hit || (req.mode === 'navigate' ? caches.match('index.html') : undefined);
      });
    })
  );
});
