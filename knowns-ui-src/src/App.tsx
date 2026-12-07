import { Component, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState, type ErrorInfo, type ReactNode } from "react";
import { ThemeToggle } from "@/registry/knowns/ui/knowns/theme-toggle";
import { ToastProvider } from "@/registry/knowns/ui/knowns/toast";
import { CATS, DEMOS, UNPUBLISHED } from "./catalog";
import { installCmd, itemTree, loadDemoFile, loadRegistryFile, npmDeps, snippetFor, toProjectPaths } from "./code";
import type { CatId, Demo } from "./types";

const REPO = "https://github.com/knowns-dev/knowns-ui";
const VARIANT_COUNT = DEMOS.reduce((n, d) => n + d.variants.length, 0);
const AGENT_VENDORS = ["Claude", "Codex", "Grok", "Opencode", "Antigravity", "Hermes", "Pi"];

/* ---------- copy + toast ---------- */

let flash: (msg: string) => void = () => {};

async function copy(text: string, msg = "Copié dans le presse-papiers") {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    ta.remove();
  }
  flash(msg);
}

function Flash() {
  const [msg, setMsg] = useState<string | null>(null);
  const t = useRef<number>(0);
  useEffect(() => {
    flash = (m) => {
      setMsg(m);
      window.clearTimeout(t.current);
      t.current = window.setTimeout(() => setMsg(null), 1800);
    };
  }, []);
  return (
    <div className={"ak-flash" + (msg ? " on" : "")} role="status" aria-live="polite">
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5l3 3 7-7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {msg}
    </div>
  );
}

/* ---------- error boundary so one preview never takes the page down ---------- */

class Safe extends Component<{ children: ReactNode; name: string }, { err: Error | null }> {
  state = { err: null as Error | null };
  static getDerivedStateFromError(err: Error) {
    return { err };
  }
  componentDidCatch(err: Error, info: ErrorInfo) {
    console.error(`[aperçu ${this.props.name}]`, err, info.componentStack);
  }
  render() {
    if (this.state.err) return <div className="ak-stage-err">Aperçu indisponible : {this.state.err.message}</div>;
    return this.props.children;
  }
}

/* ---------- lazy mount ---------- */

function useSeen<T extends Element>(margin = "600px") {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return;
    const io = new IntersectionObserver((es) => es.some((e) => e.isIntersecting) && setSeen(true), { rootMargin: margin });
    io.observe(el);
    return () => io.disconnect();
  }, [seen, margin]);
  return [ref, seen] as const;
}

/* ---------- code viewer ---------- */

interface CodeTab { id: string; label: string; group: string; load: () => Promise<string>; lang: string }

function CodeView({ code }: { code: string }) {
  const lines = code.replace(/\n$/, "").split("\n");
  return (
    <pre className="ak-code">
      <code>
        {lines.map((l, i) => (
          <span key={i} className="ak-line">
            <span className="ak-ln" aria-hidden="true">{i + 1}</span>
            <span className="ak-lc">{highlight(l)}</span>
            {"\n"}
          </span>
        ))}
      </code>
    </pre>
  );
}

const TOKEN = /(\/\/.*$|\/\*.*?\*\/|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`|\b(?:import|from|export|default|function|return|const|let|var|if|else|for|while|type|interface|extends|new|await|async|as|typeof|keyof|null|undefined|true|false|in|of|switch|case|break|continue|throw|try|catch|finally|void)\b|<\/?[A-Z][\w.]*|<\/?[a-z][\w-]*|\b\d[\d_.]*\b)/g;

function highlight(line: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  TOKEN.lastIndex = 0;
  while ((m = TOKEN.exec(line))) {
    if (m.index > last) out.push(line.slice(last, m.index));
    const t = m[0];
    const cls = t.startsWith("//") || t.startsWith("/*") ? "c" : /^["'`]/.test(t) ? "s" : /^<\/?[A-Z]/.test(t) ? "t" : /^<\/?[a-z]/.test(t) ? "h" : /^\d/.test(t) ? "n" : "k";
    out.push(<span key={m.index} className={"ak-tk-" + cls}>{t}</span>);
    last = m.index + t.length;
  }
  if (last < line.length) out.push(line.slice(last));
  return out;
}

