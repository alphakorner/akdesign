var e=`import { useState } from "react";
import { Download, Play, Plus, Trash2, Bold, Italic, Underline, AlignLeft, AlignCenter, AlignRight, LayoutGrid, List, Rows3, Copy, Pencil, Share2 } from "lucide-react";
import { Button } from "@/registry/knowns/ui/knowns/button";
import { SocialButton } from "@/registry/knowns/ui/knowns/social-button/social-button";
import { HoldButton } from "@/registry/knowns/ui/knowns/hold-button/hold-button";
import { ActionButton } from "@/registry/knowns/ui/knowns/action-button/action-button";
import { ContextMenu } from "@/registry/knowns/ui/knowns/context-menu/context-menu";
import { SegmentedControl } from "@/registry/knowns/ui/knowns/segmented-control";
import { ThemeToggle } from "@/registry/knowns/ui/knowns/theme-toggle";
import { Toggle, ToggleGroup, ToggleGroupItem } from "@/registry/knowns/ui/knowns/toggle-group";
import { v, type Demo } from "../types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function ButtonVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button>Primaire</Button>
      <Button variant="secondary">Secondaire</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="quiet">Quiet</Button>
      <Button variant="destructive">Supprimer</Button>
    </div>
  );
}

function ButtonSizesIcons() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="xs">XS</Button>
      <Button size="sm" icon={<Plus />}>Ajouter</Button>
      <Button size="md" iconRight={<Download />}>Télécharger</Button>
      <Button size="lg" icon={<Play />}>Lancer</Button>
      <Button variant="secondary" icon={<Plus />} aria-label="Ajouter" />
    </div>
  );
}

function ButtonLoading() {
  const [loading, setLoading] = useState(false);
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button loading={loading} icon={<Download />} onClick={async () => { setLoading(true); await wait(2200); setLoading(false); }}>
        {loading ? "Export en cours" : "Exporter"}
      </Button>
      <Button variant="secondary" loading>Chargement</Button>
    </div>
  );
}

function SocialOutline() {
  return (
    <div className="flex w-72 flex-col gap-2.5">
      <SocialButton provider="google" />
      <SocialButton provider="apple" />
      <SocialButton provider="github" />
      <SocialButton provider="microsoft" />
    </div>
  );
}

function SocialBrand() {
  return (
    <div className="flex w-72 flex-col gap-2.5">
      <SocialButton provider="google" variant="brand" verb="Sign in with" />
      <SocialButton provider="apple" variant="brand" verb="Sign in with" />
      <SocialButton provider="discord" variant="brand" />
      <SocialButton provider="slack" variant="brand" />
    </div>
  );
}

function SocialIcons() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(["google", "apple", "github", "microsoft", "x", "discord", "gitlab", "slack", "linkedin", "facebook"] as const).map((p) => (
        <SocialButton key={p} provider={p} variant="icon" />
      ))}
    </div>
  );
}

function HoldDanger() {
  return (
    <HoldButton onComplete={() => wait(900)} doneLabel="Projet supprimé" hint>
      Maintenir pour supprimer
    </HoldButton>
  );
}

function HoldPrimary() {
  return (
    <HoldButton tone="primary" duration={1600} onComplete={() => wait(700)} busyLabel="Déploiement…" doneLabel="Déployé en production">
      Maintenir pour déployer
    </HoldButton>
  );
}

function ActionRun() {
  return (
    <ActionButton icon={<Play />} onAction={() => wait(1800)} workingLabel="Exécution" doneLabel="Terminé">
      Lancer
    </ActionButton>
  );
}

function ActionVariants() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <ActionButton variant="secondary" icon={<Copy />} onAction={() => wait(600)} workingLabel="Copie" doneLabel="Copié">Copier</ActionButton>
      <ActionButton variant="ghost" onAction={() => wait(1400)} workingLabel="Synchronisation" doneLabel="À jour">Synchroniser</ActionButton>
      <ActionButton size="lg" onAction={() => wait(2000)} workingLabel="Publication" doneLabel="En ligne">Publier</ActionButton>
    </div>
  );
}

function ContextMenuBasic() {
  const [last, setLast] = useState("Clic droit dans la zone");
  return (
    <ContextMenu
      aria-label="Actions du fichier"
      onSelect={(item) => setLast(\`Choisi : \${String(item.label)}\`)}
      items={[
        { id: "edit", items: [
          { id: "copy", label: "Copier", icon: <Copy />, shortcut: "⌘C" },
          { id: "rename", label: "Renommer", icon: <Pencil />, shortcut: "F2" },
          { id: "share", label: "Partager", icon: <Share2 /> },
        ] },
        { id: "danger", items: [{ id: "delete", label: "Supprimer", icon: <Trash2 />, danger: true, shortcut: "⌫" }] },
      ]}
    >
      <div className="grid h-40 w-full max-w-sm place-items-center rounded-xl border border-dashed border-border text-sm text-muted-foreground select-none">
        {last}
      </div>
    </ContextMenu>
  );
}

function ContextMenuChecks() {
  const [grid, setGrid] = useState(true);
  const [sort, setSort] = useState("name");
  return (
    <ContextMenu
      aria-label="Options d'affichage"
      onSelect={(item) => {
        if (item.id === "grid") setGrid((g) => !g);
        else setSort(item.id);
      }}
      items={[
        { id: "view", label: "Affichage", items: [{ id: "grid", label: "Grille", kind: "switch", checked: grid }] },
        { id: "sort", label: "Trier par", items: [
          { id: "name", label: "Nom", kind: "radio", checked: sort === "name" },
          { id: "date", label: "Date", kind: "radio", checked: sort === "date" },
          { id: "size", label: "Taille", kind: "radio", checked: sort === "size" },
        ] },
      ]}
    >
      <div className="grid h-40 w-full max-w-sm place-items-center rounded-xl bg-muted/50 text-sm text-muted-foreground select-none">
        Clic droit · tri : {sort} · grille : {grid ? "oui" : "non"}
      </div>
    </ContextMenu>
  );
}

function SegmentedNeutral() {
  return (
    <SegmentedControl
      aria-label="Période"
      defaultValue="week"
      options={[
        { value: "day", label: "Jour" },
        { value: "week", label: "Semaine" },
        { value: "month", label: "Mois" },
        { value: "year", label: "Année" },
      ]}
    />
  );
}

function SegmentedAccentIcons() {
  return (
    <SegmentedControl
      aria-label="Vue"
      tone="accent"
      defaultValue="grid"
      options={[
        { value: "grid", label: "Grille", icon: <LayoutGrid /> },
        { value: "list", label: "Liste", icon: <List /> },
        { value: "rows", label: "Lignes", icon: <Rows3 /> },
      ]}
    />
  );
}

function SegmentedSmall() {
  return (
    <SegmentedControl
      aria-label="Plan"
      size="sm"
      defaultValue="annual"
      options={[
        { value: "monthly", label: "Mensuel" },
        { value: "annual", label: "Annuel −20 %" },
      ]}
    />
  );
}

function ThemeCircle() {
  return <ThemeToggle size="lg" />;
}

function ThemeWipe() {
  return <ThemeToggle variant="wipe" duration={600} />;
}

function ThemeCycle() {
  return <ThemeToggle variant="fade" cycle />;
}

function ToggleToolbar() {
  return (
    <ToggleGroup type="multiple" aria-label="Mise en forme" defaultValue={["bold"]}>
      <ToggleGroupItem value="bold" icon={<Bold />} aria-label="Gras" tooltip="Gras" />
      <ToggleGroupItem value="italic" icon={<Italic />} aria-label="Italique" tooltip="Italique" />
      <ToggleGroupItem value="underline" icon={<Underline />} aria-label="Souligné" tooltip="Souligné" />
    </ToggleGroup>
  );
}

function ToggleSingle() {
  return (
    <ToggleGroup type="single" required aria-label="Alignement" defaultValue="center" variant="ghost" attached={false}>
      <ToggleGroupItem value="left" icon={<AlignLeft />} aria-label="Gauche" tooltip="Aligner à gauche" />
      <ToggleGroupItem value="center" icon={<AlignCenter />} aria-label="Centre" tooltip="Centrer" />
      <ToggleGroupItem value="right" icon={<AlignRight />} aria-label="Droite" tooltip="Aligner à droite" />
    </ToggleGroup>
  );
}

function ToggleAlone() {
  return (
    <div className="flex gap-2">
      <Toggle icon={<Bold />} defaultPressed>Gras</Toggle>
      <Toggle variant="ghost" icon={<Italic />}>Italique</Toggle>
    </div>
  );
}

export const demos: Demo[] = [
  { slug: "button", title: "Button", item: "button", cat: "actions", desc: "Boutons primaire, secondaire, ghost et destructif, avec icônes, trois tailles et un état de chargement qui balaie le libellé.", variants: [v("Variantes", ButtonVariants), v("Tailles & icônes", ButtonSizesIcons), v("Chargement", ButtonLoading)] },
  { slug: "social-button", title: "Social Button", item: "social-button", cat: "actions", desc: "Bouton de connexion pour 24 fournisseurs : contour, couleurs officielles de la marque ou icône seule.", variants: [v("Contour", SocialOutline), v("Couleurs de marque", SocialBrand), v("Icônes", SocialIcons)], h: 280 },
  { slug: "hold-button", title: "Hold Button", item: "hold-button", cat: "actions", desc: "Action risquée déclenchée seulement après un appui long : le remplissage suit le temps, relâcher le fait revenir.", variants: [v("Danger", HoldDanger), v("Primaire", HoldPrimary)] },
  { slug: "action-button", title: "Action Button", item: "action-button", cat: "actions", desc: "Un seul bouton qui se transforme : Lancer, puis spinner, puis coche de fin, la largeur suit le libellé.", variants: [v("Lancer", ActionRun), v("Variantes", ActionVariants)] },
  { slug: "context-menu", title: "Context Menu", item: "context-menu", cat: "actions", desc: "Menu sous le pointeur : clic droit, Maj+F10 ou appui long au doigt, avec sections, cases et raccourcis.", variants: [v("Actions", ContextMenuBasic), v("Cases & radios", ContextMenuChecks)] },
  { slug: "segmented-control", title: "Segmented Control", item: "segmented-control", cat: "actions", desc: "Options exclusives avec un curseur qui glisse sur ressort et s'étire pendant le trajet.", variants: [v("Neutre", SegmentedNeutral), v("Accent + icônes", SegmentedAccentIcons), v("Compact", SegmentedSmall)] },
  { slug: "theme-toggle", title: "Theme Toggle", item: "theme-toggle", cat: "actions", desc: "Bascule clair/sombre révélée par View Transition : cercle depuis le clic, balayage ou fondu, icône soleil→lune morphée.", variants: [v("Cercle", ThemeCircle), v("Balayage", ThemeWipe), v("Cycle + fondu", ThemeCycle)] },
  { slug: "toggle-group", title: "Toggle Group", item: "toggle-group", cat: "actions", desc: "Boutons à bascule seuls ou en barre d'outils : simple ou multiple, collés ou espacés, avec infobulles.", variants: [v("Barre multiple", ToggleToolbar), v("Choix unique", ToggleSingle), v("Seuls", ToggleAlone)] },
];
`;export{e as default};