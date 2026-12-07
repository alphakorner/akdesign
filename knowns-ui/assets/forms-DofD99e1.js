var e=`import { useState } from "react";
import { Search, Mail, Link2, Globe, Lock, User, Building2 } from "lucide-react";
import { Input, InputGroup, Field } from "@/registry/knowns/ui/knowns/input";
import { Textarea } from "@/registry/knowns/ui/knowns/textarea";
import { Select } from "@/registry/knowns/ui/knowns/select";
import { Combobox } from "@/registry/knowns/ui/knowns/combobox";
import { Checkbox, CheckboxGroup } from "@/registry/knowns/ui/knowns/checkbox";
import { RadioGroup } from "@/registry/knowns/ui/knowns/radio-group";
import { Switch } from "@/registry/knowns/ui/knowns/switch";
import { Slider } from "@/registry/knowns/ui/knowns/slider";
import { FileDrop, FileItem } from "@/registry/knowns/ui/knowns/file-drop";
import { Calendar } from "@/registry/knowns/ui/knowns/calendar/calendar";
import { TimeSlots } from "@/registry/knowns/ui/knowns/time-slots/time-slots";
import { buildSlots } from "@/registry/knowns/ui/knowns/time-slots/slots";
import { DatePicker } from "@/registry/knowns/ui/knowns/date-picker";
import { DateRangePicker } from "@/registry/knowns/ui/knowns/date-range-picker";
import { OtpInput } from "@/registry/knowns/ui/knowns/otp-input";
import { PasswordField } from "@/registry/knowns/ui/knowns/password-field";
import { PasswordStrength } from "@/registry/knowns/ui/knowns/password-strength";
import { SecretField } from "@/registry/knowns/ui/knowns/secret-field/secret-field";
import { QuestionCard } from "@/registry/knowns/ui/knowns/question-card/question-card";
import { v, type Demo } from "../types";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

function InputBasics() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Input placeholder="Rechercher…" icon={<Search />} shortcut="⌘K" />
      <Input prefix="https://" placeholder="alpha-korner.com" />
      <Input type="number" placeholder="1 200" suffix="EUR" />
      <Input type="password" defaultValue="motdepasse" />
    </div>
  );
}

function InputFields() {
  return (
    <div className="flex w-80 flex-col gap-4">
      <Field id="mail" label="E-mail" hint="On ne le partage jamais." required>
        <Input id="mail" type="email" icon={<Mail />} placeholder="vous@exemple.fr" />
      </Field>
      <Field id="site" label="Site web" optional error="Adresse invalide">
        <Input id="site" icon={<Link2 />} defaultValue="alpha korner" invalid />
      </Field>
    </div>
  );
}

function InputSizes() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <Input size="sm" placeholder="Petit (28 px)" />
      <Input size="md" placeholder="Moyen (32 px)" />
      <Input size="lg" placeholder="Grand (36 px)" />
      <InputGroup>
        <Input icon={<Globe />} placeholder="Domaine" />
        <Input placeholder=".fr" className="w-20" />
      </InputGroup>
    </div>
  );
}

function TextareaCounter() {
  return (
    <div className="w-96">
      <Textarea placeholder="Décrivez votre projet…" count="characters" limit={280} autosize maxRows={6} defaultValue="Une landing animée pour un studio web à Strasbourg." />
    </div>
  );
}

function TextareaWords() {
  return (
    <div className="w-96">
      <Textarea placeholder="Votre accroche en 30 mots max" count="words" limit={30} remaining minRows={4} />
    </div>
  );
}

function SelectDemo() {
  return (
    <div className="flex w-72 flex-col gap-3">
      <Select options={["Strasbourg", "Paris", "Lyon", "Marseille"]} placeholder="Choisir une ville" defaultValue="" />
      <Select icon={<Building2 />} size="lg" options={[{ value: "agency", label: "Agence" }, { value: "freelance", label: "Freelance" }, { value: "studio", label: "Studio", disabled: true }]} defaultValue="agency" />
      <Select size="sm" invalid options={["Erreur de saisie"]} />
    </div>
  );
}

const people = [
  { value: "noor", label: "Noor Haddad", supportingText: "@noor", dot: "success" as const },
  { value: "ines", label: "Inès Martin", supportingText: "@ines", dot: "warning" as const },
  { value: "leo", label: "Léo Bernard", supportingText: "@leo", dot: true as const },
  { value: "sam", label: "Sam Keller", supportingText: "@sam" },
];

function ComboSingle() {
  return (
    <div className="w-72">
      <Combobox aria-label="Assigné à" options={people} placeholder="Assigner…" searchable defaultValue="noor" icon={<User />} />
    </div>
  );
}

function ComboMulti() {
  return (
    <div className="w-80">
      <Combobox
        multiple
        aria-label="Étiquettes"
        searchable
        defaultValue={["design", "front"]}
        options={[
          { value: "design", label: "Design", description: "Maquettes, UI" },
          { value: "front", label: "Front-end", description: "React, Tailwind" },
          { value: "back", label: "Back-end", description: "API, base de données" },
          { value: "seo", label: "SEO", description: "Référencement" },
        ]}
      />
    </div>
  );
}

function ComboTags() {
  return (
    <div className="w-80">
      <Combobox multiple display="tags" aria-label="Stack" defaultValue={["react", "tailwind"]} options={["React", "Tailwind", "GSAP", "Three.js", "Next.js", "Vite"].map((l) => ({ value: l.toLowerCase(), label: l }))} />
    </div>
  );
}

function CheckboxSingle() {
  return (
    <div className="flex flex-col gap-3">
      <Checkbox label="Recevoir la newsletter" description="Une fois par mois, sans spam." defaultChecked />
      <Checkbox label="Accepter les CGU" />
      <Checkbox label="Sélection partielle" indeterminate />
    </div>
  );
}

function CheckboxAll() {
  return (
    <CheckboxGroup
      legend="Notifications"
      selectAll="Tout sélectionner"
      defaultValue={["mail"]}
      options={[
        { value: "mail", label: "E-mail" },
        { value: "push", label: "Push" },
        { value: "sms", label: "SMS", description: "Frais opérateur possibles" },
      ]}
    />
  );
}

function RadioDefault() {
  return (
    <RadioGroup
      legend="Livraison"
      defaultValue="std"
      options={[
        { value: "std", label: "Standard", description: "3 à 5 jours" },
        { value: "exp", label: "Express", description: "24 h" },
        { value: "pick", label: "Retrait en boutique", disabled: true },
      ]}
    />
  );
}

function RadioCards() {
  return (
    <div className="w-80">
      <RadioGroup
        variant="card"
        legend="Formule"
        defaultValue="pro"
        options={[
          { value: "free", label: "Gratuit", description: "1 site, sous-domaine" },
          { value: "pro", label: "Pro · 19 €/mois", description: "Domaine perso, analytics" },
          { value: "team", label: "Équipe · 49 €/mois", description: "5 membres, rôles" },
        ]}
      />
    </div>
  );
}

function SwitchDemo() {
  const [on, setOn] = useState(true);
  return (
    <div className="flex flex-col gap-4">
      <Switch label="Mode avion" checked={on} onCheckedChange={setOn} />
      <Switch label="Notifications" />
      <Switch label="Désactivé" disabled defaultChecked />
    </div>
  );
}

function SliderSingle() {
  return (
    <div className="w-80">
      <Slider label="Volume" defaultValue={64} tooltip formatValue={(n) => \`\${n} %\`} />
    </div>
  );
}

function SliderRange() {
  return (
    <div className="w-80">
      <Slider label="Budget" min={0} max={5000} step={100} defaultValue={[1200, 3400]} tooltip="always" formatValue={(n) => \`\${n} €\`} thumbLabels={["Minimum", "Maximum"]} />
    </div>
  );
}

function SliderMarks() {
  return (
    <div className="w-80">
      <Slider label="Effort" min={0} max={3} step={1} defaultValue={2} marks={[{ value: 0, label: "Bas" }, { value: 1, label: "Moyen" }, { value: 2, label: "Haut" }, { value: 3, label: "Max" }]} hideValue />
    </div>
  );
}

function FileDropDemo() {
  const [files, setFiles] = useState<File[]>([]);
  return (
    <div className="flex w-96 flex-col gap-2">
      <FileDrop accept=".pdf,image/*" maxSize={10 * 1024 * 1024} maxFiles={3} onFiles={(f) => setFiles((p) => [...p, ...f].slice(0, 3))} />
      {files.map((f) => <FileItem key={f.name} name={f.name} size={f.size} status="done" onRemove={() => setFiles((p) => p.filter((x) => x !== f))} />)}
    </div>
  );
}

function FileItems() {
  return (
    <div className="flex w-96 flex-col gap-2">
      <FileItem name="maquette-accueil.fig" size={4_200_000} progress={68} status="uploading" />
      <FileItem name="logo-alpha.svg" size={18_400} status="done" onRemove={() => {}} />
      <FileItem name="video-hero.mp4" size={88_000_000} status="failed" error="Fichier trop lourd" onRetry={() => {}} onRemove={() => {}} />
    </div>
  );
}

function CalendarRange() {
  return <Calendar locale="fr-FR" weekStartsOn={1} />;
}

function CalendarSingle() {
  return <Calendar mode="single" locale="fr-FR" weekStartsOn={1} />;
}

function CalendarTwo() {
  return <Calendar months={2} locale="fr-FR" weekStartsOn={1} />;
}

function TimeSlotsDemo() {
  const slots = buildSlots({ day: new Date(), from: "09:00", to: "13:00", step: 30, timeZone: "Europe/Paris" });
  return (
    <div className="w-80">
      <TimeSlots slots={slots} timeZone="Europe/Paris" locale="fr-FR" listClassName="grid grid-cols-2 gap-2" onConfirm={() => {}} confirmLabel="Confirmer" />
    </div>
  );
}

function DatePickerField() {
  return (
    <div className="w-72">
      <DatePicker locale="fr-FR" quickPicks placeholder="demain, 12/03, ven. prochain…" />
    </div>
  );
}

function DatePickerTime() {
  return (
    <div className="w-80">
      <DatePicker time locale="fr-FR" defaultValue={new Date()} variant="button" clearable />
    </div>
  );
}

function DatePickerInline() {
  return <DatePicker variant="inline" locale="fr-FR" />;
}

function RangePresets() {
  return (
    <div className="w-80">
      <DateRangePicker presets locale="fr-FR" weekStartsOn={1} placeholder="Choisir une période" />
    </div>
  );
}

function RangeSingle() {
  return (
    <div className="w-72">
      <DateRangePicker mode="single" months={1} locale="fr-FR" />
    </div>
  );
}

function OtpVerify() {
  return <OtpInput length={6} groups={[3]} onVerify={async (code) => { await wait(1100); return code === "123456"; }} verifiedLabel="Vérifié" aria-label="Code reçu par SMS" />;
}

function OtpMasked() {
  return <OtpInput length={4} mask size="lg" aria-label="Code PIN" />;
}

function PasswordDemo() {
  return (
    <div className="w-80">
      <Field id="pw" label="Mot de passe">
        <PasswordField id="pw" purpose="current" capsLockWarning="Verr. Maj activé" placeholder="••••••••" />
      </Field>
    </div>
  );
}

function StrengthDemo() {
  const [pw, setPw] = useState("Korner2026");
  return (
    <div className="flex w-80 flex-col gap-3">
      <PasswordField purpose="new" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Nouveau mot de passe" />
      <PasswordStrength value={pw} onGenerate={setPw} />
    </div>
  );
}

function StrengthCompact() {
  const [pw, setPw] = useState("abc");
  return (
    <div className="flex w-80 flex-col gap-3">
      <PasswordField purpose="new" value={pw} onChange={(e) => setPw(e.target.value)} aria-label="Mot de passe" />
      <PasswordStrength value={pw} checklist={false} segments={5} />
    </div>
  );
}

function SecretHold() {
  return (
    <div className="w-96">
      <SecretField label="Clé de production" value="kn_live_8f2b1c9a7d3e4f5a6b38f2" />
    </div>
  );
}

function SecretToggle() {
  return (
    <div className="w-96">
      <SecretField label="Jeton API" revealMode="toggle" revealTimeout={5000} parts={{ head: "sk_test_", tail: "9QxZ" }} load={async () => { await wait(600); return "sk_test_51HfA2kL0pQ7rT3uV9QxZ"; }} />
    </div>
  );
}

function QuizSingle() {
  return (
    <div className="w-[26rem]">
      <QuestionCard
        number={1}
        question={{ id: "q1", kind: "single", prompt: "Quel hook déclenche un effet après le rendu ?", choices: [{ id: "a", label: "useMemo" }, { id: "b", label: "useEffect" }, { id: "c", label: "useRef" }], answer: ["b"], explanation: "useEffect s'exécute après que React a peint l'écran." }}
      />
    </div>
  );
}

function QuizMulti() {
  return (
    <div className="w-[26rem]">
      <QuestionCard
        number={2}
        question={{ id: "q2", kind: "multi", prompt: "Lesquels sont des frameworks CSS ?", choices: [{ id: "a", label: "Tailwind" }, { id: "b", label: "GSAP" }, { id: "c", label: "Bootstrap" }, { id: "d", label: "Vite" }], answer: ["a", "c"] }}
      />
    </div>
  );
}

function QuizShort() {
  return (
    <div className="w-[26rem]">
      <QuestionCard number={3} question={{ id: "q3", kind: "short", prompt: "Capitale de l'Alsace ?", answer: ["Strasbourg"], explanation: "Strasbourg, siège du Parlement européen." }} />
    </div>
  );
}

export const demos: Demo[] = [
  { slug: "input", title: "Input", item: "input", cat: "forms", desc: "Champ avec tailles, préfixe/suffixe, raccourci clavier et œil pour mot de passe ; Field avec label, aide et erreur.", variants: [v("Bases", InputBasics), v("Field", InputFields), v("Tailles & groupe", InputSizes)], h: 260 },
  { slug: "textarea", title: "Textarea", item: "textarea", cat: "forms", desc: "Zone multi-ligne qui grandit avec le texte, compteur de caractères ou de mots, limite souple ou stricte.", variants: [v("Compteur", TextareaCounter), v("Mots restants", TextareaWords)] },
  { slug: "select", title: "Select", item: "select", cat: "forms", desc: "Select natif au style des champs : tailles, icône et placeholder.", variants: [v("Variantes", SelectDemo)] },
  { slug: "combobox", title: "Combobox", item: "combobox", cat: "forms", desc: "Select avec recherche, avatars, pastilles de statut, groupes, choix multiple et mode tags ; popover, dialog ou bottom sheet.", variants: [v("Simple", ComboSingle), v("Multiple", ComboMulti), v("Tags", ComboTags)] },
  { slug: "checkbox", title: "Checkbox", item: "checkbox", cat: "forms", desc: "Case native avec label, description, état indéterminé ; groupe avec « tout sélectionner ».", variants: [v("Seules", CheckboxSingle), v("Groupe", CheckboxAll)] },
  { slug: "radio-group", title: "Radio Group", item: "radio-group", cat: "forms", desc: "Un choix parmi quelques options, flèches du clavier, variante carte.", variants: [v("Liste", RadioDefault), v("Cartes", RadioCards)], h: 280 },
  { slug: "switch", title: "Switch", item: "switch", cat: "forms", desc: "Interrupteur on/off accessible (role=switch).", variants: [v("États", SwitchDemo)] },
  { slug: "slider", title: "Slider", item: "slider", cat: "forms", desc: "Curseur simple ou plage, pas, repères, bulle de valeur et clavier complet.", variants: [v("Simple", SliderSingle), v("Plage", SliderRange), v("Repères", SliderMarks)] },
  { slug: "file-drop", title: "File Drop", item: "file-drop", cat: "forms", desc: "Zone de dépôt avec validation type/poids/nombre et lignes de fichier avec progression, relance et suppression.", variants: [v("Zone de dépôt", FileDropDemo), v("Fichiers", FileItems)], h: 260 },
  { slug: "calendar", title: "Calendar", item: "calendar", cat: "forms", desc: "Grille du mois : plage, jour ou plusieurs jours, un ou deux mois, navigation clavier complète, sans librairie de dates.", variants: [v("Plage", CalendarRange), v("Jour unique", CalendarSingle), v("Deux mois", CalendarTwo)], h: 360, wide: true },
  { slug: "time-slots", title: "Time Slots", item: "time-slots", cat: "forms", desc: "Créneaux d'une journée pour réserver, dans un fuseau donné, avec confirmation intégrée.", variants: [v("Réservation", TimeSlotsDemo)], h: 340 },
  { slug: "date-picker", title: "Date Picker", item: "date-picker", cat: "forms", desc: "Une date (et l'heure) tapée en langage naturel — « demain », « ven. prochain », « 15h » — avec calendrier en popover.", variants: [v("Champ", DatePickerField), v("Bouton + heure", DatePickerTime), v("Intégré", DatePickerInline)], h: 360 },
  { slug: "date-range-picker", title: "Date Range Picker", item: "date-range-picker", cat: "forms", desc: "Période ou date en popover : un ou deux mois, préréglages (7 derniers jours, ce mois…), min/max.", variants: [v("Préréglages", RangePresets), v("Date unique", RangeSingle)] },
  { slug: "otp-input", title: "OTP Input", item: "otp-input", cat: "forms", desc: "Code à usage unique : collage, avance auto, les cases fusionnent en pilule pendant la vérification (essayez 123456).", variants: [v("Vérification", OtpVerify), v("Masqué", OtpMasked)] },
  { slug: "password-field", title: "Password Field", item: "password-field", cat: "forms", desc: "Mot de passe avec bouton afficher/masquer, alerte Verr. Maj et autocomplete adapté.", variants: [v("Connexion", PasswordDemo)] },
  { slug: "password-strength", title: "Password Strength", item: "password-strength", cat: "forms", desc: "Jauge segmentée, checklist des règles en direct et générateur de mot de passe fort.", variants: [v("Complet", StrengthDemo), v("Jauge seule", StrengthCompact)], h: 320 },
  { slug: "secret-field", title: "Secret Field", item: "secret-field", cat: "forms", desc: "Clé API masquée à son préfixe et 4 derniers caractères : appui long ou bascule pour révéler, copie sans afficher.", variants: [v("Appui long", SecretHold), v("Bascule + chargement", SecretToggle)] },
  { slug: "question-card", title: "Question Card", item: "question-card", cat: "forms", desc: "Question de quiz : choix unique, multiple, vrai/faux ou réponse tapée, touches 1 à 9, verdict avec explication.", variants: [v("Choix unique", QuizSingle), v("Choix multiple", QuizMulti), v("Réponse libre", QuizShort)], h: 380 },
];
`;export{e as default};