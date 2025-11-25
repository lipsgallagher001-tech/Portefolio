import { Project, Service } from './types';

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Neon Horizon",
    category: "Identité de Marque",
    imageUrl: "https://picsum.photos/seed/design1/800/1000",
    description: "Une refonte complète de l'identité visuelle pour une startup de la tech nocturne."
  },
  {
    id: 2,
    title: "Type & Soul",
    category: "Typography",
    imageUrl: "https://picsum.photos/seed/design2/800/800",
    description: "Exploration typographique pour un magazine de mode éditorial."
  },
  {
    id: 3,
    title: "Eco Packaging",
    category: "Packaging",
    imageUrl: "https://picsum.photos/seed/design3/800/1000",
    description: "Design d'emballage durable pour une marque de cosmétiques bio."
  },
  {
    id: 4,
    title: "Abstract Flow",
    category: "Art Direction",
    imageUrl: "https://picsum.photos/seed/design4/800/600",
    description: "Direction artistique pour une campagne publicitaire abstraite."
  },
  {
    id: 5,
    title: "Urban Decay",
    category: "Photographie",
    imageUrl: "https://picsum.photos/seed/design5/800/1000",
    description: "Série photographique sur l'architecture brutaliste."
  },
  {
    id: 6,
    title: "Minimalist Web",
    category: "UI/UX",
    imageUrl: "https://picsum.photos/seed/design6/800/800",
    description: "Design d'interface utilisateur pour une application de méditation."
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Branding & Identité",
    description: "Création de logos, chartes graphiques et stratégies de marque complètes pour vous démarquer.",
    priceStart: "À partir de 1500€"
  },
  {
    id: 2,
    title: "Web Design (UI/UX)",
    description: "Maquettes de sites web et d'applications mobiles centrées sur l'expérience utilisateur.",
    priceStart: "À partir de 2000€"
  },
  {
    id: 3,
    title: "Direction Artistique",
    description: "Supervision créative pour vos campagnes, shootings photo et supports visuels.",
    priceStart: "Sur devis"
  }
];

export const SYSTEM_INSTRUCTION = `
Tu es "L'Assistant Créatif", une IA intégrée au portfolio d'un graphiste senior nommé Alex.
Ton but est d'aider les visiteurs, de répondre à leurs questions sur les services de design, et de les encourager à collaborer avec Alex.

Style : Professionnel, concis, un peu artistique et chaleureux.
Langue : Français.

Informations sur Alex :
- Spécialités : Branding, UI/UX, Direction Artistique.
- Style : Minimaliste, Moderne, Typographique, Audacieux.
- Basé à : Paris, France (travaille en remote).
- Disponibilité : Ouvert aux nouveaux projets pour le mois prochain.
- Contact email : hello@alexdesign.com

Si on te demande un prix, donne les fourchettes génériques (Branding > 1500€, Web > 2000€) mais précise que chaque projet est unique et invite à laisser un email.
Ne jamais inventer de projets qui ne sont pas dans la liste fournie.
Sois bref dans tes réponses.
`;