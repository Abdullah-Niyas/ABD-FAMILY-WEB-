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

/* Shows an "Install app" button when the browser says the site can be installed. */
(function () {
  var bar = null;

  function remove() {
    if (bar) bar.remove();
    bar = null;
  }

  function button(text, css, onClick) {
    var b = document.createElement('button');
    b.type = 'button';
    b.textContent = text;
    b.style.cssText = 'border:0;border-radius:999px;cursor:pointer;font:700 15px system-ui,sans-serif;' + css;
    b.addEventListener('click', onClick);
    return b;
  }

  window.addEventListener('beforeinstallprompt', function (event) {
    event.preventDefault();
    remove();
    bar = document.createElement('div');
    bar.style.cssText = 'position:fixed;top:calc(12px + env(safe-area-inset-top, 0px));left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:8px;align-items:center;';

    var install = button('Install app', 'background:#fff;color:#000;padding:12px 24px;white-space:nowrap;box-shadow:0 6px 18px rgba(0,0,0,.6);', function () {
      remove();
      event.prompt();
    });
    var close = button('\u00d7', 'background:#222;color:#fff;width:36px;height:36px;', remove);
    close.setAttribute('aria-label', 'Close');

    bar.appendChild(install);
    bar.appendChild(close);
    document.body.appendChild(bar);
  });

  window.addEventListener('appinstalled', remove);
})();