function CodeModal({ demo, variant, onClose }: { demo: Demo; variant: number; onClose: () => void }) {
  const tabs = useMemo<CodeTab[]>(() => {
    const vr = demo.variants[variant];
    const list: CodeTab[] = [
      { id: "example", label: `Exemple · ${vr.name}`, group: "Utilisation", lang: "tsx", load: async () => snippetFor(await loadDemoFile(demo.file!), vr.fn) },
    ];
    itemTree(demo.item).forEach((it, i) =>
      it.files.forEach((f) =>
        list.push({
          id: f.path,
          label: f.target.replace(/^(components\/ui\/knowns|lib\/knowns)\//, ""),
          group: i === 0 ? `${it.title} (composant)` : `Dépendance · ${it.name}`,
          lang: f.path.split(".").pop() ?? "tsx",
          load: () => loadRegistryFile(f.path),
        }),
      ),
    );
    return list;
  }, [demo, variant]);
  const [active, setActive] = useState(tabs[0].id);
  const [code, setCode] = useState<string>("");
  const [projectPaths, setProjectPaths] = useState(false);
  const dlg = useRef<HTMLDialogElement>(null);
  const tab = tabs.find((t) => t.id === active) ?? tabs[0];

  useEffect(() => {
    let live = true;
    setCode("");
    tab.load().then((c) => live && setCode(c));
    return () => {
      live = false;
    };
  }, [tab]);

  useEffect(() => {
    const d = dlg.current;
    d?.showModal();
    document.documentElement.classList.add("ak-lock");
    return () => document.documentElement.classList.remove("ak-lock");
  }, []);

  const shown = tab.id !== "example" && projectPaths ? toProjectPaths(code) : code;

  const copyAll = async () => {
    const files = tabs.filter((t) => t.id !== "example");
    const texts = await Promise.all(files.map((t) => t.load()));
    const all = files.map((t, i) => `// ===== ${t.group} — ${t.label} =====\n${projectPaths ? toProjectPaths(texts[i]) : texts[i]}`).join("\n\n");
    copy(all, `${files.length} fichiers copiés`);
  };

  const groups = [...new Set(tabs.map((t) => t.group))];
  const deps = npmDeps(demo.item);

  return (
    <dialog ref={dlg} className="ak-modal" onClose={onClose} onClick={(e) => e.target === dlg.current && dlg.current?.close()} aria-label={`Code de ${demo.title}`}>
      <div className="ak-modal-box">
        <header className="ak-modal-head">
          <div>
            <p className="ak-eyebrow-s">Code source officiel · MIT</p>
            <h2 className="ak-modal-title">{demo.title}</h2>
          </div>
          <button type="button" className="ak-icon-btn" onClick={() => dlg.current?.close()} aria-label="Fermer">✕</button>
        </header>
        <div className="ak-install">
          <code>{installCmd(demo.item)}</code>
          <button type="button" className="ak-btn ak-btn-s" onClick={() => copy(installCmd(demo.item), "Commande copiée")}>Copier</button>
        </div>
        {deps.length > 0 && <p className="ak-deps">Paquets npm installés avec : {deps.map((d) => <code key={d}>{d}</code>)}</p>}
        <div className="ak-modal-body">
          <nav className="ak-files" aria-label="Fichiers">
            {groups.map((g) => (
              <div key={g} className="ak-files-group">
                <p>{g}</p>
                {tabs.filter((t) => t.group === g).map((t) => (
                  <button key={t.id} type="button" className={"ak-file" + (t.id === tab.id ? " on" : "")} onClick={() => setActive(t.id)} title={t.id}>
                    {t.label}
                  </button>
                ))}
              </div>
            ))}
          </nav>
          <div className="ak-code-pane">
            <div className="ak-code-bar">
              <span className="ak-code-path">{tab.id === "example" ? "exemple.tsx" : tab.id}</span>
              <div className="ak-code-actions">
                {tab.id !== "example" && (
                  <label className="ak-check">
                    <input type="checkbox" checked={projectPaths} onChange={(e) => setProjectPaths(e.target.checked)} />
                    Chemins projet (@/components)
                  </label>
                )}
                <button type="button" className="ak-btn ak-btn-s" onClick={copyAll}>Tout copier</button>
                <button type="button" className="ak-btn ak-btn-s ak-btn-p" onClick={() => copy(shown, "Fichier copié")} disabled={!code}>Copier ce fichier</button>
              </div>
            </div>
            {code ? <CodeView code={shown} /> : <div className="ak-code-loading">Chargement…</div>}
          </div>
        </div>
      </div>
    </dialog>
  );
}

/* ---------- card ---------- */

function DemoCard({ demo, index, onCode }: { demo: Demo; index: number; onCode: (d: Demo, v: number) => void }) {
  const [variant, setVariant] = useState(0);
  const [run, setRun] = useState(0);
  const [ref, seen] = useSeen<HTMLElement>();
  const V = demo.variants[variant].C;
  const files = useMemo(() => itemTree(demo.item).reduce((n, i) => n + i.files.length, 0), [demo.item]);

  const copyExample = async () => copy(snippetFor(await loadDemoFile(demo.file!), demo.variants[variant].fn), "Exemple copié");

  return (
    <article ref={ref} id={demo.slug} className={"ak-card" + (demo.wide ? " wide" : "")} style={{ ["--i" as string]: index % 6 }} data-seen={seen || undefined}>
      <header className="ak-card-head">
        <div className="ak-card-titles">
          <h3>
            <a href={"#" + demo.slug} className="ak-anchor">{demo.title}</a>
          </h3>
          {demo.sub && <span className="ak-sub">{demo.sub}</span>}
        </div>
        <span className="ak-pill" title="Variantes">{demo.variants.length} {demo.variants.length > 1 ? "variantes" : "variante"}</span>
      </header>
      <p className="ak-desc">{demo.desc}</p>
      {demo.variants.length > 1 && (
        <div className="ak-variants" role="tablist" aria-label={`Variantes de ${demo.title}`}>
          {demo.variants.map((vr, i) => (
            <button key={vr.name} type="button" role="tab" aria-selected={i === variant} className={"ak-variant" + (i === variant ? " on" : "")} onClick={() => setVariant(i)}>
              {vr.name}
            </button>
          ))}
        </div>
      )}
      <div className="ak-stage" style={{ minHeight: demo.h ?? 220 }}>
        <button type="button" className="ak-replay" onClick={() => setRun((r) => r + 1)} aria-label="Rejouer l'aperçu" title="Rejouer">
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M13.5 8a5.5 5.5 0 1 1-1.6-3.9M13.5 2.5v3h-3" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </button>
        {seen ? (
          <Safe key={`${variant}-${run}`} name={demo.slug}>
            <div className={"ak-stage-inner" + (demo.fill ? " fill" : "")}>
              <V />
            </div>
          </Safe>
        ) : (
          <div className="ak-stage-wait" aria-hidden="true" />
        )}
      </div>
      <footer className="ak-card-foot">
        <button type="button" className="ak-btn ak-btn-p" onClick={copyExample}>
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="5" y="5" width="8.5" height="8.5" rx="1.8" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M10.5 3.2V3a1.5 1.5 0 0 0-1.5-1.5H3.5A1.5 1.5 0 0 0 2 3v5.5A1.5 1.5 0 0 0 3.5 10h.3" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
          Copier l'exemple
        </button>
        <button type="button" className="ak-btn" onClick={() => onCode(demo, variant)}>
          <svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><path d="M5.5 4L2 8l3.5 4M10.5 4L14 8l-3.5 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
          Code source · {files}
        </button>
        <button type="button" className="ak-btn ak-btn-ghost" onClick={() => copy(installCmd(demo.item), "Commande d'installation copiée")} title={installCmd(demo.item)}>
          npx
        </button>
      </footer>
    </article>
  );
}

/* ---------- page ---------- */

function useActiveSection(ids: string[]) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => {
        const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (vis[0]) setActive(vis[0].target.id.replace(/^cat-/, ""));
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById("cat-" + id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [ids]);
  return active;
}

function norm(s: string) {
  return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
}

export default function App() {
  const [q, setQ] = useState("");
  const dq = useDeferredValue(q);
  const [code, setCode] = useState<{ demo: Demo; v: number } | null>(null);
  const onCode = useCallback((demo: Demo, v: number) => setCode({ demo, v }), []);

  const filtered = useMemo(() => {
    const n = norm(dq.trim());
    if (!n) return DEMOS;
    return DEMOS.filter((d) => norm(`${d.title} ${d.slug} ${d.desc} ${d.sub ?? ""} ${d.variants.map((x) => x.name).join(" ")}`).includes(n));
  }, [dq]);

  const byCat = useMemo(() => CATS.map((c) => ({ ...c, demos: filtered.filter((d) => d.cat === c.id) })).filter((c) => c.demos.length), [filtered]);
  const ids = useMemo(() => byCat.map((c) => c.id), [byCat]);
  const active = useActiveSection(ids);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = navRef.current?.querySelector<HTMLElement>(`[data-cat="${active}"]`);
    el?.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" });
  }, [active]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement?.tagName !== "INPUT" && document.activeElement?.tagName !== "TEXTAREA") {
        e.preventDefault();
        document.getElementById("ak-q")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  let n = 0;
  return (
    <ToastProvider>
      <div className="ak-page">
        <div className="ak-bg" aria-hidden="true">
          <span className="ak-orb a" />
          <span className="ak-orb b" />
          <span className="ak-orb c" />
          <span className="ak-grid" />
        </div>

        <header className="ak-top">
          <a className="ak-back" href="../#composants">
            <span aria-hidden="true">←</span> AK Design
          </a>
          <div className="ak-brand">
            <span className="ak-dot" /> Alpha Korner <span className="ak-brand-sep">×</span> Knowns UI
          </div>
          <ThemeToggle storageKey="ak-kui-theme" defaultTheme="dark" />
        </header>

        <section className="ak-hero">
          <p className="ak-eyebrow">
            <span className="ak-eyebrow-line" /> Nouveau · {DEMOS.length} effets · {VARIANT_COUNT} variantes · licence MIT
          </p>
          <h1 className="ak-title">
            New effet : <em>thème complet</em>
          </h1>
          <p className="ak-lead">
            Toute la bibliothèque gratuite Knowns UI en rendu direct. Le code des composants est le code source officiel, recopié à l'identique depuis{" "}
            <a href={REPO} target="_blank" rel="noopener">le dépôt open source</a>. Choisissez une variante, copiez son exemple, ou ouvrez le code source complet avec ses dépendances.
          </p>
          <div className="ak-stats">
            <div><b>{DEMOS.length}</b><span>effets</span></div>
            <div><b>{VARIANT_COUNT}</b><span>variantes</span></div>
            <div><b>9</b><span>familles</span></div>
            <div><b>React 19</b><span>+ Tailwind v4</span></div>
          </div>
          <label className="ak-search">
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true"><circle cx="7" cy="7" r="4.8" fill="none" stroke="currentColor" strokeWidth="1.6" /><path d="M10.6 10.6L14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            <input id="ak-q" type="search" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher un effet : marquee, shimmer, calendrier, claude…" aria-label="Rechercher un effet" autoComplete="off" />
            <kbd>/</kbd>
          </label>
        </section>

        <nav ref={navRef} className="ak-cats" aria-label="Familles">
          {byCat.map((c) => (
            <a key={c.id} href={"#cat-" + c.id} data-cat={c.id} className={"ak-cat" + (active === c.id ? " on" : "")}>
              {c.label}
              <small>{c.demos.length}</small>
            </a>
          ))}
        </nav>

        <main className="ak-main">
          {byCat.length === 0 && <p className="ak-empty">Aucun effet ne correspond à « {q} ».</p>}
          {byCat.map((c) => (
            <section key={c.id} id={"cat-" + c.id} className="ak-section" aria-labelledby={"h-" + c.id}>
              <div className="ak-section-head">
                <h2 id={"h-" + c.id}>
                  {c.label} <em>{c.demos.length}</em>
                </h2>
                <p>{c.hint}</p>
              </div>
              {c.id === "agent" ? (
                AGENT_VENDORS.map((vendor) => {
                  const list = c.demos.filter((d) => d.sub === vendor);
                  if (!list.length) return null;
                  return (
                    <div key={vendor} className="ak-vendor">
                      <h3 className="ak-vendor-title">
                        {vendor}-like <small>{list.length} pièces</small>
                      </h3>
                      <div className="ak-grid-cards">
                        {list.map((d) => (
                          <DemoCard key={d.slug} demo={d} index={n++} onCode={onCode} />
                        ))}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="ak-grid-cards">
                  {c.demos.map((d) => (
                    <DemoCard key={d.slug} demo={d} index={n++} onCode={onCode} />
                  ))}
                </div>
              )}
            </section>
          ))}

          {!dq && (
            <section className="ak-section ak-soon" aria-labelledby="h-soon">
              <div className="ak-section-head">
                <h2 id="h-soon">
                  Bientôt en open source <em>{UNPUBLISHED.length}</em>
                </h2>
                <p>Affichés en gratuit sur knowns-ui.com mais leur code n'est pas encore publié dans le dépôt MIT : rien n'est recopié ici tant que la source officielle n'existe pas.</p>
              </div>
              <ul className="ak-soon-list">
                {UNPUBLISHED.map((u) => (
                  <li key={u.slug}>
                    <a href={`https://knowns-ui.com/docs/${u.slug}`} target="_blank" rel="noopener">
                      <b>{u.title}</b>
                      <span>{u.cat}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </main>

        <footer className="ak-foot">
          <p>
            Composants : <a href={REPO} target="_blank" rel="noopener">Knowns UI</a> © 2026 Knowns Lab, licence MIT (texte complet dans <a href="./LICENSE.txt">LICENSE.txt</a>). Logos de marques et de modèles : propriété de leurs détenteurs, non couverts par la licence MIT.
          </p>
          <p>Vitrine et intégration : Alpha Korner · AK Design.</p>
        </footer>
      </div>
      {code && <CodeModal demo={code.demo} variant={code.v} onClose={() => setCode(null)} />}
      <Flash />
    </ToastProvider>
  );
}
