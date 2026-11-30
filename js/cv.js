/* cv.js: renders the printable CV (cv.html) from js/profile.js. */
(function () {
  'use strict';

  var S = window.Site;
  var P = S.P, h = S.h, tr = S.tr, t = S.t;

  function block(title, content) {
    return h('section', { class: 'cv-block' }, [h('h2', {}, title), content]);
  }

  function entries(list) {
    return h('div', {}, list.map(function (e) {
      var place = tr(e.place);
      var note = tr(e.note);
      return h('div', { class: 'cv-row' }, [
        h('div', { class: 'cv-when' }, tr(e.when)),
        h('div', {}, [
          h('strong', {}, tr(e.title)),
          place ? h('div', {}, place) : null,
          note ? h('div', { class: 'muted' }, note) : null,
        ]),
      ]);
    }));
  }

  function keyValueRows(rows) {
    return h('div', {}, rows.map(function (r) {
      return h('div', { class: 'cv-row' }, [h('div', { class: 'cv-when' }, r[0]), h('div', {}, r[1])]);
    }));
  }

  function render() {
    document.title = P.name + ' | ' + t('cvTitle');

    var contact = [P.email, P.phone, P.github && P.github.replace(/^https?:\/\//, ''), P.linkedin && P.linkedin.replace(/^https?:\/\//, ''), tr(P.location)]
      .filter(Boolean).join('  ·  ');

    var head = h('header', { class: 'cv-head' }, [
      h('div', {}, [
        h('h1', {}, P.name),
        h('p', { class: 'cv-headline' }, tr(P.headline)),
        h('p', { class: 'cv-contact' }, contact),
      ]),
      P.photo ? h('img', { class: 'cv-photo', src: P.photo, alt: '' }) : null,
    ]);

    var personal = P.personal.map(function (row) { return [tr(row.label), tr(row.value)]; });
    var skills = P.skills.map(function (g) { return [tr(g.group), g.items.map(S.skillLabel).join(', ')]; });
    var languages = P.languages.map(function (l) { return [tr(l.name), tr(l.level)]; });

    var page = document.getElementById('cv');
    S.clear(page);
    [
      head,
      block(t('personal'), keyValueRows(personal)),
      P.objective ? block(t('objective'), h('p', {}, tr(P.objective))) : null,
      block(t('education'), entries(P.education)),
      block(t('experience'), entries(P.experience)),
      block(t('skills'), keyValueRows(skills)),
      block(t('languages'), keyValueRows(languages)),
      P.interests ? block(t('interests'), h('p', {}, tr(P.interests).join(', '))) : null,
      h('div', { class: 'cv-sign' }, [
        h('div', {}, [h('span', {}, t('placeDate'))]),
        h('div', {}, [h('span', {}, t('signature'))]),
      ]),
    ].forEach(function (node) { if (node) page.appendChild(node); });

    document.getElementById('print-btn').textContent = t('print');
    document.getElementById('back-link').textContent = t('back');
  }

  S.start(render);
  document.getElementById('print-btn').addEventListener('click', function () { window.print(); });
})();
