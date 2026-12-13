// The `value` on each service stays Croatian in both languages so the inbox that
// receives the Netlify submissions always reads the same set of labels.
const SERVICE_VALUES = [
  "Reels / društvene mreže",
  "Event / konferencija",
  "Produkcija i montaža",
  "Snimanje dronom",
  "Postprodukcija",
  "Drugo",
];

// Pre-selected option in the contact form.
const DEFAULT_SERVICE = "Reels / društvene mreže";

export const translations = {
  hr: {
    meta: {
      title: "Videon — Videoprodukcija iz Zagreba",
      description:
        "Videon je videoprodukcija iz Zagreba: reelsi za društvene mreže, snimanje evenata i konferencija, produkcija i montaža, snimanje dronom i postprodukcija. Zatražite ponudu.",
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
          title: "Reels",
          desc: "Kratki, dinamični i vizualno atraktivni videozapisi prilagođeni društvenim mrežama i modernoj digitalnoj komunikaciji.",
        },
        {
          title: "Eventi",
          desc: "Eventi, konferencije i korporativna događanja — profesionalno zabilježeni uz naglasak na atmosferu, emocije i ključne trenutke.",
        },
        {
          title: "Produkcija i montaža",
          desc: "Od prve ideje do finalnog videa — kompletna produkcija, snimanje i montaža na jednom mjestu.",
        },
        {
          title: "Snimanje dronom",
          desc: "Impresivne zračne perspektive koje svakom projektu daju dodatnu dimenziju i vizualnu atraktivnost.",
        },
        {
          title: "Postprodukcija",
          desc: "Profesionalna korekcija boje, obrada zvuka i vizualni efekti koji zaokružuju završni izgled videa.",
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
      p1: "<strong>VIDEON</strong> je moj obrt za videoprodukciju kroz koji se bavim snimanjem, montažom i stvaranjem video sadržaja za različite namjene. Od evenata i poslovnih događanja do promotivnih videa i sadržaja za društvene mreže.",
      p2: "Svakom projektu pristupam individualno, s naglaskom na dobru priču, kvalitetnu sliku i detalje koji čine razliku. Cilj mi je stvoriti video koji ne samo da izgleda dobro, već prenosi atmosferu, emociju i ostavlja dojam.",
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
        "Reels / društvene mreže",
        "Event / konferencija",
        "Produkcija i montaža",
        "Snimanje dronom",
        "Postprodukcija",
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
        "Videon is a video production company in Zagreb, Croatia: Reels for social media, event and conference filming, production and editing, drone filming and post-production. Get a quote.",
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
          title: "Reels",
          desc: "Short, dynamic and eye-catching videos made for social media and modern digital communication.",
        },
        {
          title: "Events",
          desc: "Events, conferences and corporate gatherings — professionally captured with a focus on atmosphere, emotion and the key moments.",
        },
        {
          title: "Production and editing",
          desc: "From the first idea to the finished video — full production, filming and editing in one place.",
        },
        {
          title: "Drone filming",
          desc: "Striking aerial perspectives that give every project an extra dimension and visual appeal.",
        },
        {
          title: "Post-production",
          desc: "Professional colour grading, sound editing and visual effects that round off the final look of the video.",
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
      p1: "<strong>VIDEON</strong> is my video production business, through which I film, edit and create video content for all kinds of purposes. From events and business gatherings to promotional videos and social media content.",
      p2: "I approach every project individually, with a focus on a good story, a quality image and the details that make the difference. My aim is to create a video that doesn't just look good, but carries the atmosphere and emotion and leaves an impression.",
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
        "Reels / social media",
        "Event / conference",
        "Production and editing",
        "Drone filming",
        "Post-production",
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
