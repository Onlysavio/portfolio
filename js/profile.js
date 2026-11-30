/*
 * ============================================================
 *  EDIT THIS FILE: it is the only place you need to change.
 *  The website (index.html) and the printable CV (cv.html)
 *  both read from here. Every text has an English (en) and a
 *  German (de) version. Anything in [square brackets] is a
 *  placeholder: replace it with your real information.
 *
 *  Only list skills you can actually explain in an interview.
 * ============================================================
 */
window.PROFILE = {
  name: "Emmanuel Izuchukwu Mbadugha",
  photo: "",                       // e.g. "assets/photo.jpg" (optional; leave "" for no photo)
  email: "onesavio.emmanuel@gmail.com",
  phone: "",                       // e.g. "+234 ..." (optional)
  github: "https://github.com/Onlysavio",
  linkedin: "",                    // optional
  location: { en: "Onitsha, Anambra State, Nigeria", de: "Onitsha, Bundesstaat Anambra, Nigeria" },

  headline: {
    en: "Computer Science graduate looking for an Ausbildung in IT",
    de: "Informatik-Absolvent auf der Suche nach einer Ausbildung in der IT",
  },

  objective: {
    en: "Ausbildung as an IT specialist (Fachinformatiker) in Germany, starting August or September 2027, or earlier if possible.",
    de: "Ausbildung zum Fachinformatiker in Deutschland, Beginn August oder September 2027, gerne auch früher.",
  },

  about: {
    en: [
      "I hold a Higher National Diploma (HND) in Computer Science with an Upper Credit, and a National Diploma (ND) in Computer Science, both from Federal Polytechnic Oko in Nigeria.",
      "I started building websites in 2013. Since then I have built, managed and sold several websites, and I now build faceless YouTube channels. I want to learn IT properly through a structured Ausbildung, in a real team, with real responsibility.",
    ],
    de: [
      "Ich habe ein Higher National Diploma (HND) in Informatik mit der Note „Upper Credit“ sowie ein National Diploma (ND) in Informatik, beides von der Federal Polytechnic Oko in Nigeria.",
      "Seit 2013 baue ich Websites. Seitdem habe ich mehrere Websites aufgebaut, betrieben und verkauft, und jetzt baue ich Faceless-YouTube-Kanäle auf. Ich möchte die IT in einer strukturierten Ausbildung richtig lernen, in einem echten Team und mit echter Verantwortung.",
    ],
  },

  // Shown on the printable CV only (cv.html)
  personal: [
    { label: { en: "Nationality", de: "Staatsangehörigkeit" }, value: { en: "Nigerian", de: "Nigerianisch" } },
  ],

  // level: "beginner" | "intermediate" | "advanced". Be honest; you will be asked about it.
  skills: [
    {
      group: { en: "Web development", de: "Webentwicklung" },
      items: [
        { name: "HTML", level: "beginner" },
        { name: "CSS", level: "beginner" },
        { name: "JavaScript", level: "beginner" },
        { name: { en: "Responsive design", de: "Responsive Design" }, level: "beginner" },
      ],
    },
    {
      group: { en: "Tools", de: "Werkzeuge" },
      items: [
        { name: "Git", level: "beginner" },
        { name: "GitHub", level: "beginner" },
        { name: "GitHub Pages", level: "beginner" },
        { name: { en: "Automated testing", de: "Automatisierte Tests" }, level: "beginner" },
      ],
    },
    {
      group: { en: "Other", de: "Weitere Kenntnisse" },
      items: [
        { en: "Blogging and writing", de: "Bloggen und Schreiben" },
      ],
    },
  ],

  languages: [
    { name: { en: "English", de: "Englisch" }, level: { en: "Fluent", de: "Fließend" } },
    { name: { en: "German", de: "Deutsch" }, level: "A1" },
  ],

  education: [
    {
      when: "2023 – 2025",
      title: { en: "Higher National Diploma (HND), Computer Science", de: "Higher National Diploma (HND), Informatik" },
      place: "Federal Polytechnic Oko, Anambra State, Nigeria",
      note: { en: "Grade: Upper Credit", de: "Abschlussnote: Upper Credit" },
    },
    {
      when: "2020 – 2022",
      title: { en: "National Diploma (ND), Computer Science", de: "National Diploma (ND), Informatik" },
      place: "Federal Polytechnic Oko, Anambra State, Nigeria",
      note: "",
    },
  ],

  experience: [
    {
      when: { en: "Current", de: "Aktuell" },
      title: { en: "Building faceless YouTube channels", de: "Aufbau von Faceless-YouTube-Kanälen" },
      place: { en: "Self-directed", de: "Selbstständig / privat" },
      note: "",
    },
    {
      when: "2013 – 2025",
      title: { en: "Built, managed and sold websites", de: "Websites aufgebaut, betrieben und verkauft" },
      place: { en: "Self-directed", de: "Selbstständig / privat" },
      note: {
        en: "Football Audit: built from a customised template with added features, managed for over six years, sold in 2023. Also owned and sold Arsenal Trends (2023) and Africa Today.",
        de: "Football Audit: auf Basis einer angepassten Vorlage mit zusätzlichen Funktionen aufgebaut, über sechs Jahre betrieben, 2023 verkauft. Außerdem Arsenal Trends (2023) und Africa Today besessen und verkauft.",
      },
    },
  ],

  projects: [
    {
      featured: true,
      title: { en: "Loan & Break-even Calculator", de: "Kredit- & Break-even-Rechner" },
      text: {
        en: "A small business-maths app: monthly loan payments, a repayment plan with chart, and the break-even point of a product. The logic is separated from the interface and covered by automated tests.",
        de: "Eine kleine Betriebswirtschafts-App: monatliche Kreditrate, Tilgungsplan mit Diagramm und Break-even-Punkt eines Produkts. Die Logik ist von der Oberfläche getrennt und durch automatische Tests abgesichert.",
      },
      tech: ["JavaScript", "HTML", "CSS", "Node.js tests", "GitHub Actions"],
      links: [
        { label: { en: "Live demo", de: "Live-Demo" }, href: "app/index.html" },
        { label: { en: "Source code", de: "Quellcode" }, href: "https://github.com/Onlysavio/portfolio/tree/main/app", external: true },
      ],
    },
    {
      title: { en: "This portfolio website", de: "Diese Portfolio-Website" },
      text: {
        en: "Bilingual (English/German), dark mode, accessible, no framework. All content comes from one profile file, and a GitHub Actions workflow tests and deploys it.",
        de: "Zweisprachig (Englisch/Deutsch), Dark Mode, barrierearm, ohne Framework. Alle Inhalte kommen aus einer Profil-Datei; ein GitHub-Actions-Workflow testet und veröffentlicht die Seite.",
      },
      tech: ["HTML", "CSS", "JavaScript", "GitHub Pages"],
      links: [
        { label: { en: "Source code", de: "Quellcode" }, href: "https://github.com/Onlysavio/portfolio", external: true },
      ],
    },
    {
      title: { en: "Hospital Finder Nigeria (in progress)", de: "Hospital Finder Nigeria (in Arbeit)" },
      text: {
        en: "A website that helps people find a hospital with the services and equipment they need before they travel. Each hospital is labelled confirmed or not yet confirmed by phone, doctor availability expires after 6 hours, and automated tests check the data.",
        de: "Eine Website, mit der Menschen ein Krankenhaus mit den benötigten Leistungen und Geräten finden, bevor sie losfahren. Jedes Krankenhaus ist als telefonisch bestätigt oder noch nicht bestätigt gekennzeichnet, die Verfügbarkeit von Ärzten verfällt nach 6 Stunden, und automatische Tests prüfen die Daten.",
      },
      tech: ["JavaScript", "HTML", "CSS", "Node.js tests", "GitHub Actions"],
      links: [
        { label: { en: "Live site", de: "Live-Seite" }, href: "https://onlysavio.github.io/hospital-finder/", external: true },
        { label: { en: "Source code", de: "Quellcode" }, href: "https://github.com/Onlysavio/hospital-finder", external: true },
      ],
    },
    {
      title: { en: "Websites I built and sold", de: "Websites, die ich aufgebaut und verkauft habe" },
      text: {
        en: "I have been building websites since 2013. I managed the football blog Football Audit for over six years, customising a template and adding features, and sold it in 2023. I also owned and sold Arsenal Trends (2023) and Africa Today.",
        de: "Seit 2013 baue ich Websites. Den Fußball-Blog Football Audit habe ich über sechs Jahre betrieben, dafür eine Vorlage angepasst und Funktionen ergänzt, und 2023 verkauft. Außerdem habe ich Arsenal Trends (2023) und Africa Today besessen und verkauft.",
      },
      tech: ["Website customisation", "Blogging"],
      links: [],
    },
  ],

  interests: {
    en: ["Building websites", "YouTube content"],
    de: ["Websites bauen", "YouTube-Inhalte"],
  },
};
