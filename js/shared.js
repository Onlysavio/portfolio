/*
 * shared.js: language, theme and small DOM helpers used by index.html and cv.html.
 * Exposes one global: Site.
 */
(function () {
  'use strict';

  var P = window.PROFILE;

  var UI = {
    en: {
      skip: 'Skip to content', theme: 'Theme', switchTo: 'DE',
      about: 'About me', skills: 'Skills', projects: 'Projects', education: 'Education',
      experience: 'Practical experience', contact: 'Contact', languages: 'Languages',
      cv: 'CV', open: 'Open to Ausbildung and study applications',
      seeProjects: 'See my projects', viewCv: 'View my CV',
      featured: 'Featured', email: 'Email', phone: 'Phone', location: 'Location',
      footer: 'Built with plain HTML, CSS and JavaScript.',
      personal: 'Personal details', objective: 'Objective', interests: 'Interests',
      print: 'Print / save as PDF', back: 'Back to portfolio',
      placeDate: 'Place, date', signature: 'Signature', cvTitle: 'CV',
      level_beginner: 'Beginner', level_intermediate: 'Intermediate', level_advanced: 'Advanced',
    },
    de: {
      skip: 'Zum Inhalt springen', theme: 'Design', switchTo: 'EN',
      about: 'Über mich', skills: 'Kenntnisse', projects: 'Projekte', education: 'Bildungsweg',
      experience: 'Praktische Erfahrung', contact: 'Kontakt', languages: 'Sprachen',
      cv: 'Lebenslauf', open: 'Offen für Ausbildung und Studium',
      seeProjects: 'Meine Projekte ansehen', viewCv: 'Lebenslauf ansehen',
      featured: 'Ausgewählt', email: 'E-Mail', phone: 'Telefon', location: 'Wohnort',
      footer: 'Erstellt mit reinem HTML, CSS und JavaScript.',
      personal: 'Persönliche Daten', objective: 'Berufsziel', interests: 'Interessen',
      print: 'Drucken / als PDF speichern', back: 'Zurück zum Portfolio',
      placeDate: 'Ort, Datum', signature: 'Unterschrift', cvTitle: 'Lebenslauf',
      level_beginner: 'Grundkenntnisse', level_intermediate: 'Gute Kenntnisse', level_advanced: 'Sehr gute Kenntnisse',
    },
  };

  var lang = initialLang();

  function initialLang() {
    try {
      var saved = localStorage.getItem('lang');
      if (saved === 'en' || saved === 'de') return saved;
    } catch (e) { /* storage may be blocked */ }
    return (navigator.language || 'en').toLowerCase().indexOf('de') === 0 ? 'de' : 'en';
  }

  /** Translate a value: {en, de} objects become the current language, anything else passes through. */
  function tr(value) {
    if (value && typeof value === 'object' && !Array.isArray(value) && ('en' in value || 'de' in value)) {
      return value[lang] !== undefined ? value[lang] : value.en;
    }
    return value;
  }

  /** UI string for the current language. */
  function t(key) {
    return UI[lang][key] || UI.en[key] || key;
  }

  /** Label for a skill: plain text, or "Name (level)" when the skill has a level. */
  function skillLabel(item) {
    if (item && typeof item === 'object' && 'level' in item) {
      return tr(item.name) + ' (' + t('level_' + item.level) + ')';
    }
    return tr(item);
  }

  /** Create an element: h('a', { href: '#x', class: 'btn' }, ['text', node]). */
  function h(tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (key) {
      if (attrs[key] === false || attrs[key] === null || attrs[key] === undefined) return;
      node.setAttribute(key, attrs[key]);
    });
    [].concat(children || []).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === 'object' ? child : document.createTextNode(String(child)));
    });
    return node;
  }

  /** Anchor that opens in a new tab when `external` is true. */
  function link(href, text, opts) {
    opts = opts || {};
    return h('a', {
      href: href,
      class: opts.class,
      target: opts.external ? '_blank' : false,
      rel: opts.external ? 'noopener noreferrer' : false,
    }, text);
  }

  function clear(node) {
    while (node.firstChild) node.removeChild(node.firstChild);
  }

  function applyStaticText() {
    document.documentElement.lang = lang;
    [].forEach.call(document.querySelectorAll('[data-i18n]'), function (node) {
      node.textContent = t(node.getAttribute('data-i18n'));
    });
    var toggle = document.getElementById('lang-toggle');
    if (toggle) {
      toggle.textContent = t('switchTo');
      toggle.setAttribute('aria-label', lang === 'en' ? 'Auf Deutsch anzeigen' : 'Show in English');
    }
  }

  /** Start a page: wire up the header buttons, render once, re-render on language change. */
  function start(render) {
    function renderAll() {
      applyStaticText();
      render();
    }

    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        lang = lang === 'en' ? 'de' : 'en';
        try { localStorage.setItem('lang', lang); } catch (e) { /* ignore */ }
        renderAll();
      });
    }

    var themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
      themeBtn.addEventListener('click', function () {
        var root = document.documentElement;
        var isDark = root.dataset.theme
          ? root.dataset.theme === 'dark'
          : window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.dataset.theme = isDark ? 'light' : 'dark';
        try { localStorage.setItem('theme', root.dataset.theme); } catch (e) { /* ignore */ }
      });
    }

    renderAll();
  }

  window.Site = { P: P, tr: tr, t: t, skillLabel: skillLabel, h: h, link: link, clear: clear, start: start };
})();
