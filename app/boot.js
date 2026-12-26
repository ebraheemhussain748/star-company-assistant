/* Runs before the app, in old JavaScript, so that very old phones get a clear message instead of a white page. */
(function () {
  function show(title, text) {
    var box = document.getElementById('app');
    if (!box) return;
    box.textContent = '';
    var d = document.createElement('div');
    d.className = 'boot-msg';
    var h = document.createElement('h1');
    h.appendChild(document.createTextNode(title));
    var p = document.createElement('p');
    p.appendChild(document.createTextNode(text));
    d.appendChild(h);
    d.appendChild(p);
    box.appendChild(d);
  }
  /* The right colours from the first moment, before the settings are read. */
  try {
    var want = window.localStorage.getItem('star-theme') || 'auto';
    var phone = window.StarNative ? JSON.parse(window.StarNative.info()).dark : window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (want === 'dark' || (want === 'auto' && phone)) document.documentElement.setAttribute('data-theme', 'dark');
  } catch (e) { /* the app sets them later */ }
  /* The Claude library uses this small function, which phones got in 2021. */
  if (!Array.prototype.at) {
    Object.defineProperty(Array.prototype, 'at', { configurable: true, writable: true, value: function (n) {
      n = Math.trunc(n) || 0;
      return this[n < 0 ? this.length + n : n];
    } });
  }
  var ok = !!(window.CSS && CSS.supports && CSS.supports('aspect-ratio', '1') && window.Promise && Promise.allSettled && window.ReadableStream && window.fetch);
  if (!ok) {
    if (window.StarNative) show('Phone ka WebView purana hai', 'Play Store me "Android System WebView" aur "Chrome" ko update karein, phir app dobara kholein.');
    else show('Browser purana hai', 'Chrome, Edge ya Safari ko update karein, phir yeh page dobara kholein.');
  }
  window.starFailed = function (err) {
    if (!ok) return;
    show('App khul nahi paya', 'App band karke dobara kholein. Phir bhi na khule to yeh line bhejein: ' + (err && err.message ? err.message : err));
  };
})();
