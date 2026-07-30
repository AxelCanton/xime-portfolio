import type { TagColor } from "@components/Tag";
import type { Language } from "@lib/translations";

export type Project = {
  image?: string;
  title: string;
  year: string;
  description: string;
  tags: { text: string; color: TagColor }[];
  href?: string;
  comingSoon?: boolean;
};

export const PROJECTS: Record<Language, Project[]> = {
  fr: [
    {
      image: "/images/projects/design-system.webp",
      title: "SOLEM - Design System",
      year: "2024",
      description:
        "J'ai construit un système de design évolutif à partir de zéro pour la plateforme web de la marque Solem Irrigation.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "Tokens", color: "pink" },
        { text: "Web", color: "red" },
      ],
      href: "/projects/solem-design-system",
    },
    {
      image: "/images/projects/onboarding.webp",
      title: "SOLEM - Onboarding",
      year: "2026",
      description:
        "J'ai conçu une expérience d'onboarding personnalisée qui s'adapte aux besoins des utilisateurs dès le premier lancement.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "Feature", color: "blue" },
        { text: "App", color: "red" },
      ],
      href: "/projects/solem-onboarding",
    },
    {
      title: "SOLEM - Prog. Visuelle",
      year: "2025",
      description:
        "J'ai introduit une fonctionnalité qui permet aux utilisateurs de créer et de modifier des fenêtres d'irrigation directement depuis le graphique « Résumé ».",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "Feature", color: "blue" },
        { text: "Web", color: "red" },
      ],
      comingSoon: true,
    },
    {
      title: "Indygo - Refonte",
      year: "2025",
      description:
        "Une refonte complète de la plateforme MyIndygo, correspondant à l'apparence des nouvelles directives de branding et de l'application mobile existante.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "Dashboard", color: "pink" },
        { text: "Web", color: "red" },
      ],
      comingSoon: true,
    },
    {
      title: "Aantaj - E-commerce",
      year: "2024",
      description:
        "Une plateforme de commerce électronique pour une marque de kombucha, axée sur la découverte intuitive des produits et l'achat en ligne.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "e-commerce", color: "pink" },
        { text: "Web", color: "red" },
      ],
      comingSoon: true,
    },
  ],
  en: [
    {
      image: "/images/projects/design-system.webp",
      title: "SOLEM - Design System",
      year: "2024",
      description:
        "I built a scalable design system from the ground up for the Solem Irrigation brand's web platform.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "Tokens", color: "pink" },
        { text: "Web", color: "red" },
      ],
      href: "/projects/solem-design-system",
    },
    {
      image: "/images/projects/onboarding.webp",
      title: "SOLEM - Onboarding",
      year: "2026",
      description:
        "I designed a personalized onboarding experience that adapts to users' needs from the very first launch.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "Feature", color: "blue" },
        { text: "App", color: "red" },
      ],
      href: "/projects/solem-onboarding",
    },
    {
      title: "SOLEM - Visual Programming",
      year: "2025",
      description:
        "I introduced a feature that lets users create and edit irrigation windows directly from the 'Summary' chart.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "Feature", color: "blue" },
        { text: "Web", color: "red" },
      ],
      comingSoon: true,
    },
    {
      title: "Indygo - Redesign",
      year: "2025",
      description:
        "A complete redesign of the MyIndygo platform, aligned with the new branding guidelines and the existing mobile app.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "Dashboard", color: "pink" },
        { text: "Web", color: "red" },
      ],
      comingSoon: true,
    },
    {
      title: "Aantaj - E-commerce",
      year: "2024",
      description:
        "An e-commerce platform for a kombucha brand, focused on intuitive product discovery and online purchase.",
      tags: [
        { text: "UI Design", color: "yellow" },
        { text: "UX Design", color: "green" },
        { text: "e-commerce", color: "pink" },
        { text: "Web", color: "red" },
      ],
      comingSoon: true,
    },
  ],
};
