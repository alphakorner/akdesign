var e=`import { useState } from "react";
import { Sparkles, Zap, Shield, Rocket } from "lucide-react";
import { ShineBorder, SHINE_AGENTS } from "@/registry/knowns/ui/knowns/shine-border";
import { CustomCursor } from "@/registry/knowns/ui/knowns/custom-cursor";
import { ParallaxCard } from "@/registry/knowns/ui/knowns/parallax-card";
import { FanStack } from "@/registry/knowns/ui/knowns/fan-stack";
import { Marquee } from "@/registry/knowns/ui/knowns/marquee/marquee";
import { Button } from "@/registry/knowns/ui/knowns/button";
import { Badge } from "@/registry/knowns/ui/knowns/badge";
import { TokenStream } from "@/registry/knowns/ui/knowns/text-animation/token-stream";
import { ShimmerText } from "@/registry/knowns/ui/knowns/text-animation/shimmer-text";
import { GradientText } from "@/registry/knowns/ui/knowns/text-animation/gradient-text";
import { DecodeText } from "@/registry/knowns/ui/knowns/text-animation/decode-text";
import { WordRotate } from "@/registry/knowns/ui/knowns/text-animation/word-rotate";
import { NumberTicker } from "@/registry/knowns/ui/knowns/text-animation/number-ticker";
import { Typewriter } from "@/registry/knowns/ui/knowns/text-animation/typewriter";
import { brandMark } from "@/registry/knowns/lib/knowns/icons/tool-icons";
import { modelIcon } from "@/registry/knowns/lib/knowns/icons/model-icons";
import { v, type Demo } from "../types";

function ShineContinuous() {
  return (
    <div className="relative w-72 rounded-2xl border border-border bg-card p-5">
      <ShineBorder mode="continuous" width={2} />
      <Badge tone="accent" variant="solid">Recommandé</Badge>
      <p className="mt-3 text-lg font-semibold">Pro</p>
      <p className="text-sm text-muted-foreground">Domaine, analytics et support prioritaire.</p>
      <p className="mt-4 text-3xl font-semibold">19 €<span className="text-sm font-normal text-muted-foreground">/mois</span></p>
    </div>
  );
}

function ShineHover() {
  return (
    <button type="button" className="relative rounded-xl border border-border bg-card px-6 py-4 text-left">
      <ShineBorder mode="hover" />
      <span className="flex items-center gap-2 font-medium"><Sparkles className="size-4" /> Survolez-moi</span>
      <span className="text-sm text-muted-foreground">Le reflet tourne au survol et au focus.</span>
    </button>
  );
}

function ShineAgents() {
  return (
    <div className="relative w-80 rounded-2xl border border-border bg-card p-5">
      <ShineBorder mode="continuous" colors={SHINE_AGENTS} width={3} duration={4} arc={160} />
      <p className="flex items-center gap-2 font-semibold"><Zap className="size-4" /> Agent en cours</p>
      <p className="mt-1 text-sm text-muted-foreground">Bordure multicolore, 3 px, un tour en 4 s.</p>
    </div>
  );
}

function ShineOnce() {
  const [k, setK] = useState(0);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative w-72 rounded-2xl border border-border bg-card p-5 text-sm">
        <ShineBorder mode="once" replayKey={k} width={2} />
        Un seul passage, pour signaler un changement.
      </div>
      <Button size="sm" variant="secondary" onClick={() => setK((x) => x + 1)}>Rejouer</Button>
    </div>
  );
}

function CursorArrow() {
  return (
    <CustomCursor label="Brice" className="grid h-56 w-full place-items-center rounded-xl border border-dashed border-border">
      <div className="flex gap-3">
        <Button data-cursor-label="Publier">Publier</Button>
        <Button variant="secondary" data-cursor-label="Aperçu">Aperçu</Button>
      </div>
    </CustomCursor>
  );
}

function CursorDot() {
  return (
    <CustomCursor variant="dot" className="grid h-56 w-full grid-cols-3 gap-3 rounded-xl p-3">
      {["Voir", "Ouvrir", "Lire"].map((l, i) => (
        <div key={l} data-cursor-label={l} className={\`rounded-lg bg-gradient-to-br \${["from-orange-400 to-red-500", "from-indigo-400 to-violet-500", "from-emerald-400 to-teal-500"][i]}\`} />
      ))}
    </CustomCursor>
  );
}

function CursorCrosshair() {
  return (
    <CustomCursor variant="crosshair" color="#f58b4e" className="h-56 w-full rounded-xl border border-border bg-muted/30">
      <p className="p-4 text-sm text-muted-foreground">Coordonnées en direct.</p>
    </CustomCursor>
  );
}

function ParallaxPlain() {
  return (
    <ParallaxCard className="w-80" grain>
      <Rocket className="size-6" />
      <p className="mt-4 text-xl font-semibold">Lancez plus vite</p>
      <p className="mt-1 text-sm text-muted-foreground">La carte penche à l'opposé du pointeur, le contenu bouge plus loin.</p>
    </ParallaxCard>
  );
}

function ParallaxAccent() {
  return (
    <ParallaxCard tone="accent" tint="#e85a2b" depth={18} className="w-full max-w-lg" media={<div className="h-44 w-64 rounded-xl border border-white/20 bg-gradient-to-br from-white/30 to-white/5 shadow-2xl" />}>
      <Shield className="size-6" />
      <p className="mt-4 text-xl font-semibold">Sécurité incluse</p>
      <p className="mt-1 max-w-[14rem] text-sm opacity-80">Un visuel qui déborde du bord droit.</p>
    </ParallaxCard>
  );
}

function ParallaxMuted() {
  return (
    <ParallaxCard tone="muted" className="w-80" scale={1.04}>
      <p className="text-xl font-semibold">Fond discret</p>
      <p className="mt-1 text-sm text-muted-foreground">Ton « muted », zoom 104 % au survol.</p>
    </ParallaxCard>
  );
}

function fanCards() {
  return ["from-orange-400 to-red-600", "from-indigo-400 to-violet-600", "from-emerald-400 to-teal-600", "from-sky-400 to-blue-600", "from-pink-400 to-rose-600"].map((g, i) => (
    <div key={g} className={\`flex h-full w-full items-end rounded-2xl bg-gradient-to-br \${g} p-3 text-sm font-semibold text-white\`}>Projet {i + 1}</div>
  ));
}

function FanHover() {
  return <FanStack label="Projets">{fanCards()}</FanStack>;
}

function FanWide() {
  return <FanStack label="Projets" spread={60} gap={64} className="h-48 w-36">{fanCards()}</FanStack>;
}

function FanControlled() {
  const [open, setOpen] = useState(true);
  return (
    <div className="flex flex-col items-center gap-6">
      <FanStack open={open} onOpenChange={setOpen} label="Cartes">{fanCards().slice(0, 3)}</FanStack>
      <Button size="sm" variant="secondary" onClick={() => setOpen((o) => !o)}>{open ? "Ranger" : "Déployer"}</Button>
    </div>
  );
}

const logos = ["React", "Vite", "Tailwind", "Next.js", "Vercel", "shadcn", "OpenAI", "Claude"];

function MarqueeLogos() {
  return (
    <div className="w-full">
      <Marquee label="Technologies" gap={48}>
        {logos.map((l) => (
          <span key={l} className="flex items-center gap-2 text-lg font-semibold text-muted-foreground">
            <span className="size-5">{brandMark(l)}</span>
            {l}
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function MarqueeTwoRows() {
  const quotes = ["Site livré en 10 jours", "Animations bluffantes", "SEO au top", "Support réactif", "Design unique", "Prix honnête"];
  return (
    <div className="flex w-full flex-col gap-3">
      <Marquee speed="slow" controls={false}>{quotes.map((q) => <span key={q} className="rounded-full border border-border bg-card px-4 py-2 text-sm">★ {q}</span>)}</Marquee>
      <Marquee speed="slow" reverse controls={false}>{quotes.map((q) => <span key={q} className="rounded-full border border-border bg-card px-4 py-2 text-sm">★ {q}</span>)}</Marquee>
    </div>
  );
}

function MarqueeVertical() {
  return (
    <div className="grid h-64 w-full grid-cols-3 gap-3">
      {[false, true, false].map((rev, c) => (
        <Marquee key={c} vertical reverse={rev} speed={c === 1 ? "slow" : "normal"} controls={false} className="h-64" gap={12}>
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-xl border border-border bg-gradient-to-br from-muted to-card p-3 text-xs text-muted-foreground">Avis {c * 4 + i}</div>
          ))}
        </Marquee>
      ))}
    </div>
  );
}

function TokenStreamDemo() {
  return (
    <p className="max-w-md text-base leading-relaxed">
      <TokenStream loop={2500} text="Voici une landing page animée : un hero avec un titre en serif italique, un dégradé orange, des cartes qui apparaissent au scroll et un pied de page minimal." />
    </p>
  );
}

function TokenStreamFast() {
  return (
    <p className="max-w-md font-mono text-sm leading-relaxed text-muted-foreground">
      <TokenStream speed={80} loop={1800} text="npm run build → vite v8 · 412 modules transformés · dist/index.html 1,2 kB · ✓ construit en 1,84 s" />
    </p>
  );
}

function ShimmerWave() {
  return <ShimmerText text="Réflexion en cours…" className="text-2xl font-medium" />;
}

function ShimmerSweep() {
  return <ShimmerText text="Génération du site…" variant="sweep" duration={2.4} className="text-2xl font-medium" />;
}

function ShimmerPill() {
  return <ShimmerText text="Nouveau : effets Knowns UI →" pill />;
}

function GradientEnter() {
  return <GradientText className="text-5xl font-semibold tracking-tight">Alpha Korner</GradientText>;
}

function GradientLoop() {
  return <GradientText motion="loop" speed={5} colors={["#f58b4e", "#d9351f", "#fdc68a", "#f58b4e"]} className="text-5xl font-semibold tracking-tight">Studio créatif</GradientText>;
}

function GradientPill() {
  return <GradientText pill motion="hover">Nouveau : 154 effets ✨</GradientText>;
}

function DecodeAlnum() {
  return <DecodeText text="ACCÈS AUTORISÉ" loop={3500} className="text-3xl font-semibold tracking-widest" />;
}

function DecodeHex() {
  return <DecodeText text="0x7F3A·9C21·E4B8" charset="hex" mono loop={3000} className="text-2xl" />;
}

function DecodeBinary() {
  return <DecodeText text="ALPHA KORNER" charset="binary" mono duration={1800} loop={4000} className="text-2xl" />;
}

function WordRise() {
  return (
    <h2 className="text-4xl font-semibold tracking-tight">
      On <WordRotate words={["conçoit", "code", "anime", "lance"]} wordClassName="text-orange-500" /> votre site.
    </h2>
  );
}

function WordMorph() {
  return (
    <h2 className="text-center text-4xl font-semibold tracking-tight">
      Des sites <WordRotate words={["rapides", "beaux", "uniques"]} transition="morph" align="center" interval={1800} />
    </h2>
  );
}

function TickerDemo() {
  const [n, setN] = useState(1284);
  return (
    <div className="flex flex-col items-center gap-4">
      <NumberTicker value={n} from={0} locale="fr-FR" className="text-5xl font-semibold tabular-nums" suffix=" tokens" />
      <Button size="sm" variant="secondary" onClick={() => setN((x) => x + Math.round(Math.random() * 5000))}>Ajouter</Button>
    </div>
  );
}

function TickerCurrency() {
  const [n, setN] = useState(0.42);
  return (
    <button type="button" onClick={() => setN((x) => +(x + Math.random()).toFixed(2))} className="text-4xl font-semibold">
      <NumberTicker value={n} format={{ style: "currency", currency: "EUR" }} locale="fr-FR" duration={1200} />
    </button>
  );
}

function TypewriterPhrases() {
  return (
    <p className="text-3xl font-semibold tracking-tight">
      Je crée des <Typewriter phrases={["sites vitrines", "boutiques", "apps web", "dashboards"]} className="text-orange-500" />
    </p>
  );
}

function TypewriterScript() {
  return (
    <p className="font-mono text-2xl">
      <Typewriter script={["Bonjuor", { pause: 400 }, { back: 3 }, "our Strasbourg !", { pause: 1200 }, { clear: true }]} loop />
    </p>
  );
}

function TypewriterAgent() {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 text-sm">
      <span className="size-5">{modelIcon("claude")}</span>
      <Typewriter phrases={["Je lis vos maquettes…", "J'écris le CSS…", "Je teste sur mobile…"]} typeSpeed={35} hold={1100} />
    </div>
  );
}

export const demos: Demo[] = [
  { slug: "shine-border", title: "Shine Border", item: "shine-border", cat: "effects", desc: "Un reflet qui fait le tour de la bordure, 100 % CSS (@property + conic-gradient masqué) : continu, au survol ou une fois.", variants: [v("Continu", ShineContinuous), v("Survol", ShineHover), v("Multicolore", ShineAgents), v("Une fois", ShineOnce)], h: 260 },
  { slug: "custom-cursor", title: "Custom Cursor", item: "custom-cursor", cat: "effects", desc: "Curseur dessiné dans une zone : flèche avec pastille de nom, point qui grossit en étiquette, ou viseur avec coordonnées, sur ressort.", variants: [v("Flèche + nom", CursorArrow), v("Point → étiquette", CursorDot), v("Viseur", CursorCrosshair)], h: 260 },
  { slug: "parallax-card", title: "Parallax Card", item: "parallax-card", cat: "effects", desc: "Carte qui s'incline loin du pointeur : la surface glisse et grossit, le contenu et le visuel bougent plus loin pour la profondeur.", variants: [v("Grain", ParallaxPlain), v("Accent + visuel", ParallaxAccent), v("Discrète", ParallaxMuted)], h: 280 },
  { slug: "fan-stack", title: "Fan Stack", item: "fan-stack", cat: "effects", desc: "Pile de cartes qui s'ouvre en éventail au survol ou au focus et se range en partant, avec un léger décalage.", variants: [v("Survol", FanHover), v("Large", FanWide), v("Contrôlé", FanControlled)], h: 320 },
  { slug: "marquee", title: "Marquee", item: "marquee", cat: "effects", desc: "Défilement infini sans couture, horizontal ou vertical, bords fondus, bouton Pause (WCAG), pause au survol et hors écran.", variants: [v("Logos", MarqueeLogos), v("Deux sens", MarqueeTwoRows), v("Colonnes", MarqueeVertical)], h: 300, wide: true },
  { slug: "token-stream", title: "Token Stream", item: "token-stream", cat: "text", desc: "Texte qui arrive token par token avec un curseur, comme la réponse d'un modèle.", variants: [v("Réponse", TokenStreamDemo), v("Terminal rapide", TokenStreamFast)] },
  { slug: "shimmer-text", title: "Shimmer Text", item: "shimmer-text", cat: "text", desc: "Bande lumineuse qui traverse les libellés « en cours » : vague lettre par lettre ou balayage.", variants: [v("Vague", ShimmerWave), v("Balayage", ShimmerSweep), v("Pilule", ShimmerPill)] },
  { slug: "gradient-text", title: "Gradient Text", item: "gradient-text", cat: "text", desc: "Texte rempli d'un dégradé qui coule lentement, avec une pilule à bordure assortie.", variants: [v("Entrée", GradientEnter), v("Boucle AK", GradientLoop), v("Pilule", GradientPill)] },
  { slug: "decode-text", title: "Decode Text", item: "decode-text", cat: "text", desc: "Texte qui émerge du bruit jusqu'à sa valeur finale, sans décalage de mise en page.", variants: [v("Alphanumérique", DecodeAlnum), v("Hexadécimal", DecodeHex), v("Binaire", DecodeBinary)] },
  { slug: "word-rotate", title: "Word Rotate", item: "word-rotate", cat: "text", desc: "Un mot du titre qui change sur place en gardant sa largeur : montée ou fondu flouté.", variants: [v("Montée", WordRise), v("Morph", WordMorph)] },
  { slug: "number-ticker", title: "Number Ticker", item: "number-ticker", cat: "text", desc: "Chiffres qui roulent jusqu'à la nouvelle valeur : coûts, tokens, métriques en direct.", variants: [v("Tokens", TickerDemo), v("Euros (cliquez)", TickerCurrency)] },
  { slug: "typewriter", title: "Typewriter", item: "typewriter", cat: "text", desc: "Tape, se trompe, efface et retape ; ou fait défiler des phrases.", variants: [v("Phrases", TypewriterPhrases), v("Faute de frappe", TypewriterScript), v("Agent", TypewriterAgent)] },
];
`;export{e as default};