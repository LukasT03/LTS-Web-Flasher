// Translations for the LTS Web Flasher.
// English is the default. German is used when the browser's *primary* preferred
// language is German (same rule as LTS Web Control). `?lang=de` / `?lang=en` overrides it.
//
// Texts are keyed by their English wording:
// - Static texts in index.html are translated once when the page has loaded
//   (text nodes plus aria-label, alt and placeholder). Elements with markup inside
//   get their whole content replaced via data-i18n-html="key".
// - Texts set from JavaScript go through t('English text', { placeholder: value }).
(() => {
  const DE = {
    // Browser not supported notice
    'Browser Not Supported': 'Browser nicht unterstützt',
    'Not Supported': 'Nicht unterstützt',
    'To flash the firmware, use a compatible browser like Chrome or Edge on desktop. On macOS you can download the LTS Utility program.':
      'Um die Firmware zu installieren, verwende einen kompatiblen Browser wie Chrome oder Edge auf einem Desktop Computer. Für macOS gibt es auch das LTS Utility Programm.',
    'Have A Look': 'Trotzdem öffnen',
    'Download LTS Utility': 'LTS Utility herunterladen',

    // Steps and buttons
    'Current firmware:': 'Aktuelle Firmware:',
    'Connect your board to your computer via USB.': 'Schließe dein Board per USB an deinen Computer an.',
    'Click the connect button and choose the correct COM port.':
      'Drücke den Button zum Verbinden und wähle den korrekten COM-Port aus.',
    'Not showing up?':
      'Wird nicht <span class="step-inline-help-link-tail">angezeigt<span class="step-inline-help-link-q">?</span></span>',
    'Select your respooler variant from the menu.': 'Wähle deine Respooler-Variante im Menü aus.',
    'Press Flash to install the firmware.': 'Installiere die Firmware über den Button.',
    'Connect Board': 'Board verbinden',
    'Flash': 'Installieren',

    // Progress
    'Ready for connection': 'Bereit für Verbindung',
    'Not supported': 'Nicht unterstützt',
    'WebSerial is not supported.': 'WebSerial wird nicht unterstützt.',
    'Please choose a serial port': 'Wähle einen seriellen Port',
    'Detecting board…': 'Ermittle Board…',
    'Connected successfully! ({board})': 'Erfolgreich verbunden! ({board})',
    'Connection failed!': 'Verbindung fehlgeschlagen!',
    'More': 'Mehr',
    'Please connect the board first': 'Bitte zuerst das Board verbinden',
    'Initializing, please wait...': 'Wird initialisiert, bitte warten...',
    'Flashing firmware...': 'Firmware wird installiert...',
    'Applying configuration…': 'Konfiguration wird übertragen…',
    'Flashed successfully!': 'Erfolgreich installiert!',
    'Failed to download firmware!': 'Download fehlgeschlagen!',
    'Flash failed!': 'Fehler beim Flashen!',

    // Driver help modal
    'Close': 'Schließen',
    'Connection Help': 'Verbindungshilfe',
    'ESP32 not detected!': 'Kein ESP32 Chip erkannt!',
    'It’s possible the correct port isn’t showing up because the required drivers are missing. The correct port would be named something like:':
      'Es ist möglich, dass der richtige Port wegen fehlender Treiber nicht angezeigt wird. Der korrekte Port würde ungefähr so heißen:',
    'No ESP32-based board is connected to the selected port. It’s possible the correct port isn’t showing up because the required drivers are missing. The correct port would be named something like:':
      'Am ausgewählten Port ist kein ESP32-basiertes Board angeschlossen. Es ist möglich, dass der richtige Port wegen fehlender Treiber nicht angezeigt wird. Der korrekte Port würde ungefähr so heißen:',
    'Driver downloads:': 'Treiber-Downloads:',
    'CP210x (common)': 'CP210x (häufig)',
    'FTDI (rare)': 'FTDI (selten)',
    "Tip: Use a USB data cable. If it still fails, hold the BOOT button on the board while clicking 'Connect' and only release it once the board is detected.":
      "Tipp: Nutze ein USB-Datenkabel. Falls es trotzdem nicht geht, halte den BOOT-Button auf dem Board gedrückt, während du 'Verbinden' klickst, und lasse ihn erst los, wenn das Board erkannt wurde.",
  };

  function detectLang() {
    try {
      const forced = new URLSearchParams(location.search).get('lang');
      if (forced === 'de' || forced === 'en') return forced;
    } catch (_) {}
    const primary =
      (Array.isArray(navigator.languages) && navigator.languages.length
        ? navigator.languages[0]
        : navigator.language) || '';
    return /^de(-|$)/i.test(String(primary)) ? 'de' : 'en';
  }

  const lang = detectLang();
  const dict = lang === 'de' ? DE : {};
  const has = (key) => Object.prototype.hasOwnProperty.call(dict, key);

  function t(text, vars) {
    let s = has(text) ? dict[text] : text;
    if (vars) {
      s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
    }
    return s;
  }

  // Translates the static texts of the page. Leading/trailing whitespace of text
  // nodes is kept, so texts next to links and icons stay spaced as before.
  function translatePage(root) {
    if (lang === 'en') return;
    root.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const key = el.getAttribute('data-i18n-html');
      if (has(key)) el.innerHTML = dict[key];
    });
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const raw = node.nodeValue;
      const key = raw.trim();
      if (!key || !has(key)) continue;
      const start = raw.indexOf(key);
      node.nodeValue = raw.slice(0, start) + dict[key] + raw.slice(start + key.length);
    }
    for (const attr of ['aria-label', 'alt', 'placeholder']) {
      root.querySelectorAll('[' + attr + ']').forEach((el) => {
        const v = el.getAttribute(attr);
        if (has(v)) el.setAttribute(attr, dict[v]);
      });
    }
  }

  document.documentElement.lang = lang;
  window.i18n = { lang, t };
  window.t = t;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => translatePage(document.body));
  } else {
    translatePage(document.body);
  }
})();
