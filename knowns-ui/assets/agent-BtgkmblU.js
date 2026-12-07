var e=`/* Agent CLI: 7 looks, each piece shown inside its own session. Generated once, then kept as plain code. */
import { ClaudeSession } from "@/registry/knowns/ui/knowns/agent-cli-claude/claude-session";
import { ClaudeDiff, ClaudeMessage, ClaudePermission, ClaudePrompt, ClaudeSlashMenu, ClaudeStatus, ClaudeThinking, ClaudeTodoList, ClaudeToolCall } from "@/registry/knowns/ui/knowns/agent-cli-claude/agent-cli-claude";
import { CodexSession } from "@/registry/knowns/ui/knowns/agent-cli-codex/codex-session";
import { CodexDiff, CodexExec, CodexMessage, CodexPermissions, CodexPrompt, CodexSlashMenu, CodexStatus, CodexWorking } from "@/registry/knowns/ui/knowns/agent-cli-codex/agent-cli-codex";
import { GrokSession } from "@/registry/knowns/ui/knowns/agent-cli-grok/grok-session";
import { GrokDiff, GrokEvent, GrokMessage, GrokPermission, GrokPrompt, GrokSlashMenu, GrokStatus, GrokThinking, GrokThought, GrokTool, GrokWorking } from "@/registry/knowns/ui/knowns/agent-cli-grok/agent-cli-grok";
import { OpencodeSession } from "@/registry/knowns/ui/knowns/agent-cli-opencode/opencode-session";
import { OpencodeDiff, OpencodeMessage, OpencodePermission, OpencodePrompt, OpencodeSlashMenu, OpencodeStatus, OpencodeThinking, OpencodeTodos, OpencodeTool } from "@/registry/knowns/ui/knowns/agent-cli-opencode/agent-cli-opencode";
import { AntigravitySession } from "@/registry/knowns/ui/knowns/agent-cli-antigravity/antigravity-session";
import { AntigravityDiff, AntigravityMessage, AntigravityPermission, AntigravityPrompt, AntigravitySlashMenu, AntigravityStatus, AntigravityThinking, AntigravityTodos, AntigravityTool } from "@/registry/knowns/ui/knowns/agent-cli-antigravity/agent-cli-antigravity";
import { HermesSession } from "@/registry/knowns/ui/knowns/agent-cli-hermes/hermes-session";
import { HermesApproval, HermesDiff, HermesMessage, HermesPrompt, HermesSlashMenu, HermesStatus, HermesThinking, HermesTodos, HermesTool } from "@/registry/knowns/ui/knowns/agent-cli-hermes/agent-cli-hermes";
import { PiSession } from "@/registry/knowns/ui/knowns/agent-cli-pi/pi-session";
import { PiDiff, PiMessage, PiPermission, PiPrompt, PiSlashMenu, PiStatus, PiThinking, PiTool } from "@/registry/knowns/ui/knowns/agent-cli-pi/agent-cli-pi";
import { v, type Demo } from "../types";

function ClaudeHeaderDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign" />
  );
}

function ClaudeHeaderDemo2() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function ClaudeMessageDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <ClaudeMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </ClaudeSession>
  );
}

function ClaudeMessageDemo2() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeMessage role="user" text="Explique le composant Shine Border" />
      <ClaudeMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <ClaudeMessage role="note" text="3 fichiers lus" tone="muted" />
    </ClaudeSession>
  );
}

function ClaudeThinkingDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeThinking elapsed={8400} done text="Le hero doit garder le titre serif et l'animation d'entrée." />
    </ClaudeSession>
  );
}

function ClaudeThinkingDemo2() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeThinking elapsed={2300} />
    </ClaudeSession>
  );
}

function ClaudeToolCallDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeToolCall tool="Read" args="src/components/hero.tsx" summary="182 lignes lues" />
      <ClaudeToolCall tool="Grep" args={'pattern: "Marquee"'} summary="4 résultats dans 3 fichiers" />
    </ClaudeSession>
  );
}

function ClaudeToolCallDemo2() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeToolCall tool="Bash" args="npm run build" output={"vite v8.4.1 building for production…\\n✓ 412 modules transformed.\\ndist/index.html  1.2 kB\\ndist/assets/index.js  592 kB\\n✓ built in 1.84s"} summary="Build réussi" />
    </ClaudeSession>
  );
}

function ClaudeToolCallDemo3() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeToolCall tool="Bash" args="npm test" state="running" streaming output={"RUN  v3.2.0\\n ✓ src/hero.test.tsx (3)"} />
      <ClaudeToolCall tool="WebFetch" args="https://knowns-ui.com" state="failed" error="Hôte bloqué par le proxy" />
    </ClaudeSession>
  );
}

function ClaudeTodoListDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeTodoList items={[{ title: "Lire les maquettes", state: "done" }, { title: "Intégrer le hero animé", state: "active" }, { title: "Ajouter le marquee de logos", state: "pending" }, { title: "Tester sur mobile", state: "pending" }]} />
    </ClaudeSession>
  );
}

function ClaudeDiffDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </ClaudeSession>
  );
}

function ClaudePermissionDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudePermission tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </ClaudeSession>
  );
}

function ClaudePermissionDemo2() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudePermission tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </ClaudeSession>
  );
}

function ClaudeSlashMenuDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeSlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </ClaudeSession>
  );
}

function ClaudePromptDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudePrompt placeholder="Demandez quelque chose à l'agent…" model="Opus 4.8" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </ClaudeSession>
  );
}

function ClaudePromptDemo2() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudePrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </ClaudeSession>
  );
}

function ClaudeStatusDemo() {
  return (
    <ClaudeSession agent="Claude" model="Opus 4.8" cwd="~/akdesign">
      <ClaudeStatus segments={[{ id: "model", label: "Opus 4.8", tone: "model" }, { id: "tokens", label: "48,2 k tokens" }, { id: "cost", label: "0,42 $" }, { id: "mode", label: "auto", tone: "accent", badge: true }]} />
    </ClaudeSession>
  );
}

function CodexHeaderDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign" />
  );
}

function CodexHeaderDemo2() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function CodexMessageDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <CodexMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </CodexSession>
  );
}

function CodexMessageDemo2() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexMessage role="user" text="Explique le composant Shine Border" />
      <CodexMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <CodexMessage role="note" text="3 fichiers lus" tone="muted" />
    </CodexSession>
  );
}

function CodexExecDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexExec tool="Bash" args="npm run build && npm run preview" output={"vite v8.4.1 building for production…\\n✓ 412 modules transformed.\\ndist/index.html  1.2 kB\\n✓ built in 1.84s"} summary="Build réussi" />
    </CodexSession>
  );
}

function CodexExecDemo2() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexExec tool="Bash" args="npm test" state="failed" error="2 tests en échec" output={"FAIL src/hero.test.tsx\\n  ✕ affiche le titre (12 ms)"} />
    </CodexSession>
  );
}

function CodexWorkingDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexWorking elapsed={12400} />
    </CodexSession>
  );
}

function CodexDiffDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </CodexSession>
  );
}

function CodexPermissionsDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexPermissions tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </CodexSession>
  );
}

function CodexPermissionsDemo2() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexPermissions tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </CodexSession>
  );
}

function CodexSlashMenuDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexSlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </CodexSession>
  );
}

function CodexPromptDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexPrompt placeholder="Demandez quelque chose à l'agent…" model="gpt-5.5-codex" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </CodexSession>
  );
}

function CodexPromptDemo2() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexPrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </CodexSession>
  );
}

function CodexStatusDemo() {
  return (
    <CodexSession agent="Codex" model="gpt-5.5-codex" cwd="~/akdesign">
      <CodexStatus segments={[{ id: "model", label: "gpt-5.5-codex", tone: "model" }, { id: "tokens", label: "48,2 k tokens" }, { id: "cost", label: "0,42 $" }, { id: "mode", label: "auto", tone: "accent", badge: true }]} />
    </CodexSession>
  );
}

function GrokHeaderDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign" />
  );
}

function GrokHeaderDemo2() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function GrokStatusDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokStatus branch="main" cwd="~/akdesign" mcp={{ ready: 3, total: 4 }} context={{ used: 48200, limit: 256000 }} />
    </GrokSession>
  );
}

function GrokMessageDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <GrokMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </GrokSession>
  );
}

function GrokMessageDemo2() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokMessage role="user" text="Explique le composant Shine Border" />
      <GrokMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <GrokMessage role="note" text="3 fichiers lus" tone="muted" />
    </GrokSession>
  );
}

function GrokEventDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokEvent name="user_prompt_submit" hooks={2} hooksOf={3} />
      <GrokEvent name="stop" hooks={1} />
    </GrokSession>
  );
}

function GrokThoughtDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokThought elapsed={5200} text="Le marquee doit rester accessible : bouton Pause visible." />
    </GrokSession>
  );
}

function GrokThoughtDemo2() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokThought elapsed={1800} streaming text="Je compare les deux variantes du hero" />
    </GrokSession>
  );
}

function GrokThinkingDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokThinking elapsed={2300} total={9100} tokens={840} />
    </GrokSession>
  );
}

function GrokWorkingDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokWorking label="Lecture des fichiers…" elapsed={3200} total={14800} tokens={2140} />
    </GrokSession>
  );
}

function GrokToolDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokTool tool="Read" args="src/components/hero.tsx" summary="182 lignes lues" />
      <GrokTool tool="Grep" args={'pattern: "Marquee"'} summary="4 résultats dans 3 fichiers" />
    </GrokSession>
  );
}

function GrokToolDemo2() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokTool tool="Bash" args="npm run build" output={"vite v8.4.1 building for production…\\n✓ 412 modules transformed.\\ndist/index.html  1.2 kB\\ndist/assets/index.js  592 kB\\n✓ built in 1.84s"} summary="Build réussi" />
    </GrokSession>
  );
}

function GrokToolDemo3() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokTool tool="Bash" args="npm test" state="running" streaming output={"RUN  v3.2.0\\n ✓ src/hero.test.tsx (3)"} />
      <GrokTool tool="WebFetch" args="https://knowns-ui.com" state="failed" error="Hôte bloqué par le proxy" />
    </GrokSession>
  );
}

function GrokDiffDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </GrokSession>
  );
}

function GrokPermissionDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokPermission tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </GrokSession>
  );
}

function GrokPermissionDemo2() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokPermission tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </GrokSession>
  );
}

function GrokSlashMenuDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokSlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </GrokSession>
  );
}

function GrokPromptDemo() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokPrompt placeholder="Demandez quelque chose à l'agent…" model="grok-5" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </GrokSession>
  );
}

function GrokPromptDemo2() {
  return (
    <GrokSession agent="Grok" model="grok-5" cwd="~/akdesign">
      <GrokPrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </GrokSession>
  );
}

function OpencodeHeaderDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign" />
  );
}

function OpencodeHeaderDemo2() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function OpencodeMessageDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <OpencodeMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </OpencodeSession>
  );
}

function OpencodeMessageDemo2() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeMessage role="user" text="Explique le composant Shine Border" />
      <OpencodeMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <OpencodeMessage role="note" text="3 fichiers lus" tone="muted" />
    </OpencodeSession>
  );
}

function OpencodeThinkingDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeThinking elapsed={8400} done text="Le hero doit garder le titre serif et l'animation d'entrée." />
    </OpencodeSession>
  );
}

function OpencodeThinkingDemo2() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeThinking elapsed={2300} />
    </OpencodeSession>
  );
}

function OpencodeToolDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeTool tool="Read" args="src/components/hero.tsx" summary="182 lignes lues" />
      <OpencodeTool tool="Grep" args={'pattern: "Marquee"'} summary="4 résultats dans 3 fichiers" />
    </OpencodeSession>
  );
}

function OpencodeToolDemo2() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeTool tool="Bash" args="npm run build" output={"vite v8.4.1 building for production…\\n✓ 412 modules transformed.\\ndist/index.html  1.2 kB\\ndist/assets/index.js  592 kB\\n✓ built in 1.84s"} summary="Build réussi" />
    </OpencodeSession>
  );
}

function OpencodeToolDemo3() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeTool tool="Bash" args="npm test" state="running" streaming output={"RUN  v3.2.0\\n ✓ src/hero.test.tsx (3)"} />
      <OpencodeTool tool="WebFetch" args="https://knowns-ui.com" state="failed" error="Hôte bloqué par le proxy" />
    </OpencodeSession>
  );
}

function OpencodeDiffDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </OpencodeSession>
  );
}

function OpencodeTodosDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeTodos items={[{ title: "Lire les maquettes", state: "done" }, { title: "Intégrer le hero animé", state: "active" }, { title: "Ajouter le marquee de logos", state: "pending" }, { title: "Tester sur mobile", state: "pending" }]} />
    </OpencodeSession>
  );
}

function OpencodePermissionDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodePermission tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </OpencodeSession>
  );
}

function OpencodePermissionDemo2() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodePermission tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </OpencodeSession>
  );
}

function OpencodeSlashMenuDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeSlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </OpencodeSession>
  );
}

function OpencodePromptDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodePrompt placeholder="Demandez quelque chose à l'agent…" model="claude-sonnet-5" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </OpencodeSession>
  );
}

function OpencodePromptDemo2() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodePrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </OpencodeSession>
  );
}

function OpencodeStatusDemo() {
  return (
    <OpencodeSession agent="Opencode" model="claude-sonnet-5" cwd="~/akdesign">
      <OpencodeStatus segments={[{ id: "model", label: "claude-sonnet-5", tone: "model" }, { id: "tokens", label: "48,2 k tokens" }, { id: "cost", label: "0,42 $" }, { id: "mode", label: "auto", tone: "accent", badge: true }]} />
    </OpencodeSession>
  );
}

function AntigravityHeaderDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign" />
  );
}

function AntigravityHeaderDemo2() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function AntigravityMessageDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <AntigravityMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </AntigravitySession>
  );
}

function AntigravityMessageDemo2() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityMessage role="user" text="Explique le composant Shine Border" />
      <AntigravityMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <AntigravityMessage role="note" text="3 fichiers lus" tone="muted" />
    </AntigravitySession>
  );
}

function AntigravityThinkingDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityThinking elapsed={8400} done text="Le hero doit garder le titre serif et l'animation d'entrée." />
    </AntigravitySession>
  );
}

function AntigravityThinkingDemo2() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityThinking elapsed={2300} />
    </AntigravitySession>
  );
}

function AntigravityToolDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityTool tool="Read" args="src/App.tsx" output={"import { Hero } from \\"./hero\\";\\nexport default function App() { … }"} summary="182 lignes" />
    </AntigravitySession>
  );
}

function AntigravityToolDemo2() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityTool tool="Bash" args="npm run build" expanded output={"vite v8.4.1 building…\\n✓ built in 1.84s"} summary="OK" />
    </AntigravitySession>
  );
}

function AntigravityDiffDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </AntigravitySession>
  );
}

function AntigravityTodosDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityTodos items={[{ title: "Lire les maquettes", state: "done" }, { title: "Intégrer le hero animé", state: "active" }, { title: "Ajouter le marquee de logos", state: "pending" }, { title: "Tester sur mobile", state: "pending" }]} />
    </AntigravitySession>
  );
}

function AntigravityPermissionDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityPermission tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </AntigravitySession>
  );
}

function AntigravityPermissionDemo2() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityPermission tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </AntigravitySession>
  );
}

function AntigravitySlashMenuDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravitySlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </AntigravitySession>
  );
}

function AntigravityPromptDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityPrompt placeholder="Demandez quelque chose à l'agent…" model="Gemini 3.5 Pro" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </AntigravitySession>
  );
}

function AntigravityPromptDemo2() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityPrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </AntigravitySession>
  );
}

function AntigravityStatusDemo() {
  return (
    <AntigravitySession agent="Antigravity" model="Gemini 3.5 Pro" cwd="~/akdesign">
      <AntigravityStatus segments={[{ id: "model", label: "Gemini 3.5 Pro", tone: "model" }, { id: "tokens", label: "48,2 k tokens" }, { id: "cost", label: "0,42 $" }, { id: "mode", label: "auto", tone: "accent", badge: true }]} />
    </AntigravitySession>
  );
}

function HermesHeaderDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign" />
  );
}

function HermesHeaderDemo2() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function HermesMessageDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <HermesMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </HermesSession>
  );
}

function HermesMessageDemo2() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesMessage role="user" text="Explique le composant Shine Border" />
      <HermesMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <HermesMessage role="note" text="3 fichiers lus" tone="muted" />
    </HermesSession>
  );
}

function HermesThinkingDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesThinking elapsed={8400} done text="Le hero doit garder le titre serif et l'animation d'entrée." />
    </HermesSession>
  );
}

function HermesThinkingDemo2() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesThinking elapsed={2300} />
    </HermesSession>
  );
}

function HermesToolDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesTool tool="Read" args="src/components/hero.tsx" summary="182 lignes lues" />
      <HermesTool tool="Grep" args={'pattern: "Marquee"'} summary="4 résultats dans 3 fichiers" />
    </HermesSession>
  );
}

function HermesToolDemo2() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesTool tool="Bash" args="npm run build" output={"vite v8.4.1 building for production…\\n✓ 412 modules transformed.\\ndist/index.html  1.2 kB\\ndist/assets/index.js  592 kB\\n✓ built in 1.84s"} summary="Build réussi" />
    </HermesSession>
  );
}

function HermesToolDemo3() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesTool tool="Bash" args="npm test" state="running" streaming output={"RUN  v3.2.0\\n ✓ src/hero.test.tsx (3)"} />
      <HermesTool tool="WebFetch" args="https://knowns-ui.com" state="failed" error="Hôte bloqué par le proxy" />
    </HermesSession>
  );
}

function HermesDiffDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </HermesSession>
  );
}

function HermesTodosDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesTodos items={[{ title: "Lire les maquettes", state: "done" }, { title: "Intégrer le hero animé", state: "active" }, { title: "Ajouter le marquee de logos", state: "pending" }, { title: "Tester sur mobile", state: "pending" }]} />
    </HermesSession>
  );
}

function HermesApprovalDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesApproval tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </HermesSession>
  );
}

function HermesApprovalDemo2() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesApproval tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </HermesSession>
  );
}

function HermesSlashMenuDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesSlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </HermesSession>
  );
}

function HermesPromptDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesPrompt placeholder="Demandez quelque chose à l'agent…" model="Hermes 5 405B" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </HermesSession>
  );
}

function HermesPromptDemo2() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesPrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </HermesSession>
  );
}

function HermesStatusDemo() {
  return (
    <HermesSession agent="Hermes" model="Hermes 5 405B" cwd="~/akdesign">
      <HermesStatus segments={[{ id: "model", label: "Hermes 5 405B", tone: "model" }, { id: "tokens", label: "48,2 k tokens" }, { id: "cost", label: "0,42 $" }, { id: "mode", label: "auto", tone: "accent", badge: true }]} />
    </HermesSession>
  );
}

function PiHeaderDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign" />
  );
}

function PiHeaderDemo2() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign" welcome={{ user: "Brice", tips: ["Tapez / pour voir les commandes", "Maj+Tab change de mode"], whatsNew: ["Nouveaux effets Knowns UI"], headline: "Bienvenue sur AK Design", commands: [{ name: "/init", description: "Créer AGENTS.md" }, { name: "/review", description: "Relire le code" }] }} />
  );
}

function PiMessageDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiMessage role="user" text="Ajoute un marquee de logos sous le hero" />
      <PiMessage role="agent" text="C'est fait : \`Marquee\` défile en boucle avec les logos React, Vite et Tailwind, pause au survol." />
    </PiSession>
  );
}

function PiMessageDemo2() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiMessage role="user" text="Explique le composant Shine Border" />
      <PiMessage role="agent" streaming text="Il fait tourner un \`conic-gradient\` masqué sur la bordure grâce à un angle @property" />
      <PiMessage role="note" text="3 fichiers lus" tone="muted" />
    </PiSession>
  );
}

function PiThinkingDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiThinking elapsed={8400} done text="Le hero doit garder le titre serif et l'animation d'entrée." />
    </PiSession>
  );
}

function PiThinkingDemo2() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiThinking elapsed={2300} />
    </PiSession>
  );
}

function PiToolDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiTool tool="Read" args="src/components/hero.tsx" summary="182 lignes lues" />
      <PiTool tool="Grep" args={'pattern: "Marquee"'} summary="4 résultats dans 3 fichiers" />
    </PiSession>
  );
}

function PiToolDemo2() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiTool tool="Bash" args="npm run build" output={"vite v8.4.1 building for production…\\n✓ 412 modules transformed.\\ndist/index.html  1.2 kB\\ndist/assets/index.js  592 kB\\n✓ built in 1.84s"} summary="Build réussi" />
    </PiSession>
  );
}

function PiToolDemo3() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiTool tool="Bash" args="npm test" state="running" streaming output={"RUN  v3.2.0\\n ✓ src/hero.test.tsx (3)"} />
      <PiTool tool="WebFetch" args="https://knowns-ui.com" state="failed" error="Hôte bloqué par le proxy" />
    </PiSession>
  );
}

function PiDiffDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiDiff path="src/components/hero.tsx" before={"export function Hero() {\\n  return <h1 className=\\"title\\">Bienvenue</h1>;\\n}"} after={"export function Hero() {\\n  return (\\n    <h1 className=\\"title title--serif\\">\\n      New effet : <em>thème complet</em>\\n    </h1>\\n  );\\n}"} />
    </PiSession>
  );
}

function PiPermissionDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiPermission tool="Bash" title="Exécuter npm install" detail="npm install @dnd-kit/core @dnd-kit/sortable" />
    </PiSession>
  );
}

function PiPermissionDemo2() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiPermission tool="Edit" title="Modifier src/components/hero.tsx" detail="+5 −1 lignes" pressed="session" />
    </PiSession>
  );
}

function PiSlashMenuDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiSlashMenu commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} selected={1} />
    </PiSession>
  );
}

function PiPromptDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiPrompt placeholder="Demandez quelque chose à l'agent…" model="claude-sonnet-5" mode="auto" modes={["auto", "plan", "lecture seule"]} commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} onSubmit={() => {}} />
    </PiSession>
  );
}

function PiPromptDemo2() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiPrompt value="/m" commands={[{ name: "help", description: "Lister les commandes" }, { name: "model", args: "<modèle>", description: "Changer de modèle" }, { name: "plan", description: "Planifier sans rien modifier" }, { name: "review", description: "Relire les changements" }, { name: "undo", description: "Annuler le dernier changement" }, { name: "cost", description: "Tokens et coût de la session" }]} readOnly />
    </PiSession>
  );
}

function PiStatusDemo() {
  return (
    <PiSession agent="Pi" model="claude-sonnet-5" cwd="~/akdesign">
      <PiStatus segments={[{ id: "model", label: "claude-sonnet-5", tone: "model" }, { id: "tokens", label: "48,2 k tokens" }, { id: "cost", label: "0,42 $" }, { id: "mode", label: "auto", tone: "accent", badge: true }]} />
    </PiSession>
  );
}

export const demos: Demo[] = [
  { slug: "claude-header", title: "Claude Header", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", ClaudeHeaderDemo), v("Bienvenue", ClaudeHeaderDemo2)], h: 240, fill: true },
  { slug: "claude-message", title: "Claude Message", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", ClaudeMessageDemo), v("Streaming", ClaudeMessageDemo2)], h: 240, fill: true },
  { slug: "claude-thinking", title: "Claude Thinking", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "La ligne de réflexion, puis combien de temps l'agent a réfléchi et son résumé.", variants: [v("Terminée", ClaudeThinkingDemo), v("En cours", ClaudeThinkingDemo2)], h: 240, fill: true },
  { slug: "claude-tool-call", title: "Claude Tool Call", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "Un appel d'outil : Nom(arguments) et son résultat replié, en cours, réussi ou en échec.", variants: [v("Lecture", ClaudeToolCallDemo), v("Shell", ClaudeToolCallDemo2), v("En cours / échec", ClaudeToolCallDemo3)], h: 240, fill: true },
  { slug: "claude-todo-list", title: "Claude Todo List", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "Le plan de l'agent en cases ◻ ◼ ✔ qui se cochent.", variants: [v("Plan", ClaudeTodoListDemo)], h: 240, fill: true },
  { slug: "claude-diff", title: "Claude Diff", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", ClaudeDiffDemo)], h: 240, fill: true },
  { slug: "claude-permission", title: "Claude Permission", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "La demande d'autorisation : la question et les choix numérotés (une fois, pour la session, refuser).", variants: [v("Commande", ClaudePermissionDemo), v("Édition", ClaudePermissionDemo2)], h: 240, fill: true },
  { slug: "claude-slash-menu", title: "Claude Slash Menu", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", ClaudeSlashMenuDemo)], h: 240, fill: true },
  { slug: "claude-prompt", title: "Claude Prompt", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", ClaudePromptDemo), v("Menu « / » ouvert", ClaudePromptDemo2)], h: 240, fill: true },
  { slug: "claude-status", title: "Claude Status", sub: "Claude", item: "agent-cli-claude-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Segments", ClaudeStatusDemo)], h: 240, fill: true },
  { slug: "codex-header", title: "Codex Header", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", CodexHeaderDemo), v("Bienvenue", CodexHeaderDemo2)], h: 240, fill: true },
  { slug: "codex-message", title: "Codex Message", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", CodexMessageDemo), v("Streaming", CodexMessageDemo2)], h: 240, fill: true },
  { slug: "codex-exec", title: "Codex Exec", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "Une commande shell exécutée, mots colorés comme dans le terminal, avec sa sortie.", variants: [v("Réussie", CodexExecDemo), v("Échec", CodexExecDemo2)], h: 240, fill: true },
  { slug: "codex-working", title: "Codex Working", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "La ligne « en cours » avec spinner, temps écoulé et tokens.", variants: [v("En cours", CodexWorkingDemo)], h: 240, fill: true },
  { slug: "codex-diff", title: "Codex Diff", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", CodexDiffDemo)], h: 240, fill: true },
  { slug: "codex-permissions", title: "Codex Permissions", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "La demande d'autorisation du look codex : approuver, toujours, refuser.", variants: [v("Commande", CodexPermissionsDemo), v("Édition", CodexPermissionsDemo2)], h: 240, fill: true },
  { slug: "codex-slash-menu", title: "Codex Slash Menu", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", CodexSlashMenuDemo)], h: 240, fill: true },
  { slug: "codex-prompt", title: "Codex Prompt", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", CodexPromptDemo), v("Menu « / » ouvert", CodexPromptDemo2)], h: 240, fill: true },
  { slug: "codex-status", title: "Codex Status", sub: "Codex", item: "agent-cli-codex-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Segments", CodexStatusDemo)], h: 240, fill: true },
  { slug: "grok-header", title: "Grok Header", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", GrokHeaderDemo), v("Bienvenue", GrokHeaderDemo2)], h: 240, fill: true },
  { slug: "grok-status", title: "Grok Status", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Barre", GrokStatusDemo)], h: 240, fill: true },
  { slug: "grok-message", title: "Grok Message", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", GrokMessageDemo), v("Streaming", GrokMessageDemo2)], h: 240, fill: true },
  { slug: "grok-event", title: "Grok Event", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Un événement de hook (user_prompt_submit, stop…) avec le nombre de hooks exécutés.", variants: [v("Hooks", GrokEventDemo)], h: 240, fill: true },
  { slug: "grok-thought", title: "Grok Thought", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Une pensée de l'agent derrière le rail, en streaming puis terminée.", variants: [v("Terminée", GrokThoughtDemo), v("Streaming", GrokThoughtDemo2)], h: 240, fill: true },
  { slug: "grok-thinking", title: "Grok Thinking", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "La ligne de réflexion, puis combien de temps l'agent a réfléchi et son résumé.", variants: [v("En cours", GrokThinkingDemo)], h: 240, fill: true },
  { slug: "grok-working", title: "Grok Working", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "La ligne « en cours » avec spinner, temps écoulé et tokens.", variants: [v("En cours", GrokWorkingDemo)], h: 240, fill: true },
  { slug: "grok-tool", title: "Grok Tool", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Un appel d'outil dans la grammaire du look : verbe, cible, sortie repliée.", variants: [v("Lecture", GrokToolDemo), v("Shell", GrokToolDemo2), v("En cours / échec", GrokToolDemo3)], h: 240, fill: true },
  { slug: "grok-diff", title: "Grok Diff", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", GrokDiffDemo)], h: 240, fill: true },
  { slug: "grok-permission", title: "Grok Permission", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "La demande d'autorisation : la question et les choix numérotés (une fois, pour la session, refuser).", variants: [v("Commande", GrokPermissionDemo), v("Édition", GrokPermissionDemo2)], h: 240, fill: true },
  { slug: "grok-slash-menu", title: "Grok Slash Menu", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", GrokSlashMenuDemo)], h: 240, fill: true },
  { slug: "grok-prompt", title: "Grok Prompt", sub: "Grok", item: "agent-cli-grok-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", GrokPromptDemo), v("Menu « / » ouvert", GrokPromptDemo2)], h: 240, fill: true },
  { slug: "opencode-header", title: "Opencode Header", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", OpencodeHeaderDemo), v("Bienvenue", OpencodeHeaderDemo2)], h: 240, fill: true },
  { slug: "opencode-message", title: "Opencode Message", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", OpencodeMessageDemo), v("Streaming", OpencodeMessageDemo2)], h: 240, fill: true },
  { slug: "opencode-thinking", title: "Opencode Thinking", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "La ligne de réflexion, puis combien de temps l'agent a réfléchi et son résumé.", variants: [v("Terminée", OpencodeThinkingDemo), v("En cours", OpencodeThinkingDemo2)], h: 240, fill: true },
  { slug: "opencode-tool", title: "Opencode Tool", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "Un appel d'outil dans la grammaire du look : verbe, cible, sortie repliée.", variants: [v("Lecture", OpencodeToolDemo), v("Shell", OpencodeToolDemo2), v("En cours / échec", OpencodeToolDemo3)], h: 240, fill: true },
  { slug: "opencode-diff", title: "Opencode Diff", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", OpencodeDiffDemo)], h: 240, fill: true },
  { slug: "opencode-todos", title: "Opencode Todos", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "La liste de tâches de l'agent avec leur état.", variants: [v("Plan", OpencodeTodosDemo)], h: 240, fill: true },
  { slug: "opencode-permission", title: "Opencode Permission", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "La demande d'autorisation : la question et les choix numérotés (une fois, pour la session, refuser).", variants: [v("Commande", OpencodePermissionDemo), v("Édition", OpencodePermissionDemo2)], h: 240, fill: true },
  { slug: "opencode-slash-menu", title: "Opencode Slash Menu", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", OpencodeSlashMenuDemo)], h: 240, fill: true },
  { slug: "opencode-prompt", title: "Opencode Prompt", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", OpencodePromptDemo), v("Menu « / » ouvert", OpencodePromptDemo2)], h: 240, fill: true },
  { slug: "opencode-status", title: "Opencode Status", sub: "Opencode", item: "agent-cli-opencode-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Segments", OpencodeStatusDemo)], h: 240, fill: true },
  { slug: "antigravity-header", title: "Antigravity Header", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", AntigravityHeaderDemo), v("Bienvenue", AntigravityHeaderDemo2)], h: 240, fill: true },
  { slug: "antigravity-message", title: "Antigravity Message", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", AntigravityMessageDemo), v("Streaming", AntigravityMessageDemo2)], h: 240, fill: true },
  { slug: "antigravity-thinking", title: "Antigravity Thinking", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "La ligne de réflexion, puis combien de temps l'agent a réfléchi et son résumé.", variants: [v("Terminée", AntigravityThinkingDemo), v("En cours", AntigravityThinkingDemo2)], h: 240, fill: true },
  { slug: "antigravity-tool", title: "Antigravity Tool", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "Un appel d'outil dans la grammaire du look : verbe, cible, sortie repliée.", variants: [v("Repliée", AntigravityToolDemo), v("Dépliée", AntigravityToolDemo2)], h: 240, fill: true },
  { slug: "antigravity-diff", title: "Antigravity Diff", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", AntigravityDiffDemo)], h: 240, fill: true },
  { slug: "antigravity-todos", title: "Antigravity Todos", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "La liste de tâches de l'agent avec leur état.", variants: [v("Plan", AntigravityTodosDemo)], h: 240, fill: true },
  { slug: "antigravity-permission", title: "Antigravity Permission", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "La demande d'autorisation : la question et les choix numérotés (une fois, pour la session, refuser).", variants: [v("Commande", AntigravityPermissionDemo), v("Édition", AntigravityPermissionDemo2)], h: 240, fill: true },
  { slug: "antigravity-slash-menu", title: "Antigravity Slash Menu", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", AntigravitySlashMenuDemo)], h: 240, fill: true },
  { slug: "antigravity-prompt", title: "Antigravity Prompt", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", AntigravityPromptDemo), v("Menu « / » ouvert", AntigravityPromptDemo2)], h: 240, fill: true },
  { slug: "antigravity-status", title: "Antigravity Status", sub: "Antigravity", item: "agent-cli-antigravity-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Segments", AntigravityStatusDemo)], h: 240, fill: true },
  { slug: "hermes-header", title: "Hermes Header", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", HermesHeaderDemo), v("Bienvenue", HermesHeaderDemo2)], h: 240, fill: true },
  { slug: "hermes-message", title: "Hermes Message", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", HermesMessageDemo), v("Streaming", HermesMessageDemo2)], h: 240, fill: true },
  { slug: "hermes-thinking", title: "Hermes Thinking", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "La ligne de réflexion, puis combien de temps l'agent a réfléchi et son résumé.", variants: [v("Terminée", HermesThinkingDemo), v("En cours", HermesThinkingDemo2)], h: 240, fill: true },
  { slug: "hermes-tool", title: "Hermes Tool", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "Un appel d'outil dans la grammaire du look : verbe, cible, sortie repliée.", variants: [v("Lecture", HermesToolDemo), v("Shell", HermesToolDemo2), v("En cours / échec", HermesToolDemo3)], h: 240, fill: true },
  { slug: "hermes-diff", title: "Hermes Diff", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", HermesDiffDemo)], h: 240, fill: true },
  { slug: "hermes-todos", title: "Hermes Todos", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "La liste de tâches de l'agent avec leur état.", variants: [v("Plan", HermesTodosDemo)], h: 240, fill: true },
  { slug: "hermes-approval", title: "Hermes Approval", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "Le panneau d'approbation du look hermes avant une action risquée.", variants: [v("Commande", HermesApprovalDemo), v("Édition", HermesApprovalDemo2)], h: 240, fill: true },
  { slug: "hermes-slash-menu", title: "Hermes Slash Menu", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", HermesSlashMenuDemo)], h: 240, fill: true },
  { slug: "hermes-prompt", title: "Hermes Prompt", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", HermesPromptDemo), v("Menu « / » ouvert", HermesPromptDemo2)], h: 240, fill: true },
  { slug: "hermes-status", title: "Hermes Status", sub: "Hermes", item: "agent-cli-hermes-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Segments", HermesStatusDemo)], h: 240, fill: true },
  { slug: "pi-header", title: "Pi Header", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "L'ouverture de session : nom, version, modèle et dossier (avec la carte de bienvenue du look).", variants: [v("Session", PiHeaderDemo), v("Bienvenue", PiHeaderDemo2)], h: 240, fill: true },
  { slug: "pi-message", title: "Pi Message", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "Une ligne de conversation : la demande de l'utilisateur, la réponse de l'agent, en streaming ou non.", variants: [v("Échange", PiMessageDemo), v("Streaming", PiMessageDemo2)], h: 240, fill: true },
  { slug: "pi-thinking", title: "Pi Thinking", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "La ligne de réflexion, puis combien de temps l'agent a réfléchi et son résumé.", variants: [v("Terminée", PiThinkingDemo), v("En cours", PiThinkingDemo2)], h: 240, fill: true },
  { slug: "pi-tool", title: "Pi Tool", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "Un appel d'outil dans la grammaire du look : verbe, cible, sortie repliée.", variants: [v("Lecture", PiToolDemo), v("Shell", PiToolDemo2), v("En cours / échec", PiToolDemo3)], h: 240, fill: true },
  { slug: "pi-diff", title: "Pi Diff", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "Un changement de fichier en lignes numérotées et teintées (ajouts / suppressions).", variants: [v("Avant / après", PiDiffDemo)], h: 240, fill: true },
  { slug: "pi-permission", title: "Pi Permission", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "La demande d'autorisation : la question et les choix numérotés (une fois, pour la session, refuser).", variants: [v("Commande", PiPermissionDemo), v("Édition", PiPermissionDemo2)], h: 240, fill: true },
  { slug: "pi-slash-menu", title: "Pi Slash Menu", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "Le menu des commandes « / » avec descriptions et ligne surlignée.", variants: [v("Commandes", PiSlashMenuDemo)], h: 240, fill: true },
  { slug: "pi-prompt", title: "Pi Prompt", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "La zone de saisie entre deux règles ; taper « / » ouvre le menu des commandes.", variants: [v("Saisie", PiPromptDemo), v("Menu « / » ouvert", PiPromptDemo2)], h: 240, fill: true },
  { slug: "pi-status", title: "Pi Status", sub: "Pi", item: "agent-cli-pi-session", cat: "agent", desc: "Les lignes d'état sous la saisie : modèle, tokens, coût, mode.", variants: [v("Segments", PiStatusDemo)], h: 240, fill: true },
];
`;export{e as default};