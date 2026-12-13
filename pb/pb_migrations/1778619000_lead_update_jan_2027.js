/// <reference path="../pb_data/types.d.ts" />

// Lead-focused portfolio refresh for January 2027 availability.
// Updates PocketBase overlays so production does not keep showing Q3 2026
// or the previous generic service copy after the Astro JSON changes deploy.

const TRANSLATIONS = {
  "meta.description": {
    "en": "Senior freelance full-stack developer, 15+ years with Laravel, Vue and Nuxt. Audits, rescue work, fractional tech lead and white-label agency support. Remote from the Canary Islands, available from January 2027.",
    "it": "Sviluppatore full-stack freelance senior, oltre 15 anni con Laravel, Vue e Nuxt. Audit, rescue, fractional tech lead e supporto white-label per agenzie. Da remoto dalle Canarie, disponibile da gennaio 2027.",
    "es": "Desarrollador full-stack freelance sénior, más de 15 años con Laravel, Vue y Nuxt. Auditorías, rescate, fractional tech lead y soporte marca blanca para agencias. En remoto desde Canarias, disponible desde enero de 2027."
  },
  "status.available": {
    "en": "Available from January 2027 · non-exclusive",
    "it": "Disponibile da gennaio 2027 · non in esclusiva",
    "es": "Disponible desde enero de 2027 · sin exclusividad"
  },
  "hero.subhead": {
    "en": "Laravel, Vue and Nuxt, frontend, API and infrastructure by one senior developer. Objective-based work, not hourly, remote from the Canary Islands.",
    "it": "Laravel, Vue e Nuxt, frontend, API e infrastruttura da un solo sviluppatore senior. Lavoro a obiettivi, non a tempo, da remoto dalle Isole Canarie.",
    "es": "Laravel, Vue y Nuxt, frontend, API e infraestructura con un solo desarrollador sénior. Trabajo por objetivos, no por horas, en remoto desde las Islas Canarias."
  },
  "hero.availability": {
    "en": "Available · January 2027",
    "it": "Disponibile · gennaio 2027",
    "es": "Disponible · enero de 2027"
  },
  "services.title": {
    "en": "Ways I can unblock your product",
    "it": "Come posso aiutarti a sbloccare il prodotto",
    "es": "Cómo puedo desbloquear tu producto"
  },
  "services.note": {
    "en": "Audit €490 · Care from €590/month · no VAT/IGIC",
    "it": "Audit 490€ · Care da 590€/mese · senza IVA/IGIC",
    "es": "Auditoría 490€ · Care desde 590€/mes · sin IVA/IGIC"
  },
  "services.footerNote": {
    "en": "Invoicing from the Canary Islands · non-exclusive · objectives and milestones",
    "it": "Fatturo dalle Canarie · collaborazione non esclusiva · obiettivi e milestone",
    "es": "Facturo desde Canarias · sin exclusividad · objetivos e hitos"
  },
  "contact.aside.available": {
    "en": "Available · January 2027",
    "it": "Disponibile · gennaio 2027",
    "es": "Disponible · enero de 2027"
  },
  "footer.eyebrow": {
    "en": "Open for new projects · January 2027",
    "it": "Aperto a nuovi progetti · gennaio 2027",
    "es": "Abierto a nuevos proyectos · enero de 2027"
  },
  "footer.blurb": {
    "en": "Senior freelance full-stack developer. Laravel · Vue · Nuxt · Audits and fractional tech lead. Remote from the Canary Islands.",
    "it": "Sviluppatore full-stack freelance senior. Laravel · Vue · Nuxt · Audit e fractional tech lead. Da remoto, dalle Isole Canarie.",
    "es": "Desarrollador full-stack freelance sénior. Laravel · Vue · Nuxt · Auditorías y fractional tech lead. En remoto, desde las Islas Canarias."
  }
};
const SERVICES = [
  {
    "idx": "01",
    "title_en": "Objective-based full-stack development",
    "title_it": "Sviluppo full-stack a obiettivi",
    "title_es": "Desarrollo full-stack por objetivos",
    "desc_en": "Laravel, Vue and Nuxt with end-to-end ownership: frontend, APIs, database, performance and deploys. Non-exclusive collaboration from January 2027.",
    "desc_it": "Laravel, Vue e Nuxt con responsabilità end-to-end: frontend, API, database, performance e deploy. Collaborazione non esclusiva da gennaio 2027.",
    "desc_es": "Laravel, Vue y Nuxt con responsabilidad integral: frontend, APIs, base de datos, rendimiento y despliegues. Colaboración sin exclusividad desde enero de 2027."
  },
  {
    "idx": "02",
    "title_en": "Fractional tech lead",
    "title_it": "Fractional tech lead",
    "title_es": "Fractional tech lead",
    "desc_en": "Part-time technical leadership for founders and teams: roadmap, architecture, priorities, developer supervision and build, buy or refactor decisions.",
    "desc_it": "Direzione tecnica part-time per founder e team: roadmap, architettura, priorità, supervisione sviluppatori e scelte build, buy o refactor.",
    "desc_es": "Dirección técnica a tiempo parcial para founders y equipos: hoja de ruta, arquitectura, prioridades, supervisión de desarrolladores y decisiones build, buy o refactor."
  },
  {
    "idx": "03",
    "title_en": "DevOps, performance and AI workflows",
    "title_it": "DevOps, performance e AI workflow",
    "title_es": "DevOps, rendimiento y flujos con IA",
    "desc_en": "CI/CD, servers, monitoring and performance, plus Claude Code and AI-agent workflows to speed up development and maintenance without losing control.",
    "desc_it": "CI/CD, server, monitoraggio e performance, più workflow con Claude Code e agenti AI per accelerare sviluppo e manutenzione senza perdere controllo.",
    "desc_es": "CI/CD, servidores, monitorización y rendimiento, además de flujos con Claude Code y agentes de IA para acelerar desarrollo y mantenimiento sin perder control."
  },
  {
    "idx": "04",
    "title_en": "White-label support for agencies",
    "title_it": "White-label per agenzie",
    "title_es": "Marca blanca para agencias",
    "desc_en": "Senior Laravel/Vue support behind the scenes for agencies that sell but do not want to hire: overflow, rescue, upgrades and resellable maintenance.",
    "desc_it": "Supporto senior Laravel/Vue dietro le quinte per agenzie che vendono ma non vogliono assumere: overflow, rescue, upgrade e manutenzione rivendibile.",
    "desc_es": "Apoyo sénior Laravel/Vue entre bastidores para agencias que venden pero no quieren contratar: overflow, rescate, actualizaciones y mantenimiento revendible."
  },
  {
    "idx": "05",
    "title_en": "Laravel Rescue Audit and Care",
    "title_it": "Laravel Rescue Audit e Care",
    "title_es": "Laravel Rescue Audit y Care",
    "desc_en": "Fixed €490 audit in five working days for slow or stuck apps, then Laravel Care from €590/month for fixes, security and continuous micro-objectives.",
    "desc_it": "Audit fisso 490€ in 5 giorni lavorativi per app lente o bloccate, poi Laravel Care da 590€/mese per correzioni, sicurezza e micro-obiettivi continui.",
    "desc_es": "Auditoría fija de 490€ en cinco días laborables para apps lentas o bloqueadas, después Laravel Care desde 590€/mes para correcciones, seguridad y microobjetivos continuos."
  }
];

migrate(
  (app) => {
    for (const [key, values] of Object.entries(TRANSLATIONS)) {
      try {
        const rec = app.findFirstRecordByFilter('translations', 'key = {:key}', { key });
        rec.set('en', values.en);
        rec.set('it', values.it);
        rec.set('es', values.es);
        app.save(rec);
      } catch (_) {}
    }
    for (const values of SERVICES) {
      try {
        const rec = app.findFirstRecordByFilter('services', 'idx = {:idx}', { idx: values.idx });
        for (const [field, value] of Object.entries(values)) {
          if (field !== 'idx') rec.set(field, value);
        }
        app.save(rec);
      } catch (_) {}
    }
  },
  (app) => {},
);
