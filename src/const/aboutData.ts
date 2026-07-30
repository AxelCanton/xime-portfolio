import type { Language } from "@lib/translations";

export const about: Record<
  Language,
  {
    bio: string[];
    skills: string[];
    tools: string[];
    experiences: { title: string; company: string; location: string; period: string }[];
    education: { title: string; school: string; location: string; period: string }[];
  }
> = {
  fr: {
    bio: [
      "Depuis aussi longtemps que je m'en souvienne, j'ai été poussé à créer. Du gribouillage dans les marges de mes cahiers d'école à l'apprentissage autodidacte du piano, j'ai toujours été attiré par l'expression créative et savais que je voulais suivre une voie artistique.",
      "Pendant mes études supérieures, j'ai découvert le design graphique et suis rapidement tombé amoureux de sa capacité à communiquer des idées visuellement. Cette passion m'a conduit à ma première expérience professionnelle en tant que designer, où j'ai acquis une solide base en théorie des couleurs, communication visuelle, branding et design numérique.",
      "Mon intérêt pour le design UX/UI vient de mon besoin de résoudre des problèmes. Plutôt que de concevoir uniquement pour l'esthétique, j'ai commencé à imaginer des expériences fonctionnelles, intuitives et centrées sur les utilisateurs.",
      "Aujourd'hui, j'aborde le design comme l'intersection de l'empathie, de la stratégie et de la créativité afin de construire des expériences à la fois belles et utiles.",
    ],
    skills: [
      "Conception d'interface utilisateur",
      "Conception d'expérience utilisateur",
      "Wireframing et prototypage",
      "Design responsive",
      "Flux utilisateur",
      "Design visuel et branding",
      "Recherche utilisateur",
    ],
    tools: ["Figma", "Illustrator", "InDesign", "Photoshop"],
    experiences: [
      {
        title: "Designer UX/UI (CDI)",
        company: "SOLEM",
        location: "Montpellier, FR",
        period: "2024 - PRÉSENT",
      },
      {
        title: "Infographiste (Alternance)",
        company: "SOLEM",
        location: "Montpellier, FR",
        period: "2023 - 2024",
      },
      {
        title: "Responsable Marketing Digital (Alternance)",
        company: "Tysi",
        location: "Montpellier, FR",
        period: "2022 - 2023",
      },
      {
        title: "Graphiste Junior (Temps partiel)",
        company: "Newman University",
        location: "Wichita, USA",
        period: "2017 - 2019",
      },
    ],
    education: [
      {
        title: "Design UX/UI & Code",
        school: "Mamorisely",
        location: "En ligne",
        period: "2023 - PRÉSENT",
      },
      {
        title: "Master Stratégie Digitale, spécialisation Lead UX",
        school: "Digital Campus",
        location: "Montpellier, FR",
        period: "2022 - 2024",
      },
      {
        title: "Diplôme Universitaire d'Études Françaises",
        school: "Université Paul Valéry",
        location: "Montpellier, FR",
        period: "2022",
      },
      {
        title: "Licence d'Art, spécialisation Design Graphique",
        school: "Newman University",
        location: "Wichita, USA",
        period: "2015 - 2019",
      },
    ],
  },
  en: {
    bio: [
      "For as long as I can remember, I've been driven to create. From doodling in the margins of my school notebooks to teaching myself piano, I've always been drawn to creative expression and knew I wanted to follow an artistic path.",
      "During my studies, I discovered graphic design and quickly fell in love with its ability to communicate ideas visually. This passion led to my first professional experience as a designer, where I built a solid foundation in color theory, visual communication, branding, and digital design.",
      "My interest in UX/UI design comes from my need to solve problems. Rather than designing purely for aesthetics, I started imagining functional, intuitive, user-centered experiences.",
      "Today, I approach design as the intersection of empathy, strategy, and creativity, to build experiences that are both beautiful and useful.",
    ],
    skills: [
      "User interface design",
      "User experience design",
      "Wireframing and prototyping",
      "Responsive design",
      "User flows",
      "Visual design and branding",
      "User research",
    ],
    tools: ["Figma", "Illustrator", "InDesign", "Photoshop"],
    experiences: [
      {
        title: "UX/UI Designer (Full-time)",
        company: "SOLEM",
        location: "Montpellier, FR",
        period: "2024 - PRESENT",
      },
      {
        title: "Graphic Designer (Apprenticeship)",
        company: "SOLEM",
        location: "Montpellier, FR",
        period: "2023 - 2024",
      },
      {
        title: "Digital Marketing Manager (Apprenticeship)",
        company: "Tysi",
        location: "Montpellier, FR",
        period: "2022 - 2023",
      },
      {
        title: "Junior Graphic Designer (Part-time)",
        company: "Newman University",
        location: "Wichita, USA",
        period: "2017 - 2019",
      },
    ],
    education: [
      {
        title: "UX/UI Design & Code",
        school: "Mamorisely",
        location: "Online",
        period: "2023 - PRESENT",
      },
      {
        title: "Master's in Digital Strategy, Lead UX specialization",
        school: "Digital Campus",
        location: "Montpellier, FR",
        period: "2022 - 2024",
      },
      {
        title: "University Diploma in French Studies",
        school: "Université Paul Valéry",
        location: "Montpellier, FR",
        period: "2022",
      },
      {
        title: "Bachelor of Arts, Graphic Design specialization",
        school: "Newman University",
        location: "Wichita, USA",
        period: "2015 - 2019",
      },
    ],
  },
};
