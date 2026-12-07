/** Raw sources: the official registry files (verbatim) and the demo files, loaded on demand. */
const registryRaw = import.meta.glob("/registry/**/*.{ts,tsx,md}", { query: "?raw", import: "default" }) as Record<string, () => Promise<string>>;
const demoRaw = import.meta.glob("./demos/*.tsx", { query: "?raw", import: "default" }) as Record<string, () => Promise<string>>;

import registry from "../registry.json";

export interface RegFile { path: string; target: string }
export interface RegItem { name: string; title: string; description: string; dependencies?: string[]; registryDependencies?: string[]; files: RegFile[] }

const items = new Map<string, RegItem>((registry as { items: RegItem[] }).items.map((i) => [i.name, i]));
export const regItem = (name: string) => items.get(name);

export const depName = (url: string) => url.replace(/^https:\/\/ui\.knowns\.dev\/r\//, "").replace(/\.json$/, "");

/** The item, then every registry dependency it pulls in (depth first, once each). */
export function itemTree(name: string): RegItem[] {
  const out: RegItem[] = [];
  const seen = new Set<string>();
  const walk = (n: string) => {
    if (seen.has(n)) return;
    seen.add(n);
    const it = items.get(n);
    if (!it) return;
    out.push(it);
    (it.registryDependencies ?? []).forEach((d) => walk(depName(d)));
  };
  walk(name);
  return out;
}

export function npmDeps(name: string): string[] {
  const s = new Set<string>();
  itemTree(name).forEach((i) => (i.dependencies ?? []).forEach((d) => s.add(d.replace(/@\^?[\d.]+$/, ""))));
  return [...s];
}

export async function loadRegistryFile(path: string): Promise<string> {
  const f = registryRaw["/" + path];
  return f ? f() : `// introuvable : ${path}`;
}

const demoCache = new Map<string, Promise<string>>();
export function loadDemoFile(file: string): Promise<string> {
  const key = `./demos/${file}.tsx`;
  if (!demoCache.has(key)) demoCache.set(key, demoRaw[key]?.() ?? Promise.resolve(""));
  return demoCache.get(key)!;
}

export const installCmd = (item: string) => `npx shadcn@latest add https://ui.knowns.dev/r/${item}.json`;

/** Registry import paths as the shadcn CLI writes them into a project. */
export const toProjectPaths = (s: string) =>
  s.replace(/@\/registry\/knowns\/ui\/knowns\//g, "@/components/ui/knowns/").replace(/@\/registry\/knowns\/lib\/knowns\//g, "@/lib/knowns/");

interface Block { kind: "import" | "const" | "fn" | "other"; names: string[]; text: string; from?: string; specs?: { imported: string; local: string }[]; typeOnly?: boolean }

function splitTop(src: string): Block[] {
  const lines = src.split("\n");
  const blocks: Block[] = [];
  let i = 0;
  while (i < lines.length) {
    const l = lines[i];
    if (/^import\s/.test(l)) {
      let text = l;
      while (!/;\s*$/.test(text) && i + 1 < lines.length) text += "\n" + lines[++i];
      const m = text.match(/^import\s+(type\s+)?\{([\s\S]*?)\}\s+from\s+"([^"]+)";?/);
      if (m) {
        const specs = m[2].split(",").map((x) => x.trim()).filter(Boolean).map((x) => {
          const t = x.replace(/^type\s+/, "");
          const [imported, local] = t.split(/\s+as\s+/);
          return { imported: imported.trim(), local: (local ?? imported).trim() };
        });
        blocks.push({ kind: "import", names: specs.map((s) => s.local), text, from: m[3], specs, typeOnly: !!m[1] });
      } else blocks.push({ kind: "other", names: [], text });
      i++;
      continue;
    }
    const fm = l.match(/^(?:export\s+)?(?:async\s+)?function\s+(\w+)/);
    const cm = l.match(/^(?:export\s+)?(?:const|let|type|interface)\s+(\w+)/);
    if (fm || cm) {
      let text = l;
      // A top-level block runs on while the next lines are indented or close a bracket.
      const cont = (k: number): boolean => {
        const n = lines[k];
        if (n === undefined) return false;
        if (/^(\s+\S|[}\])])/.test(n)) return true;
        return /^\s*$/.test(n) && cont(k + 1) && /^\s+\S/.test(lines[k + 1] ?? "");
      };
      while (i + 1 < lines.length && cont(i + 1)) text += "\n" + lines[++i];
      blocks.push({ kind: fm ? "fn" : "const", names: [(fm ?? cm)![1]], text });
      i++;
      continue;
    }
    i++;
  }
  return blocks;
}

const uses = (text: string, name: string) => new RegExp(`(?<![\\w.])${name.replace(/\$/g, "\\$")}(?!\\w)`).test(text);

/** A self-contained snippet for one variant: its function, the helpers it uses and only the imports it needs. */
export function snippetFor(src: string, fn: string): string {
  const blocks = splitTop(src);
  const fnBlock = blocks.find((b) => b.kind === "fn" && b.names[0] === fn);
  if (!fnBlock) return `// ${fn}`;
  const locals = blocks.filter((b) => (b.kind === "const" || b.kind === "fn") && b !== fnBlock && b.names[0] !== "demos");
  const picked: Block[] = [];
  const queue = [fnBlock.text];
  while (queue.length) {
    const t = queue.shift()!;
    for (const b of locals) {
      if (!picked.includes(b) && uses(t, b.names[0])) {
        picked.push(b);
        queue.push(b.text);
      }
    }
  }
  const body = [...picked.sort((a, b) => blocks.indexOf(a) - blocks.indexOf(b)), fnBlock].map((b) => b.text).join("\n\n");
  const imports = blocks
    .filter((b) => b.kind === "import" && b.from !== "../types")
    .map((b) => {
      const keep = b.specs!.filter((s) => uses(body, s.local));
      if (!keep.length) return "";
      const list = keep.map((s) => (s.imported === s.local ? s.local : `${s.imported} as ${s.local}`)).join(", ");
      return `import ${b.typeOnly ? "type " : ""}{ ${list} } from "${b.from}";`;
    })
    .filter(Boolean)
    .join("\n");
  const code = `${imports}\n\n${body.replace(new RegExp(`^function ${fn}\\b`, "m"), `export default function ${fn}`)}\n`;
  return toProjectPaths(code);
}
