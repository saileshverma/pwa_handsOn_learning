// ✅ register() → Call this to TURN ON PWA features
// Called from index.js to start the service worker
export function register() {

  // 🔍 Check if this browser supports Service Workers at all
  // Old browsers like IE11 don't support it - this check prevents crashes
  if ("serviceWorker" in navigator) {

    // ⏳ Wait for the full page to load before registering SW
    // This ensures SW registration doesn't slow down initial page load
    window.addEventListener("load", () => {

      // 📋 Tell the browser: "Use this file as the Service Worker"
      // Points to public/service-worker.js
      navigator.serviceWorker
        .register("./service-worker.js")

        // 🎉 SW registered successfully
        .then((registration) => {
          console.log(
            "Service Worker registered with scope:",
            registration.scope
            // scope = which URLs the SW controls (usually your whole app)
          );
        })

        // ❌ SW registration failed - check console for reason
        .catch((error) => {
          console.error("Service Worker registration failed:", error);
        });
    });
  }
}

// ❎ unregister() → Call this to TURN OFF PWA features
// Useful when you want to remove SW from user's browser
export function unregister() {

  // Check browser supports SW before trying to remove it
  if ("serviceWorker" in navigator) {

    // navigator.serviceWorker.ready → waits until SW is active
    // then immediately unregisters (removes) it
    navigator.serviceWorker.ready.then((registration) => {
      registration.unregister(); // 🗑️ removes SW from browser completely
    });
  }
}