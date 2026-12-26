// Paediatric HALO QRH website and app behaviour: search, Prepare/Action tabs, tick-boxes and offline support.
(function () {
  'use strict';
  var inApp = /HaloQrhApp\//.test(navigator.userAgent);
  if (inApp) {
    document.documentElement.classList.add('in-app');
    // Android's WebView ignores download links; as a plain link the app catches it and saves the PDF itself
    document.querySelectorAll('[data-pdf]').forEach(function (a) { a.removeAttribute('download'); });
  } else {
    // Browsers do not pass download links to the service worker, so with no signal the button would just fail:
    // open the copy saved on this device if there is one, otherwise say what to do
    document.querySelectorAll('[data-pdf]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (navigator.onLine) return;
        e.preventDefault();
        fetch(a.href).then(function (res) { return res.ok; }, function () { return false; }).then(function (saved) {
          if (saved) { location.href = a.href; return; }
          if (document.querySelector('.pdf-note')) return;
          var note = document.createElement('p');
          note.className = 'pdf-note';
          note.setAttribute('role', 'alert');
          note.innerHTML = 'The PDF is not saved on this device and needs signal to download. <a href="booklet.html">Open the full booklet instead</a>, which works with no signal.';
          document.getElementById('main').prepend(note);
          note.scrollIntoView({ block: 'center' });
        });
      });
    });
  }

  // Wide tables scroll sideways on phones: let the keyboard reach and scroll them too
  document.querySelectorAll('.page table').forEach(function (t) {
    if (t.scrollWidth > t.clientWidth) t.tabIndex = 0;
  });

  // Search on the home page (matches procedure names and the full text of both cards)
  var q = document.getElementById('q');
  if (q) {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-search]'));
    var none = document.getElementById('no-results');
    q.addEventListener('input', function () {
      var terms = q.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
      var shown = 0;
      items.forEach(function (li) {
        var hay = li.getAttribute('data-search');
        var ok = terms.every(function (t) { return hay.indexOf(t) !== -1; });
        li.hidden = !ok;
        if (ok) shown++;
      });
      document.querySelectorAll('.group').forEach(function (g) {
        g.hidden = !g.querySelector('[data-search]:not([hidden])');
      });
      none.hidden = shown > 0;
    });
  }

  // Prepare / Action tabs; #action in the address opens the action card directly
  var tabs = Array.prototype.slice.call(document.querySelectorAll('[data-tab]'));
  var bar = document.querySelector('.tabs');
  function show(name, push) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-tab') === name;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      var card = document.getElementById(t.getAttribute('data-tab'));
      card.hidden = !on;
      // Scrolling to a card stops below the two sticky bars, so its heading and first step are never behind them
      card.style.scrollMarginTop = parseFloat(getComputedStyle(bar).top) + bar.offsetHeight + 'px';
    });
    if (push) history.replaceState(null, '', name === 'action' ? '#action' : location.pathname + location.search);
  }
  if (tabs.length) {
    tabs.forEach(function (t) {
      t.addEventListener('click', function () {
        show(t.getAttribute('data-tab'), true);
        var card = document.getElementById(t.getAttribute('data-tab'));
        if (card.getBoundingClientRect().top < bar.getBoundingClientRect().bottom) card.scrollIntoView();
      });
    });
    show(location.hash === '#action' ? 'action' : 'prepare', false);
  }

  // Tick-boxes, as in the booklet
  document.querySelectorAll('.checklist-item').forEach(function (item) {
    var box = item.querySelector('.checkbox');
    if (!box) return;
    item.setAttribute('role', 'checkbox');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-checked', box.classList.contains('checked') ? 'true' : 'false');
    function toggle() {
      box.classList.toggle('checked');
      item.setAttribute('aria-checked', box.classList.contains('checked') ? 'true' : 'false');
    }
    item.style.cursor = 'pointer';
    item.addEventListener('click', toggle);
    item.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); toggle(); }
    });
  });

  // Diagrams: tap (or press Enter or Space) to open full size, so multi-panel figures can be panned and read on a phone.
  // A modal dialog keeps the keyboard inside the viewer, closes on Escape and returns focus to the diagram.
  document.querySelectorAll('.diagram-img').forEach(function (img) {
    img.style.cursor = 'zoom-in';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-label', 'Enlarge diagram: ' + (img.alt || 'Diagram'));
    img.addEventListener('keydown', function (e) {
      if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); img.click(); }
    });
    img.addEventListener('click', function () {
      var box = document.createElement('dialog');
      box.className = 'fig-zoom';
      box.setAttribute('aria-label', img.alt || 'Diagram');
      var close = document.createElement('button');
      close.type = 'button';
      close.className = 'fig-zoom-close';
      close.textContent = 'Close';
      var big = document.createElement('img');
      big.src = img.currentSrc || img.src;
      big.alt = img.alt;
      box.appendChild(close);
      box.appendChild(big);
      close.addEventListener('click', function () { box.close(); });
      box.addEventListener('close', function () { box.remove(); });
      document.body.appendChild(box);
      img.focus({ preventScroll: true });
      box.showModal();
    });
  });

  // Offline: the website installs as an app and works with no signal (the Android app bundles everything instead)
  if (!inApp && 'serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', function () { navigator.serviceWorker.register('sw.js'); });
  }
})();
