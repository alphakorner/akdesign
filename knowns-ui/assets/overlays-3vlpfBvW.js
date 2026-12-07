var e=`import { useState } from "react";
import { Settings, LogOut, User, CreditCard, Bell, Keyboard, Pencil, Copy, Archive, Trash2, FileText, Folder, Rocket, Palette, Moon, Music, Phone, Share2, Star } from "lucide-react";
import { Button } from "@/registry/knowns/ui/knowns/button";
import { Dropdown, DropdownButton, DropdownIconButton, DropdownAvatarButton, DropdownHeader } from "@/registry/knowns/ui/knowns/dropdown";
import { Menu } from "@/registry/knowns/ui/knowns/menu";
import { UserMenu } from "@/registry/knowns/ui/knowns/user-menu";
import { Dialog } from "@/registry/knowns/ui/knowns/dialog";
import { Sheet } from "@/registry/knowns/ui/knowns/sheet";
import { Drawer } from "@/registry/knowns/ui/knowns/drawer";
import { FloatingDock } from "@/registry/knowns/ui/knowns/floating-dock";
import { CommandMenu, CommandMenuTrigger } from "@/registry/knowns/ui/knowns/command-menu/command-menu";
import { Popover } from "@/registry/knowns/ui/knowns/popover";
import { Tooltip, TooltipGroup } from "@/registry/knowns/ui/knowns/tooltip";
import { HoverCard } from "@/registry/knowns/ui/knowns/hover-card";
import { ToastProvider, useToast } from "@/registry/knowns/ui/knowns/toast";
import { Input, Field } from "@/registry/knowns/ui/knowns/input";
import { Switch } from "@/registry/knowns/ui/knowns/switch";
import { Avatar } from "@/registry/knowns/ui/knowns/avatar";
import { v, type Demo } from "../types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function DropdownAccount() {
  return (
    <Dropdown
      aria-label="Compte"
      trigger={<DropdownAvatarButton name="Brice Jacotet" email="brice@alpha-korner.com" status="online" />}
      header={<DropdownHeader name="Brice Jacotet" email="brice@alpha-korner.com" plan="Pro" status="online" />}
      items={[
        { id: "a", items: [
          { id: "profile", label: "Profil", icon: <User />, shortcut: "⌘P" },
          { id: "billing", label: "Facturation", icon: <CreditCard />, badge: "Nouveau" },
          { id: "notif", kind: "toggle", label: "Notifications", icon: <Bell />, checked: true },
        ] },
        { id: "b", items: [
          { id: "docs", kind: "link", label: "Documentation", href: "https://knowns-ui.com/docs", external: true, icon: <FileText /> },
          { id: "out", label: "Se déconnecter", icon: <LogOut />, danger: true },
        ] },
      ]}
    />
  );
}

function DropdownRow() {
  return (
    <Dropdown
      aria-label="Actions de la ligne"
      align="end"
      trigger={<DropdownIconButton aria-label="Actions" tooltip="Plus d'actions" />}
      items={[
        { id: "edit", label: "Modifier", icon: <Pencil />, shortcut: "E" },
        { id: "dup", label: "Dupliquer", icon: <Copy />, shortcut: "⌘D" },
        { id: "move", label: "Déplacer vers", icon: <Folder />, items: [{ id: "f1", label: "Clients" }, { id: "f2", label: "Archives" }, { id: "f3", label: "Brouillons" }] },
        { id: "arch", label: "Archiver", icon: <Archive /> },
        { id: "del", label: "Supprimer", icon: <Trash2 />, danger: true },
      ]}
    />
  );
}

function DropdownPicker() {
  const [env, setEnv] = useState("prod");
  return (
    <Dropdown
      aria-label="Environnement"
      trigger={<DropdownButton label={\`Environnement : \${env}\`} />}
      onSelect={(i) => setEnv(i.id)}
      items={[
        { id: "env", label: "Environnement", items: [
          { id: "prod", label: "Production", kind: "radio", checked: env === "prod", badge: "live" },
          { id: "staging", label: "Staging", kind: "radio", checked: env === "staging" },
          { id: "dev", label: "Développement", kind: "radio", checked: env === "dev" },
        ] },
      ]}
    />
  );
}

function MenuBasic() {
  return (
    <Menu
      aria-label="Fichier"
      trigger={<Button variant="secondary">Ouvrir le menu</Button>}
      onSelect={() => {}}
      items={[
        { id: "new", label: "Nouveau fichier", icon: <FileText />, shortcut: "⌘N", description: "Document vierge" },
        { id: "share", label: "Partager", icon: <Share2 />, shortcut: "⌘⇧S" },
        { id: "fav", label: "Ajouter aux favoris", icon: <Star /> },
        { id: "del", label: "Supprimer", icon: <Trash2 />, danger: true },
      ]}
    />
  );
}

function MenuChecks() {
  const [cols, setCols] = useState<string[]>(["name", "status"]);
  return (
    <Menu
      aria-label="Colonnes"
      trigger={<Button variant="secondary">Colonnes ({cols.length})</Button>}
      onSelect={(i) => setCols((c) => (c.includes(i.id) ? c.filter((x) => x !== i.id) : [...c, i.id]))}
      items={["name", "status", "owner", "date"].map((id) => ({ id, label: ({ name: "Nom", status: "Statut", owner: "Responsable", date: "Date" } as Record<string, string>)[id], kind: "checkbox" as const, checked: cols.includes(id) }))}
    />
  );
}

function UserMenuFull() {
  const [theme, setTheme] = useState<"light" | "dark" | "system">("dark");
  const [status, setStatus] = useState<"available" | "busy" | "away">("available");
  return (
    <UserMenu
      user={{ name: "Brice Jacotet", email: "brice@alpha-korner.com", plan: "Pro" }}
      showName
      align="start"
      items={[
        [
          { id: "profile", label: "Profil", icon: <User />, shortcut: "⌘P" },
          { id: "settings", label: "Réglages", icon: <Settings />, shortcut: "⌘," },
          { id: "keys", label: "Raccourcis", icon: <Keyboard />, shortcut: "?" },
        ],
      ]}
      theme={theme}
      onThemeChange={setTheme}
      status={status}
      onStatusChange={setStatus}
      onSignOut={() => wait(1200)}
      signOutLabel="Se déconnecter"
    />
  );
}

function UserMenuCompact() {
  return <UserMenu compact align="start" user={{ name: "Noor Haddad", email: "noor@studio.fr" }} items={[{ id: "p", label: "Profil", icon: <User /> }, { id: "s", label: "Réglages", icon: <Settings /> }]} onSignOut={() => {}} />;
}

function DialogConfirm() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>Supprimer le projet</Button>
      <Dialog
        open={open}
        onOpenChange={setOpen}
        size="sm"
        title="Supprimer « Site vitrine » ?"
        description="Le projet, ses pages et ses médias seront effacés. Cette action est définitive."
        footer={
          <>
            <Button variant="secondary" onClick={() => setOpen(false)}>Annuler</Button>
            <Button variant="destructive" onClick={() => setOpen(false)}>Supprimer</Button>
          </>
        }
      />
    </>
  );
}

function DialogForm() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Inviter un membre</Button>
      <Dialog open={open} onOpenChange={setOpen} title="Inviter dans l'équipe" description="Il recevra un lien valable 7 jours." footer={<Button onClick={() => setOpen(false)}>Envoyer l'invitation</Button>}>
        <div className="flex flex-col gap-3 py-2">
          <Field id="inv-mail" label="E-mail"><Input id="inv-mail" type="email" placeholder="nom@entreprise.fr" /></Field>
          <Switch label="Accès administrateur" />
        </div>
      </Dialog>
    </>
  );
}

function SheetRight() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>Ouvrir le panneau</Button>
      <Sheet open={open} onOpenChange={setOpen} title="Réglages du projet" description="Modifiés en direct." footer={<Button onClick={() => setOpen(false)}>Enregistrer</Button>}>
        <div className="flex flex-col gap-4 py-2">
          <Field id="pn" label="Nom du projet"><Input id="pn" defaultValue="Site vitrine" /></Field>
          <Switch label="Indexation Google" defaultChecked />
          <Switch label="Mode maintenance" />
        </div>
      </Sheet>
    </>
  );
}

function SheetSides() {
  const [side, setSide] = useState<"left" | "top" | "bottom" | null>(null);
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(["left", "top", "bottom"] as const).map((s) => (
        <Button key={s} variant="secondary" onClick={() => setSide(s)}>{{ left: "Gauche", top: "Haut", bottom: "Bas" }[s]}</Button>
      ))}
      <Sheet open={side !== null} onOpenChange={(o) => !o && setSide(null)} side={side ?? "left"} title="Navigation" size="sm">
        <p className="text-sm text-muted-foreground">Glissez vers le bas pour fermer le panneau du bas.</p>
      </Sheet>
    </div>
  );
}

function DrawerAuto() {
  return (
    <Drawer trigger={<Button variant="secondary">Ouvrir le tiroir</Button>} footer={(close) => <Button onClick={close} className="w-full">Terminé</Button>}>
      {(close) => (
        <div className="flex flex-col gap-1 py-2">
          {["Partager le lien", "Dupliquer", "Exporter en PDF"].map((l) => (
            <button key={l} type="button" onClick={close} className="rounded-lg px-3 py-2.5 text-left text-sm hover:bg-muted">{l}</button>
          ))}
        </div>
      )}
    </Drawer>
  );
}

function DrawerHalf() {
  return (
    <Drawer height="half" trigger={<Button>Tiroir mi-hauteur</Button>}>
      <p className="py-4 text-sm text-muted-foreground">Tirez la poignée vers le bas pour le fermer.</p>
    </Drawer>
  );
}

function DockPlayer() {
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-xl border border-border bg-muted/30">
      <p className="p-4 text-sm text-muted-foreground">Contenu de la page…</p>
      <FloatingDock position="absolute" corner="bottom-right" label="Lecteur">
        <div className="flex items-center gap-3 rounded-2xl border border-border bg-card p-2.5 pr-4 shadow-lg">
          <span className="grid size-10 place-items-center rounded-xl bg-primary text-primary-foreground"><Music className="size-4" /></span>
          <div className="text-sm"><p className="font-medium">Nightcall</p><p className="text-muted-foreground">Kavinsky</p></div>
        </div>
      </FloatingDock>
    </div>
  );
}

function DockCorners() {
  const [corner, setCorner] = useState<"top-left" | "top-right" | "bottom-left" | "bottom-right">("top-left");
  return (
    <div className="relative h-56 w-full overflow-hidden rounded-xl border border-border bg-muted/30">
      <div className="absolute inset-0 grid place-items-center">
        <Button size="sm" variant="secondary" onClick={() => setCorner((c) => ({ "top-left": "top-right", "top-right": "bottom-right", "bottom-right": "bottom-left", "bottom-left": "top-left" } as const)[c])}>Changer de coin</Button>
      </div>
      <FloatingDock position="absolute" corner={corner} margin={12} label="Appel">
        <div className="flex items-center gap-2 rounded-full border border-border bg-card py-1.5 pl-1.5 pr-3 text-sm shadow-lg">
          <Avatar label="Inès Martin" size="sm" status="online" /> 03:42 <Phone className="size-3.5 text-red-500" />
        </div>
      </FloatingDock>
    </div>
  );
}

function CommandPalette() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <CommandMenuTrigger onClick={() => setOpen(true)} label="Rechercher…" />
      <CommandMenu
        open={open}
        onOpenChange={setOpen}
        hotkey={false}
        placeholder="Tapez une commande ou cherchez…"
        groups={["Actions", "Navigation"]}
        items={[
          { id: "new", label: "Nouveau projet", icon: <Rocket />, shortcut: ["⌘", "N"], group: "Actions", keywords: ["créer"] },
          { id: "theme", label: "Changer de thème", icon: <Palette />, group: "Actions", page: "theme" },
          { id: "invite", label: "Inviter un membre", icon: <User />, group: "Actions" },
          { id: "settings", label: "Réglages", icon: <Settings />, shortcut: ["⌘", ","], group: "Navigation" },
          { id: "billing", label: "Facturation", icon: <CreditCard />, group: "Navigation", meta: "Compte" },
        ]}
        pages={[{ id: "theme", title: "Thème", items: [{ id: "light", label: "Clair" }, { id: "dark", label: "Sombre", icon: <Moon /> }, { id: "system", label: "Système" }] }]}
      />
    </>
  );
}

function PopoverDemo() {
  return (
    <Popover trigger={<Button variant="secondary">Dimensions</Button>} aria-label="Dimensions">
      <div className="flex w-64 flex-col gap-3 p-3">
        <p className="text-sm font-medium">Dimensions</p>
        <Field id="w" label="Largeur"><Input id="w" size="sm" defaultValue="1280" suffix="px" /></Field>
        <Field id="hh" label="Hauteur"><Input id="hh" size="sm" defaultValue="720" suffix="px" /></Field>
      </div>
    </Popover>
  );
}

function TooltipSides() {
  return (
    <div className="flex flex-wrap justify-center gap-2">
      {(["top", "right", "bottom", "left"] as const).map((s) => (
        <Tooltip key={s} content={\`Infobulle \${s}\`} description="Avec une seconde ligne" side={s}>
          <Button variant="secondary">{s}</Button>
        </Tooltip>
      ))}
    </div>
  );
}

function TooltipToolbar() {
  return (
    <TooltipGroup>
      <div className="flex gap-1 rounded-xl border border-border bg-card p-1">
        {[{ i: <Pencil />, t: "Modifier" }, { i: <Copy />, t: "Dupliquer" }, { i: <Share2 />, t: "Partager" }, { i: <Archive />, t: "Archiver" }, { i: <Trash2 />, t: "Supprimer" }].map((b) => (
          <Tooltip key={b.t} content={b.t}>
            <Button variant="ghost" size="sm" icon={b.i} aria-label={b.t} />
          </Tooltip>
        ))}
      </div>
    </TooltipGroup>
  );
}

function HoverCardDemo() {
  return (
    <p className="max-w-sm text-center text-sm text-muted-foreground">
      Conçu par{" "}
      <HoverCard inline trigger={<a href="#" className="font-medium text-foreground underline underline-offset-4">@alphakorner</a>}>
        <div className="flex gap-3">
          <Avatar label="Alpha Korner" size="lg" verified />
          <div className="text-sm">
            <p className="font-semibold">Alpha Korner</p>
            <p className="text-muted-foreground">Studio web & logiciels sur mesure, Strasbourg.</p>
            <p className="mt-2 text-xs text-muted-foreground">17 sites en production</p>
          </div>
        </div>
      </HoverCard>{" "}
      — survolez le lien.
    </p>
  );
}

function ToastButtons() {
  const toast = useToast();
  return (
    <div className="flex flex-wrap justify-center gap-2">
      <Button variant="secondary" onClick={() => toast({ title: "Modifications enregistrées", tone: "success" })}>Succès</Button>
      <Button variant="secondary" onClick={() => toast({ title: "Message archivé", description: "Retrouvez-le dans Archives.", action: { label: "Annuler", onClick: () => {} } })}>Avec action</Button>
      <Button variant="secondary" onClick={() => toast({ title: "Quota presque atteint", description: "92 % utilisés", tone: "warning" })}>Alerte</Button>
      <Button variant="destructive" onClick={() => toast({ title: "Échec du paiement", tone: "danger" })}>Erreur</Button>
    </div>
  );
}

function ToastDemo() {
  return (
    <ToastProvider>
      <ToastButtons />
    </ToastProvider>
  );
}

export const demos: Demo[] = [
  { slug: "dropdown", title: "Dropdown", item: "dropdown", cat: "overlays", desc: "Menus prêts à l'emploi : compte, actions de ligne et sélecteurs, avec avatar, interrupteur, lien et badge.", variants: [v("Compte", DropdownAccount), v("Actions de ligne", DropdownRow), v("Sélecteur", DropdownPicker)] },
  { slug: "menu", title: "Menu", item: "menu", cat: "overlays", desc: "Menu déroulant : sections, cases à cocher, descriptions, icônes, recherche par frappe et flèches.", variants: [v("Actions", MenuBasic), v("Cases", MenuChecks)] },
  { slug: "user-menu", title: "User Menu", item: "user-menu", cat: "overlays", desc: "Menu de compte derrière l'avatar : en-tête avec forfait, thème, statut de présence et déconnexion asynchrone.", variants: [v("Complet", UserMenuFull), v("Compact", UserMenuCompact)] },
  { slug: "dialog", title: "Dialog", item: "dialog", cat: "overlays", desc: "Modale sur l'élément dialog natif, avec titre, description et actions.", variants: [v("Confirmation", DialogConfirm), v("Formulaire", DialogForm)] },
  { slug: "sheet", title: "Sheet", item: "sheet", cat: "overlays", desc: "Panneau qui glisse depuis n'importe quel bord : focus piégé, Échap, verrou du scroll, glisser pour fermer en bas.", variants: [v("Droite", SheetRight), v("Autres bords", SheetSides)] },
  { slug: "drawer", title: "Drawer", item: "drawer", cat: "overlays", desc: "Tiroir du bas avec déclencheur : tirer la poignée pour fermer, hauteur auto, moitié ou plein écran.", variants: [v("Auto", DrawerAuto), v("Mi-hauteur", DrawerHalf)] },
  { slug: "floating-dock", title: "Floating Dock", item: "floating-dock", cat: "overlays", desc: "Panneau flottant épinglé à un coin de l'écran ou du parent : lecteur, appel, chat.", variants: [v("Lecteur", DockPlayer), v("Coins", DockCorners)], h: 260 },
  { slug: "command-menu", title: "Command Menu", item: "command-menu", cat: "overlays", desc: "Palette ⌘K : recherche floue surlignée, groupes, raccourcis, sous-pages, récents et résultats asynchrones.", variants: [v("Palette", CommandPalette)] },
  { slug: "popover", title: "Popover", item: "popover", cat: "overlays", desc: "Panneau flottant qui se ferme avec Échap ou un clic extérieur et rend le focus.", variants: [v("Formulaire", PopoverDemo)] },
  { slug: "tooltip", title: "Tooltip", item: "tooltip", cat: "overlays", desc: "Infobulle au survol ou au focus, 4 côtés ; TooltipGroup en fait une seule qui glisse entre les boutons.", variants: [v("4 côtés", TooltipSides), v("Barre d'outils", TooltipToolbar)] },
  { slug: "hover-card", title: "Hover Card", item: "hover-card", cat: "overlays", desc: "Carte d'aperçu au survol d'un lien, avec délais, qui reste ouverte quand on y entre.", variants: [v("Profil", HoverCardDemo)] },
  { slug: "toast", title: "Toast", item: "toast", cat: "overlays", desc: "Notifications empilées qui s'étalent au survol, swipe pour fermer, tons et action d'annulation.", variants: [v("Tons & action", ToastDemo)] },
];
`;export{e as default};