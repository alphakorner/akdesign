var e=`import { useEffect, useState } from "react";
import { Inbox, Plus, GripVertical, User, Tag as TagIcon, CircleDot, Sparkles } from "lucide-react";
import { Avatar, AvatarGroup, AvatarLabel } from "@/registry/knowns/ui/knowns/avatar";
import { HeadingMarkGroup, HeadingMark, HeadingMarkCycle } from "@/registry/knowns/ui/knowns/heading-mark";
import { MarkedHeading } from "@/registry/knowns/ui/knowns/marked-heading";
import { CommentItem, CommentThread, CommentComposer } from "@/registry/knowns/ui/knowns/comment/comment";
import { DataTable } from "@/registry/knowns/ui/knowns/data-table/data-table";
import { FilterChips } from "@/registry/knowns/ui/knowns/filter-chips";
import { Chart } from "@/registry/knowns/ui/knowns/chart/chart";
import { Sparkline } from "@/registry/knowns/ui/knowns/chart/sparkline";
import { UptimeBar } from "@/registry/knowns/ui/knowns/uptime-bar/uptime-bar";
import { Heatmap } from "@/registry/knowns/ui/knowns/heatmap/heatmap";
import { TimelineScrubber } from "@/registry/knowns/ui/knowns/timeline-scrubber/timeline-scrubber";
import { AnimatedNumber } from "@/registry/knowns/ui/knowns/animated-number";
import { Countdown } from "@/registry/knowns/ui/knowns/countdown/countdown";
import { Sortable, SortableHandle } from "@/registry/knowns/ui/knowns/sortable/sortable";
import { Carousel } from "@/registry/knowns/ui/knowns/carousel/carousel";
import { Empty } from "@/registry/knowns/ui/knowns/empty";
import { Badge, BadgeGroup } from "@/registry/knowns/ui/knowns/badge";
import { Tag, TagGroup } from "@/registry/knowns/ui/knowns/tag";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/registry/knowns/ui/knowns/card";
import { Kbd } from "@/registry/knowns/ui/knowns/kbd";
import { PriorityBars } from "@/registry/knowns/ui/knowns/priority-bars";
import { CodeBlock } from "@/registry/knowns/ui/knowns/code-block/code-block";
import { Separator } from "@/registry/knowns/ui/knowns/separator";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/registry/knowns/ui/knowns/resizable";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/registry/knowns/ui/knowns/accordion";
import { Button } from "@/registry/knowns/ui/knowns/button";
import { modelIcon } from "@/registry/knowns/lib/knowns/icons/model-icons";
import { brandMark } from "@/registry/knowns/lib/knowns/icons/tool-icons";
import { v, type Demo } from "../types";

function AvatarSizes() {
  return (
    <div className="flex items-end gap-3">
      {(["xs", "sm", "md", "lg", "xl", "2xl"] as const).map((s, i) => (
        <Avatar key={s} size={s} label={["Noor Haddad", "Inès Martin", "Léo Bernard", "Sam Keller", "Brice Jacotet", "Alpha Korner"][i]} status={(["online", "busy", "away", "offline", undefined, undefined] as const)[i]} verified={i === 5} />
      ))}
    </div>
  );
}

function AvatarGroupDemo() {
  return (
    <div className="flex flex-col items-center gap-5">
      <AvatarGroup max={4} onAdd={() => {}} addLabel="Inviter">
        {["Noor Haddad", "Inès Martin", "Léo Bernard", "Sam Keller", "Mara Lind", "Yuki Sato"].map((n) => <Avatar key={n} label={n} />)}
      </AvatarGroup>
      <AvatarLabel label="Brice Jacotet" description="brice@alpha-korner.com" status="online" />
    </div>
  );
}

function AvatarAgents() {
  return (
    <div className="flex items-center gap-3">
      <Avatar label="Claude" icon={modelIcon("claude")} shape="square" size="lg" />
      <Avatar label="GPT" icon={modelIcon("openai")} shape="square" size="lg" />
      <Avatar label="Gemini" icon={modelIcon("gemini")} shape="square" size="lg" />
      <Avatar label="Mistral" icon={modelIcon("mistral")} shape="square" size="lg" badge={modelIcon("mistral")} />
    </div>
  );
}

const marks = [
  { icon: modelIcon("claude"), label: "Claude" },
  { icon: modelIcon("openai"), label: "ChatGPT" },
  { icon: modelIcon("gemini"), label: "Gemini" },
  { icon: modelIcon("mistral"), label: "Mistral" },
];

function HeadingMarkRow() {
  return (
    <h2 className="max-w-lg text-center text-3xl font-semibold tracking-tight text-balance">
      Branchez <HeadingMarkGroup marks={marks} join="or" reveal /> à votre site en une ligne.
    </h2>
  );
}

function HeadingMarkHand() {
  return (
    <h2 className="max-w-lg text-center text-3xl font-semibold tracking-tight text-balance">
      Livré avec <HeadingMarkGroup marks={[{ icon: brandMark("react"), label: "React" }, { icon: brandMark("tailwind"), label: "Tailwind" }, { icon: brandMark("vite"), label: "Vite" }]} variant="hand" tile="soft" /> prêts à l'emploi
    </h2>
  );
}

function HeadingMarkCycleDemo() {
  return (
    <h2 className="text-center text-3xl font-semibold tracking-tight">
      Écrivez avec <HeadingMarkCycle marks={marks} /> <HeadingMark icon={brandMark("next.js")} label="Next.js" tile="glass" />
    </h2>
  );
}

function MarkedSelect() {
  return <MarkedHeading className="text-center text-4xl font-semibold tracking-tight sm:text-5xl" reveal="load">{"Des sites [qui convertissent]{select} et qui [restent rapides]{highlight}"}</MarkedHeading>;
}

function MarkedScribble() {
  return <MarkedHeading className="text-center text-4xl font-semibold tracking-tight sm:text-5xl" reveal="load" note="fait main !" noteCorner="top-right">{"Un design [unique]{circle} pour une marque [mémorable]{scribble}"}</MarkedHeading>;
}

function MarkedAccent() {
  return <MarkedHeading className="text-center text-4xl font-semibold tracking-tight sm:text-5xl" reveal="load">{"Créez, [lancez]{accent}, recommencez."}</MarkedHeading>;
}

const team = [
  { id: "bj", name: "Brice Jacotet", role: "Fondateur" },
  { id: "im", name: "Inès Martin", role: "Design" },
  { id: "ai", name: "Assistant", kind: "agent" as const, icon: modelIcon("claude"), role: "Agent" },
];

function CommentSingle() {
  return (
    <div className="w-full max-w-md">
      <CommentItem
        me="bj"
        comment={{ id: "c1", author: team[1], time: "10:42", body: "@[Brice Jacotet](bj) le hero est validé ! On garde l'animation du titre, voir [la maquette](https://figma.com).", reactions: [{ emoji: "🔥", count: 3, mine: true }, { emoji: "👍", count: 1 }] }}
        onReact={() => {}}
        onReply={() => {}}
      />
    </div>
  );
}

function CommentThreadDemo() {
  const [comments, setComments] = useState([
    { id: "1", author: team[0], time: "09:12", body: "On part sur un fond sombre avec le dégradé orange ?" },
    { id: "2", author: team[1], time: "09:20", body: "Oui, et les titres en Instrument Serif italique.", reactions: [{ emoji: "✨", count: 2 }] },
    { id: "3", author: team[2], time: "09:21", body: "J'ai préparé 3 variantes du hero [1]. La 2e a le meilleur contraste." },
  ]);
  return (
    <div className="w-full max-w-md">
      <CommentThread
        title="Page d'accueil · Hero"
        me="bj"
        comments={comments}
        onResolve={() => {}}
        onReply={(body) => setComments((c) => [...c, { id: String(c.length + 1), author: team[0], time: "maintenant", body }])}
      />
    </div>
  );
}

function CommentComposerDemo() {
  return (
    <div className="w-full max-w-md">
      <CommentComposer people={team} placeholder="Écrire un commentaire… tapez @ pour mentionner" submitLabel="Envoyer" onSubmit={() => {}} />
    </div>
  );
}

type Site = { id: string; name: string; client: string; status: string; visits: number; updated: string };
const sites: Site[] = [
  { id: "1", name: "Volt&Go", client: "Mobilité", status: "En ligne", visits: 18420, updated: "2026-11-30" },
  { id: "2", name: "CinéGo", client: "Cinéma", status: "En ligne", visits: 9310, updated: "2026-11-21" },
  { id: "3", name: "ZYRA", client: "Crypto", status: "Brouillon", visits: 0, updated: "2026-12-02" },
  { id: "4", name: "Alpha Wheel", client: "Jeu", status: "En ligne", visits: 4120, updated: "2026-10-15" },
  { id: "5", name: "Osiris", client: "IA", status: "Maintenance", visits: 1280, updated: "2026-11-02" },
  { id: "6", name: "Strass&Go", client: "Transport", status: "En ligne", visits: 22400, updated: "2026-11-28" },
];

function DataTableDemo() {
  return (
    <div className="w-full">
      <DataTable
        title="Sites"
        rows={sites}
        getRowId={(r) => r.id}
        selectable
        columns={[
          { id: "name", header: "Nom", accessor: "name", sortable: true },
          { id: "client", header: "Secteur", accessor: "client", sortable: true },
          { id: "status", header: "Statut", accessor: "status", cell: (r) => <Badge tone={r.status === "En ligne" ? "success" : r.status === "Brouillon" ? "neutral" : "warning"} dot>{r.status}</Badge> },
          { id: "visits", header: "Visites", accessor: "visits", align: "end", sortable: true, cell: (r) => r.visits.toLocaleString("fr-FR") },
        ]}
      />
    </div>
  );
}

function FilterChipsDemo() {
  const [value, setValue] = useState<Record<string, string[]>>({ status: ["open"] });
  return (
    <div className="w-full max-w-xl">
      <FilterChips
        aria-label="Filtres"
        addLabel="Filtrer"
        value={value}
        onChange={setValue}
        fields={[
          { id: "status", label: "Statut", icon: <CircleDot />, options: [{ value: "open", label: "Ouvert" }, { value: "progress", label: "En cours" }, { value: "done", label: "Terminé" }] },
          { id: "owner", label: "Responsable", icon: <User />, plural: "personnes", options: team.map((t) => ({ value: t.id, label: t.name })) },
          { id: "label", label: "Étiquette", icon: <TagIcon />, options: [{ value: "bug", label: "Bug" }, { value: "feat", label: "Fonctionnalité" }, { value: "design", label: "Design" }] },
        ]}
      />
      <p className="mt-4 font-mono text-xs text-muted-foreground">{JSON.stringify(value)}</p>
    </div>
  );
}

const months = ["Jan", "Fév", "Mar", "Avr", "Mai", "Juin", "Juil", "Août", "Sep", "Oct", "Nov", "Déc"];
const revenue = months.map((m, i) => ({ month: m, sites: 4 + Math.round(6 * Math.sin(i / 2) + i), apps: 2 + Math.round(i * 0.8 + 2 * Math.cos(i)) }));

function ChartLine() {
  return (
    <div className="w-full">
      <Chart type="line" smooth label="Projets livrés par mois" data={revenue} x="month" series={[{ key: "sites", label: "Sites" }, { key: "apps", label: "Applications" }]} height={220} />
    </div>
  );
}

function ChartBars() {
  return (
    <div className="w-full">
      <Chart type="bar" stacked label="Projets empilés" data={revenue.slice(0, 8)} x="month" series={[{ key: "sites", label: "Sites" }, { key: "apps", label: "Applications" }]} height={220} />
    </div>
  );
}

function ChartArea() {
  return (
    <div className="w-full">
      <Chart type="area" curve="smooth" label="Trafic" data={revenue} x="month" series={[{ key: "sites", label: "Visites" }]} height={220} />
    </div>
  );
}

function ChartDonut() {
  return <Chart type="donut" label="Répartition" center="total" data={[{ k: "Sites", v: 42 }, { k: "Apps", v: 18 }, { k: "Logos", v: 11 }, { k: "SEO", v: 7 }]} x="k" series={[{ key: "v", label: "Projets" }]} height={220} />;
}

function ChartRings() {
  return <Chart type="rings" label="Objectifs" data={[{ k: "Ventes", v: 72, goal: 100 }, { k: "Leads", v: 45, goal: 60 }, { k: "Avis", v: 18, goal: 20 }]} x="k" series={[{ key: "v", label: "Progression" }]} height={220} />;
}

function SparklineDemo() {
  return (
    <div className="flex flex-col gap-4">
      {[["Visites", [4, 6, 5, 9, 8, 12, 11, 15, 14, 18]], ["Conversions", [3, 2, 4, 3, 5, 4, 6, 5, 7, 9]]].map(([l, vals]) => (
        <div key={l as string} className="flex items-center gap-4 text-sm"><span className="w-24 text-muted-foreground">{l as string}</span><Sparkline values={vals as number[]} label={l as string} area smooth width={160} height={36} /></div>
      ))}
    </div>
  );
}

function uptimeDays() {
  const out = [];
  for (let i = 89; i >= 0; i--) {
    const d = new Date(Date.UTC(2026, 11, 6) - i * 86_400_000);
    const s = i === 12 ? "down" : i % 23 === 5 ? "degraded" : "up";
    out.push({ date: d.toISOString().slice(0, 10), status: s as "up" | "down" | "degraded", downtimeMinutes: s === "down" ? 42 : s === "degraded" ? 8 : 0, note: s === "down" ? "Panne de l'hébergeur" : undefined });
  }
  return out;
}

function UptimeDemo() {
  return (
    <div className="flex w-full flex-col gap-6">
      <UptimeBar label="Site vitrine" sublabel="alpha-korner.com" days={uptimeDays()} startLabel="Il y a 90 jours" endLabel="Aujourd'hui" />
      <UptimeBar label="API" days={uptimeDays().slice(60)} quiet size="sm" startLabel="Il y a 30 jours" endLabel="Aujourd'hui" />
    </div>
  );
}

function HeatmapDemo() {
  const rows = ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"];
  const cols = Array.from({ length: 24 }, (_, h) => String(h).padStart(2, "0"));
  const values = rows.map((_, r) => cols.map((_, c) => (r > 4 ? Math.round(Math.max(0, 6 * Math.sin((c - 8) / 4))) : Math.round(Math.max(0, 20 * Math.sin((c - 7) / 5) + r * 2)))));
  return (
    <div className="w-full">
      <Heatmap label="Visites par heure" rows={rows} columns={cols} values={values} columnLabelEvery={3} size="sm" />
    </div>
  );
}

function ScrubberDemo() {
  return (
    <div className="w-full px-4 pt-16">
      <TimelineScrubber label="Heure" min={0} max={24} step={0.25} defaultValue={14.5} tickEvery={4} formatTick={(n) => \`\${n} h\`} formatValue={(n) => \`\${Math.floor(n)} h \${String(Math.round((n % 1) * 60)).padStart(2, "0")}\`} card={(n) => <span className="rounded-lg border border-border bg-card px-2.5 py-1 text-xs font-medium shadow">{Math.floor(n)} h {String(Math.round((n % 1) * 60)).padStart(2, "0")}</span>} />
    </div>
  );
}

function AnimatedNumberDemo() {
  const [n, setN] = useState(12480);
  useEffect(() => {
    const t = setInterval(() => setN((x) => x + Math.round(Math.random() * 900 - 200)), 1600);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex flex-col items-center gap-3">
      <AnimatedNumber value={n} format={{ style: "currency", currency: "EUR", maximumFractionDigits: 0 }} locale="fr-FR" className="text-5xl font-semibold tracking-tight" />
      <AnimatedNumber value={n / 1000} format={{ maximumFractionDigits: 1 }} locale="fr-FR" suffix=" k visites" className="text-sm text-muted-foreground" />
    </div>
  );
}

function CountdownRoll() {
  return <Countdown to={new Date("2027-01-01T00:00:00")} labels={{ days: "Jours", hours: "Heures", minutes: "Min", seconds: "Sec" }} size="lg" />;
}

function CountdownFlip() {
  return <Countdown to={Date.now() + 3 * 3600_000 + 25 * 60_000} variant="flip" units={["hours", "minutes", "seconds"]} separators labels={false} size="lg" />;
}

function SortableDemo() {
  const [items, setItems] = useState(["Maquettes", "Intégration", "Animations GSAP", "SEO", "Mise en ligne"]);
  return (
    <div className="w-72">
      <Sortable value={items} onValueChange={setItems} handle>
        {(item, i) => (
          <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2.5 text-sm">
            <SortableHandle aria-label={\`Déplacer \${item}\`}><GripVertical className="size-4 text-muted-foreground" /></SortableHandle>
            <span className="w-5 text-muted-foreground">{i + 1}.</span> {item}
          </div>
        )}
      </Sortable>
    </div>
  );
}

function CarouselDemo() {
  const slides = ["from-orange-500 to-red-600", "from-indigo-500 to-violet-600", "from-emerald-500 to-teal-600", "from-sky-500 to-blue-600", "from-pink-500 to-rose-600"];
  return (
    <div className="w-full">
      <Carousel label="Réalisations" perView={1.2} perViewWide={2} dots arrows>
        {slides.map((g, i) => (
          <div key={g} className={\`grid h-40 place-items-end rounded-2xl bg-gradient-to-br \${g} p-4 text-lg font-semibold text-white\`}>Projet {i + 1}</div>
        ))}
      </Carousel>
    </div>
  );
}

function EmptyDemo() {
  return <Empty icon={<Inbox />} title="Aucun message" description="Les messages de vos clients apparaîtront ici." actions={<Button icon={<Plus />}>Nouveau message</Button>} bordered />;
}

function EmptySizes() {
  return (
    <div className="grid w-full grid-cols-2 gap-4">
      <Empty size="sm" icon={<Sparkles />} title="Rien à afficher" />
      <Empty size="sm" icon={<Inbox />} title="Boîte vide" description="Tout est traité." />
    </div>
  );
}

function BadgeDemo() {
  return (
    <div className="flex max-w-md flex-col items-center gap-3">
      <div className="flex flex-wrap justify-center gap-2">
        {(["neutral", "accent", "info", "success", "warning", "danger"] as const).map((t) => <Badge key={t} tone={t} dot>{t}</Badge>)}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        <Badge variant="solid" tone="accent">Nouveau</Badge>
        <Badge variant="outline" shape="pill">Bêta</Badge>
        <Badge icon={modelIcon("claude")}>Claude</Badge>
        <Badge onRemove={() => {}}>Retirable</Badge>
      </div>
      <BadgeGroup max={3} aria-label="Technos">
        {["React", "Tailwind", "GSAP", "Three.js", "Vite"].map((t) => <Badge key={t}>{t}</Badge>)}
      </BadgeGroup>
    </div>
  );
}

function TagDemo() {
  return (
    <div className="flex max-w-md flex-col items-center gap-4">
      <div className="flex flex-wrap justify-center gap-2">
        <Tag dot tone="success">En ligne</Tag>
        <Tag tone="warning" count={3}>À revoir</Tag>
        <Tag avatar={<Avatar label="Inès" size="xs" decorative />}>Inès</Tag>
        <Tag onRemove={() => {}}>Design</Tag>
      </div>
      <TagGroup aria-label="Centres d'intérêt" selectionMode="multiple" defaultValue={["web"]} items={[{ id: "web", label: "Web" }, { id: "mobile", label: "Mobile" }, { id: "ia", label: "IA" }, { id: "3d", label: "3D" }, { id: "seo", label: "SEO" }]} />
    </div>
  );
}

function CardDemo() {
  return (
    <Card className="w-80">
      <CardHeader>
        <CardTitle>Site vitrine</CardTitle>
        <CardDescription>Landing animée, 5 pages, SEO inclus.</CardDescription>
      </CardHeader>
      <CardContent><p className="text-3xl font-semibold">1 490 €</p></CardContent>
      <CardFooter className="gap-2"><Button className="flex-1">Commander</Button><Button variant="secondary">Détails</Button></CardFooter>
    </Card>
  );
}

function KbdDemo() {
  return (
    <div className="flex flex-col items-center gap-4 text-sm text-muted-foreground">
      <p className="flex items-center gap-1.5">Ouvrir la recherche <Kbd>⌘</Kbd><Kbd>K</Kbd></p>
      <p className="flex items-center gap-1.5">Enregistrer <Kbd>Ctrl</Kbd>+<Kbd>S</Kbd></p>
      <Button size="sm">Envoyer <Kbd size="sm" tone="inverse">↵</Kbd></Button>
    </div>
  );
}

function PriorityDemo() {
  return (
    <div className="flex flex-col gap-2.5 text-sm">
      {(["urgent", "high", "medium", "low", "none"] as const).map((p) => (
        <span key={p} className="flex items-center gap-3"><PriorityBars priority={p} label={false} />{{ urgent: "Urgente", high: "Haute", medium: "Moyenne", low: "Basse", none: "Aucune" }[p]}</span>
      ))}
    </div>
  );
}

const sample = \`import { Marquee } from "@/components/ui/knowns/marquee/marquee";

export function Logos() {
  return (
    <Marquee speed="slow" gap={48}>
      {logos.map((l) => <img key={l.src} src={l.src} alt={l.name} />)}
    </Marquee>
  );
}\`;

function CodeBlockDemo() {
  return (
    <div className="w-full">
      <CodeBlock code={sample} language="tsx" filename="components/logos.tsx" lineNumbers highlightLines="5-7" />
    </div>
  );
}

function CodeBlockBash() {
  return (
    <div className="w-full">
      <CodeBlock code={"npx shadcn@latest add https://ui.knowns.dev/r/marquee.json\\nnpm run dev"} language="bash" />
    </div>
  );
}

function SeparatorDemo() {
  return (
    <div className="w-72 text-sm">
      <p className="font-medium">Alpha Korner</p>
      <p className="text-muted-foreground">Studio web à Strasbourg</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4"><span>Sites</span><Separator orientation="vertical" /><span>Apps</span><Separator orientation="vertical" /><span>IA</span></div>
    </div>
  );
}

function ResizableDemo() {
  return (
    <div className="h-56 w-full overflow-hidden rounded-xl border border-border">
      <ResizablePanelGroup label="Éditeur">
        <ResizablePanel defaultSize={28} minSize={15} collapsible label="Fichiers"><div className="h-full p-3 text-sm text-muted-foreground">Fichiers</div></ResizablePanel>
        <ResizableHandle withGrip label="Redimensionner la barre latérale" />
        <ResizablePanel>
          <ResizablePanelGroup direction="vertical">
            <ResizablePanel defaultSize={65}><div className="h-full p-3 text-sm">Éditeur</div></ResizablePanel>
            <ResizableHandle />
            <ResizablePanel><div className="h-full p-3 text-sm text-muted-foreground">Terminal</div></ResizablePanel>
          </ResizablePanelGroup>
        </ResizablePanel>
      </ResizablePanelGroup>
    </div>
  );
}

function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="a" className="w-full max-w-md">
      <AccordionItem value="a"><AccordionTrigger>Combien coûte un site ?</AccordionTrigger><AccordionContent>À partir de 990 € pour une landing animée, devis gratuit sous 24 h.</AccordionContent></AccordionItem>
      <AccordionItem value="b"><AccordionTrigger>Quels délais ?</AccordionTrigger><AccordionContent>Deux à quatre semaines selon le nombre de pages.</AccordionContent></AccordionItem>
      <AccordionItem value="c"><AccordionTrigger>Le SEO est-il inclus ?</AccordionTrigger><AccordionContent>Oui : balises, performances, sitemap et Search Console.</AccordionContent></AccordionItem>
    </Accordion>
  );
}

function AccordionMultiple() {
  return (
    <Accordion type="multiple" defaultValue={["a", "b"]} className="w-full max-w-md">
      <AccordionItem value="a"><AccordionTrigger>Design</AccordionTrigger><AccordionContent>Maquettes Figma, charte, icônes.</AccordionContent></AccordionItem>
      <AccordionItem value="b"><AccordionTrigger>Développement</AccordionTrigger><AccordionContent>React, Tailwind, animations.</AccordionContent></AccordionItem>
      <AccordionItem value="c"><AccordionTrigger>Hébergement</AccordionTrigger><AccordionContent>GitHub Pages, Vercel ou serveur dédié.</AccordionContent></AccordionItem>
    </Accordion>
  );
}

export const demos: Demo[] = [
  { slug: "avatar", title: "Avatar", item: "avatar", cat: "data", desc: "Photo, logo ou initiales avec pastille de statut, badge et coche vérifiée ; groupe avec +N et invitation.", variants: [v("Tailles & statuts", AvatarSizes), v("Groupe", AvatarGroupDemo), v("Agents IA", AvatarAgents)] },
  { slug: "heading-mark", title: "Heading Mark", item: "heading-mark", cat: "data", desc: "Logos qui remplacent des mots dans un titre, calés sur la hauteur des capitales, en ligne, empilés ou en éventail.", variants: [v("Ligne", HeadingMarkRow), v("Éventail", HeadingMarkHand), v("Rotation", HeadingMarkCycleDemo)], h: 240 },
  { slug: "marked-heading", title: "Marked Heading", item: "marked-heading", cat: "data", desc: "Titre annoté comme par un éditeur : cadre de sélection, surligneur, encre d'accent, gribouillis et cercle dessinés.", variants: [v("Sélection", MarkedSelect), v("Gribouillis + note", MarkedScribble), v("Accent", MarkedAccent)], h: 260, wide: true },
  { slug: "comment", title: "Comment", item: "comment", cat: "data", desc: "Commentaires avec @mentions, réactions, fil qui replie les anciennes réponses, résolution et composeur.", variants: [v("Commentaire", CommentSingle), v("Fil", CommentThreadDemo), v("Composeur", CommentComposerDemo)], h: 320 },
  { slug: "data-table", title: "Data Table", item: "data-table", cat: "data", desc: "Vrai tableau HTML : tri multiple, recherche, sélection par plage, colonnes, densité et pagination.", variants: [v("Sites", DataTableDemo)], h: 420, wide: true },
  { slug: "filter-chips", title: "Filter Chips", item: "filter-chips", cat: "data", desc: "Barre de filtres contrôlée : une puce par champ avec menu multi-sélection, résumé et « tout effacer ».", variants: [v("Filtres", FilterChipsDemo)] },
  { slug: "chart", title: "Chart", item: "chart", cat: "data", desc: "Ligne, barres, aire, donut, anneaux et sparkline en SVG pur : axes, infobulle clavier, légende cliquable.", variants: [v("Ligne", ChartLine), v("Barres empilées", ChartBars), v("Aire", ChartArea), v("Donut", ChartDonut), v("Anneaux", ChartRings), v("Sparkline", SparklineDemo)], h: 320, wide: true },
  { slug: "uptime-bar", title: "Uptime Bar", item: "uptime-bar", cat: "data", desc: "Une rangée de jours par service : opérationnel, dégradé ou panne, avec pourcentage et infobulle.", variants: [v("Statut", UptimeDemo)], h: 240 },
  { slug: "heatmap", title: "Heatmap", item: "heatmap", cat: "data", desc: "Grille à deux axes (jour × heure) en CSS grid, l'accent se mélange selon la valeur.", variants: [v("Jour × heure", HeatmapDemo)], h: 300, wide: true },
  { slug: "timeline-scrubber", title: "Timeline Scrubber", item: "timeline-scrubber", cat: "data", desc: "Axe temporel avec graduations et un marqueur à glisser, une carte au-dessus qui reste dans la piste.", variants: [v("Heure", ScrubberDemo)] },
  { slug: "animated-number", title: "Animated Number", item: "animated-number", cat: "data", desc: "Nombre dont seuls les chiffres qui changent roulent comme un odomètre, formatage Intl.", variants: [v("Odomètre", AnimatedNumberDemo)] },
  { slug: "countdown", title: "Countdown", item: "countdown", cat: "data", desc: "Compte à rebours : seul le chiffre qui change bouge, en roulement ou en volet façon tableau d'aéroport.", variants: [v("Roulement", CountdownRoll), v("Volet", CountdownFlip)] },
  { slug: "sortable", title: "Sortable", item: "sortable", cat: "data", desc: "Liste réordonnable à la souris ou au clavier, poignée, annonces lecteur d'écran et atterrissage en 180 ms.", variants: [v("Poignée", SortableDemo)], h: 300 },
  { slug: "carousel", title: "Carousel", item: "carousel", cat: "data", desc: "Slides qui s'aimantent : scroll natif, flèches, clavier, points, 1 à 4 par vue.", variants: [v("Réalisations", CarouselDemo)] },
  { slug: "empty", title: "Empty", item: "empty", cat: "data", desc: "État vide : icône, titre, une phrase et l'action suivante.", variants: [v("Avec action", EmptyDemo), v("Petits", EmptySizes)], h: 260 },
  { slug: "badge", title: "Badge", item: "badge", cat: "data", desc: "Étiquettes de statut en six tons, pilule, icône, cliquables, retirables et groupe avec +N.", variants: [v("Tons & variantes", BadgeDemo)] },
  { slug: "tag", title: "Tag", item: "tag", cat: "data", desc: "Puces discrètes et TagGroup avec sélection, suppression et focus itinérant.", variants: [v("Tags", TagDemo)] },
  { slug: "card", title: "Card", item: "card", cat: "data", desc: "Surface bordée avec en-tête, contenu et pied.", variants: [v("Offre", CardDemo)], h: 280 },
  { slug: "kbd", title: "Kbd", item: "kbd", cat: "data", desc: "Touche de clavier, autonome ou dans un bouton.", variants: [v("Raccourcis", KbdDemo)] },
  { slug: "priority-bars", title: "Priority Bars", item: "priority-bars", cat: "data", desc: "Priorité en trois barres montantes ; urgente devient un carré orange avec point d'exclamation.", variants: [v("Niveaux", PriorityDemo)] },
  { slug: "code-block", title: "Code Block", item: "code-block", cat: "data", desc: "Code coloré sans dépendance : copier, nom de fichier, numéros de ligne, lignes surlignées, retour à la ligne.", variants: [v("TSX", CodeBlockDemo), v("Bash", CodeBlockBash)], h: 280 },
  { slug: "separator", title: "Separator", item: "separator", cat: "data", desc: "Fin séparateur horizontal ou vertical.", variants: [v("Séparateurs", SeparatorDemo)] },
  { slug: "resizable", title: "Resizable", item: "resizable", cat: "data", desc: "Panneaux redimensionnables au clavier et à la souris, tailles min/max, repliables, mémorisés.", variants: [v("Éditeur", ResizableDemo)], h: 260 },
  { slug: "accordion", title: "Accordion", item: "accordion", cat: "data", desc: "Sections repliables, une ou plusieurs ouvertes, parcours clavier complet.", variants: [v("FAQ", AccordionDemo), v("Multiple", AccordionMultiple)], h: 260 },
];
`;export{e as default};