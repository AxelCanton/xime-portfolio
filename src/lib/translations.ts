export type Language = "fr" | "en";

export type Translation = {
  nav: {
    home: string;
    projects: string;
    about: string;
    contact: string;
  };
  hero: {
    quote: string;
    titleBefore: string;
    titleName: string;
    titleAfter: string;
    available: string;
    availableSubtitle: string;
    projectsButton: string;
    cvButton: string;
  };
  band: string[];
  projects: {
    titleBefore: string;
    titleAfter: string;
    comingSoon: string;
  };
  about: {
    textBefore: string;
    textLocation: string;
    textAfter: string;
    role: string;
  };
  connect: {
    title: string;
    button: string;
  };
  footer: {
    navigationTitle: string;
    projectsTitle: string;
    contactTitle: string;
    email: string;
  };
};

export const translations: Record<Language, Translation> = {
  fr: {
    nav: {
      home: "Accueil",
      projects: "Projets",
      about: "À propos",
      contact: "Contact",
    },
    hero: {
      quote:
        "Je transforme des idées complexes en expériences digitales claires, intuitives et esthétiques.",
      titleBefore: "Je suis",
      titleName: "Xime",
      titleAfter: "UX/UI Designer",
      available: "Disponible",
      availableSubtitle: "Pour de nouvelles opportunités",
      projectsButton: "Mes projets",
      cvButton: "Mon CV",
    },
    band: [
      "Design UX/UI",
      "Design d'application",
      "Tableau de bord",
      "Maquette",
      "Recherche utilisateur",
    ],
    projects: {
      titleBefore: "Mes",
      titleAfter: "projets",
      comingSoon: "À venir",
    },
    about: {
      textBefore: "avec un background en design graphique. Basé à",
      textLocation: "Montpellier",
      textAfter: "France.",
      role: "UX/UI Designer",
    },
    connect: {
      title: "Connectons-nous !",
      button: "Envoyez-moi un message",
    },
    footer: {
      navigationTitle: "Navigation",
      projectsTitle: "Projets",
      contactTitle: "Contact",
      email: "ximenamef@gmail.com",
    },
  },
  en: {
    nav: {
      home: "Home",
      projects: "Projects",
      about: "About",
      contact: "Contact",
    },
    hero: {
      quote:
        "I turn complex ideas into clear, intuitive and beautiful digital experiences.",
      titleBefore: "I'm",
      titleName: "Xime",
      titleAfter: "UX/UI Designer",
      available: "Available",
      availableSubtitle: "For new opportunities",
      projectsButton: "My projects",
      cvButton: "My resume",
    },
    band: [
      "UX/UI Design",
      "App Design",
      "Dashboard",
      "Mockup",
      "User research",
    ],
    projects: {
      titleBefore: "My",
      titleAfter: "projects",
      comingSoon: "Coming soon",
    },
    about: {
      textBefore: "with a background in graphic design. Based in",
      textLocation: "Montpellier",
      textAfter: "France.",
      role: "UX/UI Designer",
    },
    connect: {
      title: "Let's connect!",
      button: "Send me a message",
    },
    footer: {
      navigationTitle: "Navigation",
      projectsTitle: "Projects",
      contactTitle: "Contact",
      email: "ximenamef@gmail.com",
    },
  },
};
