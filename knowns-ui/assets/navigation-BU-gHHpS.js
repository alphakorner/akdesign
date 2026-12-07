var e=`import { useEffect, useState } from "react";
import { Home, Folder, Settings, Activity, Users, BarChart3, Code2 } from "lucide-react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/registry/knowns/ui/knowns/tabs";
import { Stepper } from "@/registry/knowns/ui/knowns/stepper";
import { Breadcrumb } from "@/registry/knowns/ui/knowns/breadcrumb";
import { Pagination } from "@/registry/knowns/ui/knowns/pagination";
import { Button } from "@/registry/knowns/ui/knowns/button";
import { Alert } from "@/registry/knowns/ui/knowns/alert";
import { Progress, ProgressCircle } from "@/registry/knowns/ui/knowns/progress";
import { Skeleton, SkeletonText, SkeletonProfile, SkeletonList, SkeletonMediaGrid, SkeletonGate } from "@/registry/knowns/ui/knowns/skeleton";
import { Spinner } from "@/registry/knowns/ui/knowns/spinner";
import { StatusDot } from "@/registry/knowns/ui/knowns/status-dot";
import { SaveState } from "@/registry/knowns/ui/knowns/save-state/save-state";
import { v, type Demo } from "../types";

function TabsUnderline() {
  return (
    <Tabs defaultValue="overview" className="w-full max-w-md">
      <TabsList aria-label="Projet">
        <TabsTrigger value="overview" icon={<Home />}>Aperçu</TabsTrigger>
        <TabsTrigger value="runs" icon={<Activity />} badge={12}>Exécutions</TabsTrigger>
        <TabsTrigger value="team" icon={<Users />}>Équipe</TabsTrigger>
        <TabsTrigger value="settings" icon={<Settings />}>Réglages</TabsTrigger>
      </TabsList>
      <TabsContent value="overview"><p className="py-4 text-sm text-muted-foreground">Vue d'ensemble du projet.</p></TabsContent>
      <TabsContent value="runs"><p className="py-4 text-sm text-muted-foreground">12 exécutions cette semaine.</p></TabsContent>
      <TabsContent value="team"><p className="py-4 text-sm text-muted-foreground">4 membres actifs.</p></TabsContent>
      <TabsContent value="settings"><p className="py-4 text-sm text-muted-foreground">Réglages avancés.</p></TabsContent>
    </Tabs>
  );
}

function TabsPill() {
  return (
    <Tabs defaultValue="month" variant="pill">
      <TabsList aria-label="Période">
        <TabsTrigger value="day">Jour</TabsTrigger>
        <TabsTrigger value="week">Semaine</TabsTrigger>
        <TabsTrigger value="month">Mois</TabsTrigger>
        <TabsTrigger value="year">Année</TabsTrigger>
      </TabsList>
    </Tabs>
  );
}

function TabsVertical() {
  return (
    <Tabs defaultValue="code" orientation="vertical" variant="button" className="w-full max-w-md">
      <TabsList aria-label="Sections">
        <TabsTrigger value="code" icon={<Code2 />}>Code</TabsTrigger>
        <TabsTrigger value="files" icon={<Folder />}>Fichiers</TabsTrigger>
        <TabsTrigger value="stats" icon={<BarChart3 />}>Stats</TabsTrigger>
      </TabsList>
      <TabsContent value="code"><p className="px-4 text-sm text-muted-foreground">Le dépôt et ses branches.</p></TabsContent>
      <TabsContent value="files"><p className="px-4 text-sm text-muted-foreground">128 fichiers.</p></TabsContent>
      <TabsContent value="stats"><p className="px-4 text-sm text-muted-foreground">+18 % ce mois.</p></TabsContent>
    </Tabs>
  );
}

const steps = [
  { id: "account", title: "Compte", description: "E-mail et mot de passe" },
  { id: "company", title: "Entreprise", description: "Nom et SIRET" },
  { id: "plan", title: "Formule", description: "Mensuelle ou annuelle", optional: true },
  { id: "done", title: "Terminé" },
];

function StepperHorizontal() {
  const [current, setCurrent] = useState(1);
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-5">
      <Stepper steps={steps} current={current} onStepClick={setCurrent} aria-label="Inscription" className="w-full" />
      <div className="flex gap-2">
        <Button variant="secondary" size="sm" onClick={() => setCurrent((c) => Math.max(0, c - 1))}>Précédent</Button>
        <Button size="sm" onClick={() => setCurrent((c) => Math.min(steps.length - 1, c + 1))}>Suivant</Button>
      </div>
    </div>
  );
}

function StepperVertical() {
  return <Stepper orientation="vertical" current={2} aria-label="Déploiement" steps={[{ id: "b", title: "Build", description: "42 s" }, { id: "t", title: "Tests", description: "128 passés" }, { id: "d", title: "Déploiement", description: "En cours…" }, { id: "c", title: "Vérification" }]} />;
}

function StepperError() {
  return <Stepper size="sm" current={2} aria-label="Commande" steps={[{ id: "1", title: "Panier" }, { id: "2", title: "Livraison" }, { id: "3", title: "Paiement", status: "error", description: "Carte refusée" }, { id: "4", title: "Confirmation" }]} className="w-full max-w-lg" />;
}

function BreadcrumbDemo() {
  return <Breadcrumb items={[{ label: "Accueil", href: "#", icon: <Home /> }, { label: "Projets", href: "#" }, { label: "Site vitrine" }]} />;
}

function BreadcrumbCollapsed() {
  return <Breadcrumb separator="slash" maxItems={4} items={["alpha-korner", "sites", "2026", "clients", "boulangerie", "pages", "accueil"].map((l, i, a) => ({ label: l, href: i < a.length - 1 ? "#" : undefined }))} />;
}

function PaginationDefault() {
  return <Pagination total={243} pageSize={20} defaultPage={4} pageSizeOptions={[10, 20, 50]} noun="résultats" />;
}

function PaginationCompact() {
  return <Pagination variant="compact" pageCount={12} defaultPage={3} />;
}

function AlertTones() {
  return (
    <div className="flex w-full max-w-md flex-col gap-2.5">
      <Alert tone="info" title="Nouvelle version">La v2 est disponible.</Alert>
      <Alert tone="success" title="Déployé">Votre site est en ligne.</Alert>
      <Alert tone="warning" action={{ label: "Voir", onClick: () => {} }}>Certificat SSL expirant dans 6 jours.</Alert>
      <Alert tone="danger" title="Échec du build" onDismiss={() => {}}>3 erreurs TypeScript.</Alert>
    </div>
  );
}

function ProgressBars() {
  const [v, setV] = useState(18);
  useEffect(() => {
    const t = setInterval(() => setV((x) => (x >= 100 ? 0 : x + 7)), 700);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="flex w-full max-w-md flex-col gap-5">
      <Progress label="Téléversement" value={v} helper="maquette.fig · 12,4 Mo" />
      <Progress aria-label="Tâches" label="Tickets" segments={[{ value: 24, tone: "success", label: "Terminés" }, { value: 9, tone: "info", label: "En cours" }]} max={39} readout unit="tickets" />
      <Progress label="Indexation" indeterminate tone="accent" size="sm" />
    </div>
  );
}

function ProgressRings() {
  return (
    <div className="flex items-center gap-6">
      <ProgressCircle value={72} size="lg" showValue label="Stockage" />
      <ProgressCircle value={45} size="md" tone="success" label="Build" />
      <ProgressCircle indeterminate size="sm" label="Chargement" />
    </div>
  );
}

function SkeletonPresets() {
  return (
    <div className="grid w-full max-w-lg grid-cols-2 gap-6">
      <SkeletonProfile />
      <SkeletonText lines={4} />
      <SkeletonList rows={3} className="col-span-2" />
    </div>
  );
}

function SkeletonGrid() {
  return <SkeletonMediaGrid items={6} columns={3} className="w-full max-w-md" />;
}

function SkeletonGateDemo() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const t = setInterval(() => setLoading((l) => !l), 2200);
    return () => clearInterval(t);
  }, []);
  return (
    <div className="w-72">
      <SkeletonGate loading={loading} skeleton={<SkeletonProfile lines={2} />}>
        <div className="flex items-center gap-3">
          <span className="grid size-10 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground">BJ</span>
          <div className="text-sm"><p className="font-medium">Brice Jacotet</p><p className="text-muted-foreground">Fondateur · Alpha Korner</p></div>
        </div>
      </SkeletonGate>
      <Skeleton className="mt-4 h-2 w-24 rounded-full" />
    </div>
  );
}

function SpinnerDemo() {
  return (
    <div className="flex items-center gap-6">
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-orange-500" />
      <Button variant="secondary" disabled><Spinner label="" /> Envoi…</Button>
    </div>
  );
}

function StatusDots() {
  return (
    <div className="grid grid-cols-2 gap-x-8 gap-y-3 text-sm">
      {(["idle", "busy", "blocked", "failed", "finished"] as const).map((s) => (
        <span key={s} className="flex items-center gap-2.5"><StatusDot state={s} />{{ idle: "En attente", busy: "En cours", blocked: "Bloqué", failed: "Échec", finished: "Terminé" }[s]}</span>
      ))}
    </div>
  );
}

function SaveStateCycle() {
  const order = ["saving", "saved", "offline", "failed", "conflict"] as const;
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % order.length), 2600);
    return () => clearInterval(t);
  }, []);
  return <SaveState state={order[i]} lastSavedAt={Date.now() - 120_000} queued={3} conflictBy="Inès" onRetry={() => {}} onReview={() => {}} onResolve={() => {}} />;
}

function SaveStatePill() {
  return (
    <div className="flex flex-col items-center gap-3">
      <SaveState variant="pill" state="saved" lastSavedAt={Date.now() - 30_000} />
      <SaveState variant="pill" state="failed" error="Le serveur n'a pas répondu en 10 s" onRetry={() => {}} />
    </div>
  );
}

export const demos: Demo[] = [
  { slug: "tabs", title: "Tabs", item: "tabs", cat: "navigation", desc: "Onglets soulignés, pilule ou bouton, horizontaux ou verticaux, avec icônes, compteurs et indicateur glissant.", variants: [v("Soulignés", TabsUnderline), v("Pilule", TabsPill), v("Verticaux", TabsVertical)] },
  { slug: "stepper", title: "Stepper", item: "stepper", cat: "navigation", desc: "Étapes horizontales ou verticales : faites, en cours, à venir ou en erreur ; étapes finies cliquables.", variants: [v("Horizontal", StepperHorizontal), v("Vertical", StepperVertical), v("Erreur", StepperError)], h: 260 },
  { slug: "breadcrumb", title: "Breadcrumb", item: "breadcrumb", cat: "navigation", desc: "Fil d'Ariane qui replie les éléments du milieu dans un menu « … ».", variants: [v("Simple", BreadcrumbDemo), v("Replié", BreadcrumbCollapsed)] },
  { slug: "pagination", title: "Pagination", item: "pagination", cat: "navigation", desc: "Pages avec ellipses, précédent/suivant, taille de page et variante compacte.", variants: [v("Complète", PaginationDefault), v("Compacte", PaginationCompact)], wide: true },
  { slug: "alert", title: "Alert", item: "alert", cat: "feedback", desc: "Encadré en ligne : info, succès, alerte, erreur, avec titre, action et fermeture.", variants: [v("Tons", AlertTones)], h: 300 },
  { slug: "progress", title: "Progress", item: "progress", cat: "feedback", desc: "Barre et anneau de progression, déterminés ou indéterminés, segmentés avec lecture.", variants: [v("Barres", ProgressBars), v("Anneaux", ProgressRings)], h: 260 },
  { slug: "skeleton", title: "Skeleton", item: "skeleton", cat: "feedback", desc: "Squelettes de chargement qui partagent UN seul balayage de lumière, préréglages et fondu vers le contenu.", variants: [v("Préréglages", SkeletonPresets), v("Grille média", SkeletonGrid), v("Gate", SkeletonGateDemo)], h: 280 },
  { slug: "spinner", title: "Spinner", item: "spinner", cat: "feedback", desc: "Petit indicateur de chargement qui hérite de la couleur et de la taille.", variants: [v("Tailles", SpinnerDemo)] },
  { slug: "status-dot", title: "Status Dot", item: "status-dot", cat: "feedback", desc: "Pastille colorée pour en attente, en cours, bloqué, échec et terminé ; les états actifs pulsent.", variants: [v("États", StatusDots)] },
  { slug: "save-state", title: "Save State", item: "save-state", cat: "feedback", desc: "Statut d'enregistrement auto : en cours, enregistré il y a…, échec avec Réessayer, hors ligne, conflit.", variants: [v("Cycle des états", SaveStateCycle), v("Pilule", SaveStatePill)] },
];
`;export{e as default};