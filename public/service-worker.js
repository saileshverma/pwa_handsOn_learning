// 📦 Cache box name - like a labeled storage box in the browser
// Change version (v1 → v2) whenever you want to force fresh cache
const CACHE_NAME = 'my-pwa-v1';

// 📋 List of files to save offline
// These files get downloaded & stored when SW installs for first time
// User can then load app even with NO internet connection
const filesToCache = [
  '/',             // root URL
  '/index.html',   // main HTML file - the app shell
  '/manifest.json',// PWA identity file
  '/favicon.ico',  // browser tab icon
  '/logo192.png'   // app icon used on home screen
];

// =============================================
// 🔧 EVENT 1: INSTALL
// Runs ONCE when SW is first downloaded by browser
// Job: Save all important files into cache box
// =============================================
self.addEventListener('install', (event) => {
  console.log('🔧 SW: Installing...');

  // event.waitUntil → tells SW "don't finish installing until this is done"
  event.waitUntil(

    // Open (or create) our cache box named CACHE_NAME
    caches.open(CACHE_NAME).then((cache) => {
      console.log('📦 SW: Caching files');

      // Download ALL files in the list and save them into cache box
      // If ANY file fails to download, entire install fails
      return cache.addAll(filesToCache);
    })
  );
});

// =============================================
// ✅ EVENT 2: ACTIVATE
// Runs after install - SW takes control of the app
// Job: Delete old/outdated cache boxes
// =============================================
self.addEventListener('activate', (event) => {
  console.log('✅ SW: Active!');

  // event.waitUntil → don't finish activating until cleanup is done
  event.waitUntil(

    // caches.keys() → get names of ALL cache boxes in browser
    caches.keys().then((keys) =>
      Promise.all(
        // Loop through all cache boxes
        // Delete any box that is NOT our current CACHE_NAME
        // This removes OLD versions of cache (e.g. my-pwa-v0)
        keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
      )
    )
  );
});

// =============================================
// 🌐 EVENT 3: FETCH
// Runs on EVERY network request the app makes
// Job: Serve from cache if available, else use internet
// This is what makes offline mode work!
// =============================================
self.addEventListener('fetch', (event) => {

  // Intercept the network request and decide how to respond
  event.respondWith(

    // 🔍 Check if this request URL exists in our cache box
    caches.match(event.request).then((cachedFile) => {

      // ⚡ Cache HIT → return saved file (works offline, super fast!)
      // 🌍 Cache MISS → go to internet and fetch normally
      return cachedFile || fetch(event.request);
    })
  );
});