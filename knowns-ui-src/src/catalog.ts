import type { CatId, Demo } from "./types";

const mods = import.meta.glob("./demos/*.tsx", { eager: true }) as Record<string, { demos?: Demo[] }>;

export const CATS: { id: CatId; label: string; hint: string }[] = [
  { id: "effects", label: "Effets", hint: "Bordures lumineuses, curseurs, parallaxe, défilements" },
  { id: "text", label: "Animations de texte", hint: "Flux de tokens, shimmer, décodage, machine à écrire" },
  { id: "actions", label: "Actions", hint: "Boutons, menus contextuels, bascules" },
  { id: "forms", label: "Formulaires", hint: "Champs, sélecteurs, calendriers, OTP, mots de passe" },
  { id: "overlays", label: "Superpositions", hint: "Menus, dialogues, tiroirs, palettes, infobulles, toasts" },
  { id: "navigation", label: "Navigation", hint: "Onglets, étapes, fil d'Ariane, pagination" },
  { id: "data", label: "Affichage de données", hint: "Graphiques, tableaux, compteurs, carrousels" },
  { id: "feedback", label: "Retours d'état", hint: "Alertes, progression, squelettes, statuts" },
  { id: "agent", label: "Agent CLI", hint: "Terminaux d'agents IA : 7 looks, 70 pièces" },
];

const order = ["effects", "text", "actions", "forms", "overlays", "navigation", "data", "feedback", "agent"];

export const DEMOS: Demo[] = Object.entries(mods)
  .flatMap(([path, m]) => (m.demos ?? []).map((d) => ({ ...d, file: d.file ?? path.replace(/^\.\/demos\//, "").replace(/\.tsx$/, "") })))
  .sort((a, b) => order.indexOf(a.cat) - order.indexOf(b.cat));

/** Listed on knowns-ui.com (free tier) but not yet published in the open-source registry. */
export const UNPUBLISHED: { slug: string; title: string; cat: string }[] = [
  { slug: "team-switcher", title: "Team Switcher", cat: "Actions" },
  { slug: "pill-picker", title: "Pill Picker", cat: "Formulaires" },
  { slug: "role-picker", title: "Role Picker", cat: "Formulaires" },
  { slug: "effort-control", title: "Effort Control", cat: "Formulaires" },
  { slug: "uploader", title: "Uploader", cat: "Formulaires" },
  { slug: "emoji-picker", title: "Emoji Picker", cat: "Formulaires" },
  { slug: "card-input", title: "Card Input", cat: "Formulaires" },
  { slug: "issue-chip", title: "Issue Chip", cat: "Données" },
  { slug: "related-links", title: "Related Links", cat: "Données" },
  { slug: "social-post", title: "Social Post", cat: "Données" },
  { slug: "resolve-entrance", title: "Resolve Entrance", cat: "Effets" },
  { slug: "pixel-wave", title: "Pixel Wave", cat: "Effets" },
  { slug: "scroll-stage", title: "Scroll Stage", cat: "Effets" },
];
