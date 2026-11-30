/* main.js: renders the portfolio page (index.html) from js/profile.js. */
(function () {
  'use strict';

  var S = window.Site;
  var P = S.P, h = S.h, tr = S.tr, t = S.t;

  function mount(id, nodes) {
    var target = document.getElementById(id);
    S.clear(target);
    [].concat(nodes).forEach(function (n) { target.appendChild(n); });
  }

  function sectionHead(title) {
    return h('div', { class: 'section-head' }, h('h2', {}, title));
  }

  function timeline(entries) {
    return h('ol', { class: 'timeline' }, entries.map(function (e) {
      var place = tr(e.place);
      var note = tr(e.note);
      return h('li', {}, [
        h('div', { class: 'when' }, tr(e.when)),
        h('h3', {}, tr(e.title)),
        place ? h('p', {}, place) : null,
        note ? h('p', {}, note) : null,
      ]);
    }));
  }

  function renderHero() {
    var buttons = [
      S.link('#projects', t('seeProjects'), { class: 'btn' }),
      S.link('cv.html', t('viewCv'), { class: 'btn secondary' }),
    ];
    if (P.github) buttons.push(S.link(P.github, 'GitHub', { class: 'btn secondary', external: true }));

    mount('hero', h('div', { class: 'wrap' }, [
      h('span', { class: 'eyebrow' }, t('open')),
      h('h1', {}, P.name),
      h('p', { class: 'lead' }, tr(P.headline)),
      h('div', { class: 'btn-row' }, buttons),
    ]));
  }

  function renderAbout() {
    mount('about', h('div', { class: 'wrap' }, [
      sectionHead(t('about')),
      h('div', { style: 'max-width: 68ch' }, tr(P.about).map(function (p) { return h('p', {}, p); })),
    ]));
  }

  function renderSkills() {
    var cards = P.skills.map(function (group) {
      return h('div', { class: 'card' }, [
        h('h3', {}, tr(group.group)),
        h('ul', { class: 'chips' }, group.items.map(function (item) { return h('li', { class: 'chip' }, S.skillLabel(item)); })),
      ]);
    });
    cards.push(h('div', { class: 'card' }, [
      h('h3', {}, t('languages')),
      h('ul', { class: 'chips outline' }, P.languages.map(function (l) {
        return h('li', { class: 'chip' }, tr(l.name) + ': ' + tr(l.level));
      })),
    ]));
    mount('skills', h('div', { class: 'wrap' }, [sectionHead(t('skills')), h('div', { class: 'grid cols-3' }, cards)]));
  }

  function renderProjects() {
    var cards = P.projects.map(function (p) {
      return h('article', { class: 'card' + (p.featured ? ' featured' : '') }, [
        p.featured ? h('div', { class: 'tag-featured' }, t('featured')) : null,
        h('h3', {}, tr(p.title)),
        h('p', {}, tr(p.text)),
        h('ul', { class: 'chips outline' }, (p.tech || []).map(function (x) { return h('li', { class: 'chip' }, x); })),
        h('div', { class: 'links' }, (p.links || []).map(function (l) {
          return S.link(l.href, tr(l.label), { external: l.external });
        })),
      ]);
    });
    mount('projects', h('div', { class: 'wrap' }, [sectionHead(t('projects')), h('div', { class: 'grid cols-2' }, cards)]));
  }

  function renderEducation() {
    mount('education', h('div', { class: 'wrap' }, [
      sectionHead(t('education')),
      timeline(P.education),
      h('div', { class: 'section-head', style: 'margin-top: 2rem' }, h('h2', {}, t('experience'))),
      timeline(P.experience),
    ]));
  }

  function renderContact() {
    var items = [];
    if (P.email) items.push(h('li', {}, [t('email') + ': ', S.link('mailto:' + P.email, P.email)]));
    if (P.phone) items.push(h('li', {}, [t('phone') + ': ', S.link('tel:' + P.phone.replace(/\s+/g, ''), P.phone)]));
    if (P.github) items.push(h('li', {}, ['GitHub: ', S.link(P.github, P.github.replace(/^https?:\/\//, ''), { external: true })]));
    if (P.linkedin) items.push(h('li', {}, ['LinkedIn: ', S.link(P.linkedin, P.linkedin.replace(/^https?:\/\//, ''), { external: true })]));
    if (P.location) items.push(h('li', {}, t('location') + ': ' + tr(P.location)));
    mount('contact', h('div', { class: 'wrap' }, [sectionHead(t('contact')), h('ul', { class: 'contact-list' }, items)]));
  }

  function renderFooter() {
    var year = new Date().getFullYear();
    mount('footer-text', document.createTextNode('© ' + year + ' ' + P.name + '. ' + t('footer')));
  }

  S.start(function () {
    document.title = P.name + ' | Portfolio';
    document.getElementById('brand').textContent = P.name;
    renderHero();
    renderAbout();
    renderSkills();
    renderProjects();
    renderEducation();
    renderContact();
    renderFooter();
  });
})();
