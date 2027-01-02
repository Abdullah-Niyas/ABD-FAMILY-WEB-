/* PWA service-worker registration. Kept external to respect the site's CSP. */
(function () {
  if (!('serviceWorker' in navigator)) return;
  window.addEventListener('load', function () {
    navigator.serviceWorker.register('/service-worker.js', { scope: '/' })
      .catch(function (error) {
        console.error('PWA service worker registration failed:', error);
      });
  });
})();
