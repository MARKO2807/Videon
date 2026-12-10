// The `value` on each service stays Croatian in both languages so the inbox that
// receives the Netlify submissions always reads the same set of labels.
const SERVICE_VALUES = [
  "Događanje / konferencija",
  "Promotivni video ili reklama",
  "Glazbeni spot",
  "Dokumentarac",
  "Zračne snimke (dron)",
  "Drugo",
];

// Pre-selected option in the contact form.
const DEFAULT_SERVICE = "Promotivni video ili reklama";

export const translations = {
  hr: {
    meta: {
      title: "Videon — Videoprodukcija iz Zagreba",
      description:
        "Videon je videoprodukcija iz Zagreba: snimanje događanja i konferencija, reklame, glazbeni spotovi, dokumentarci i zračne snimke dronom. Zatražite ponudu.",
      ogLocale: "hr_HR",
    },

    nav: {
      links: { usluge: "Usluge", portfolio: "Portfolio", "o-nama": "O nama", kontakt: "Kontakt" },
      cta: "Zatraži ponudu",
      openMenu: "Otvori izbornik",
      closeMenu: "Zatvori izbornik",
      language: "Jezik",
      skip: "Preskoči na sadržaj",
    },

    hero: {
      lineOne: "Videon",
      tagline: "Videoprodukcija",
      // Read by screen readers and search engines as the rest of the h1.
      headingRest: "videoprodukcija iz Zagreba",
      locationPrefix: "Iz",
      location: "Zagreba",
      scrollHint: "Skrolaj",
    },

    services: {
      eyebrow: "Što radimo",
      title: "Usluge",
      sub: "Visokokvalitetne video usluge za razne prilike i potrebe — od manjih projekata do velikih produkcija.",
      items: [
        {
          title: "Događanja uživo",
          desc: "Koncerti, konferencije i korporativna događanja — snimljeno iz više kutova, bez druge prilike i bez propuštenog kadra.",
        },
        {
          title: "Produkcija i montaža",
          desc: "Od prve klape do finalnog reza — kompletan proces pod jednim krovom.",
        },
        {
          title: "Reklame",
          desc: "Sadržaj koji nosi vaš brend i pretvara gledatelje u klijente.",
        },
        {
          title: "Glazbeni spotovi",
          desc: "Vizualni identitet za vašu pjesmu, s osjećajem za ritam i priču.",
        },
        {
          title: "Dokumentarci",
          desc: "Duboke priče ispričane strpljivo, s poštovanjem prema stvarnim likovima.",
        },
        {
          title: "Zračne snimke",
          desc: "Perspektiva iz zraka koja doda razmjer i dramu svakoj produkciji.",
        },
        {
          title: "Postprodukcija",
          desc: "Korekcija boje, dizajn zvuka i efekti — završni sloj koji snimku pretvara u film.",
        },
      ],
    },

    portfolio: {
      eyebrow: "Naši radovi",
      title: "Portfolio",
      sub: "Izbor najnovijih projekata — više kadrova i iza scene na našem Instagramu.",
      follow: "Prati",
      more: "Pogledaj sve na Instagramu",
      placeholder: "Objava uskoro",
      loading: "Učitavam",
      postLabel: "Otvori objavu na Instagramu",
      stats: { followers: "pratitelja", following: "prati" },
    },

    about: {
      eyebrow: "Profil",
      title: "O nama",
      sub: "Tko smo, kako radimo i zašto nam je svaki kadar važan.",
      p1: "<strong>Videon</strong> je specijalizirani obrt za snimanje kamerom, koji pruža visokokvalitetne video usluge za razne prilike i potrebe. Naš tim profesionalaca koristi najnoviju tehnologiju i kreativne metode kako bi zabilježio važne trenutke s vrhunskom preciznošću i estetikom.",
      p2: "Bilo da vam je potrebna usluga snimanja korporativnih događaja, koncerata, glazbenih spotova, reklama, dokumentaraca ili promotivnih videa, mi smo tu da kreiramo besprijekoran vizualni sadržaj prilagođen vašim zahtjevima.",
      p3: "Ponosimo se pažljivim pristupom svakom projektu, uzimajući u obzir specifične želje i ciljeve naših klijenata. Naš cilj je stvoriti jedinstvene video zapise koji pričaju priču, bude emocije i ostavljaju trajan dojam.",
      cta: "Kontaktirajte nas",
    },

    contact: {
      eyebrow: "Javite nam se",
      title: "Kontakt",
      sub: "Imate termin na umu ili samo pitanje? Pišite nam — javljamo se u najkraćem roku.",
      intro:
        "Recite nam nešto o projektu: koji datum, koja vrsta snimanja i što vam je najvažnije da zabilježimo.",
      name: "Ime i prezime",
      email: "E-mail",
      phone: "Telefon",
      phoneOptional: "(nije obavezno)",
      service: "Vrsta usluge",
      message: "Vaša poruka",
      submit: "Pošalji",
      sending: "Šaljem…",
      honeypot: "Ne ispunjavajte ovo polje:",
      successEyebrow: "Poslano",
      successTitle: "Poruka je poslana",
      successBody: "Hvala na upitu — javljamo se u najkraćem mogućem roku.",
      successAgain: "Pošalji novu poruku",
      errorBody: "Slanje trenutno nije uspjelo. Pišite nam izravno na",
      serviceLabels: [
        "Događanje / konferencija",
        "Promotivni video ili reklama",
        "Glazbeni spot",
        "Dokumentarac",
        "Zračne snimke (dron)",
        "Drugo",
      ],
    },

    footer: {
      backToTop: "Natrag na vrh",
      credit: "Web izradio",
      rights: "Sva prava pridržana.",
      legal: "Videon, obrt za videoprodukciju i usluge, vl. Kristijan Stević",
    },
  },

  en: {
    meta: {
      title: "Videon — Video Production in Zagreb, Croatia",
      description:
        "Videon is a video production company in Zagreb, Croatia: event and conference filming, commercials, music videos, documentaries and drone footage. Get a quote.",
      ogLocale: "en_GB",
    },

    nav: {
      links: { usluge: "Services", portfolio: "Portfolio", "o-nama": "About", kontakt: "Contact" },
      cta: "Get a quote",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
      skip: "Skip to content",
    },

    hero: {
      lineOne: "Videon",
      tagline: "Video Production",
      headingRest: "video production in Zagreb",
      locationPrefix: "From",
      location: "Zagreb",
      scrollHint: "Scroll",
    },

    services: {
      eyebrow: "What we do",
      title: "Services",
      sub: "High-quality video services for every occasion and need — from small projects to large productions.",
      items: [
        {
          title: "Live events",
          desc: "Concerts, conferences and corporate events — captured from several angles, with no second chances and no missed shots.",
        },
        {
          title: "Production and editing",
          desc: "From the first clapperboard to the final cut — the whole process under one roof.",
        },
        {
          title: "Adverts",
          desc: "Content that carries your brand and turns viewers into clients.",
        },
        {
          title: "Music videos",
          desc: "A visual identity for your track, with a feel for rhythm and story.",
        },
        {
          title: "Documentaries",
          desc: "Deep stories told patiently, with respect for the real people in them.",
        },
        {
          title: "Aerial footage",
          desc: "A view from above that adds scale and drama to any production.",
        },
        {
          title: "Post-production",
          desc: "Colour grading, sound design and effects — the final layer that turns footage into film.",
        },
      ],
    },

    portfolio: {
      eyebrow: "Our work",
      title: "Portfolio",
      sub: "A selection of recent projects — more shots and behind the scenes on our Instagram.",
      follow: "Follow",
      more: "See everything on Instagram",
      placeholder: "Post coming soon",
      loading: "Loading",
      postLabel: "Open Instagram post",
      stats: { followers: "followers", following: "following" },
    },

    about: {
      eyebrow: "Profile",
      title: "About us",
      sub: "Who we are, how we work, and why every frame matters to us.",
      p1: "<strong>Videon</strong> is a specialist video production business providing high-quality video services for a wide range of occasions and needs. Our team of professionals uses the latest technology and creative methods to capture important moments with outstanding precision and aesthetics.",
      p2: "Whether you need filming for a corporate event, a concert, a music video, an advert, a documentary or promotional content, we are here to create flawless visuals tailored to your requirements.",
      p3: "We take pride in a careful approach to every project, taking our clients' specific wishes and goals into account. Our aim is to create distinctive films that tell a story, stir emotion and leave a lasting impression.",
      cta: "Get in touch",
    },

    contact: {
      eyebrow: "Let's talk",
      title: "Contact",
      sub: "Got a date in mind, or just a question? Drop us a line — we reply as soon as we can.",
      intro:
        "Tell us a little about the project: the date, the kind of shoot, and what matters most for us to capture.",
      name: "Full name",
      email: "Email",
      phone: "Phone",
      phoneOptional: "(optional)",
      service: "Type of service",
      message: "Your message",
      submit: "Send",
      sending: "Sending…",
      honeypot: "Do not fill in this field:",
      successEyebrow: "Sent",
      successTitle: "Message sent",
      successBody: "Thanks for your enquiry — we will get back to you as soon as possible.",
      successAgain: "Send another message",
      errorBody: "Sending failed just now. Email us directly at",
      serviceLabels: [
        "Event / conference",
        "Promo video or advert",
        "Music video",
        "Documentary",
        "Aerial footage (drone)",
        "Other",
      ],
    },

    footer: {
      backToTop: "Back to top",
      credit: "Website by",
      rights: "All rights reserved.",
      legal: "Videon, obrt za videoprodukciju i usluge, vl. Kristijan Stević",
    },
  },
};

export { SERVICE_VALUES, DEFAULT_SERVICE };
