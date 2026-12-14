import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type ReactNode, type RefObject } from "react";
import {
  AppWindow,
  Archive,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Cable,
  Check,
  Fingerprint,
  GitMerge,
  Minus,
  ScrollText,
  Search,
  SlidersHorizontal,
  Workflow,
  X,
  ExternalLink,
} from "lucide-react";
import {
  COMPOSITION,
  INSTANTIATIONS,
  LAYERS,
  LAYER_BY_ID,
  MATURITY_LABEL,
  getInst,
  primaryOn,
  searchInstantiations,
  type Instantiation,
  type LayerId,
  type Maturity,
  type Pointer,
} from "@/lib/catalog";
import { cn } from "@/lib/utils";

type ViewId = "atlas" | "flow";

type SearchState = {
  layer?: LayerId;
  id?: string;
  view: ViewId;
};

const LAYER_ICON = {
  carrier: Archive,
  concept: BookOpen,
  contract: ScrollText,
  implementation: Cable,
  evidence: Fingerprint,
  surface: AppWindow,
  control: SlidersHorizontal,
  orchestration: Workflow,
} as const;

const MATURITY_TONE: Record<Maturity, string> = {
  verified: "text-ok border-ok/40",
  stub: "text-warn border-warn/40",
  scaffold: "text-muted border-line-strong",
  concept: "text-accent border-accent/40",
  archive: "text-subtle border-line",
  lab: "text-warn border-warn/30",
};

export const Route = createFileRoute("/")({
  validateSearch: (raw: Record<string, unknown>): SearchState => ({
    layer: LAYERS.some((layer) => layer.id === raw.layer) ? (raw.layer as LayerId) : undefined,
    id: typeof raw.id === "string" ? raw.id : undefined,
    view: raw.view === "flow" ? "flow" : "atlas",
  }),
  component: Home,
});

function Home() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  const results = useMemo(
    () => searchInstantiations(query, search.layer),
    [query, search.layer],
  );

  const selected = search.id ? getInst(search.id) : undefined;
  const selectedInResults = selected ? results.some((item) => item.id === selected.id) : false;
  const visibleSelected = selectedInResults ? selected : undefined;

  function patch(next: Partial<SearchState>) {
    void navigate({
      search: (prev) => ({
        view: next.view ?? prev.view ?? "atlas",
        layer: "layer" in next ? next.layer : prev.layer,
        id: "id" in next ? next.id : prev.id,
      }),
      replace: true,
    });
  }

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable);
      if (event.key === "/" && !typing) {
        event.preventDefault();
        searchRef.current?.focus();
        return;
      }
      if (event.key === "Escape") {
        if (query) setQuery("");
        else if (search.id) {
          void navigate({
            search: (prev) => ({ ...prev, id: undefined }),
            replace: true,
          });
        } else if (search.layer) {
          void navigate({
            search: (prev) => ({ ...prev, layer: undefined }),
            replace: true,
          });
        }
        searchRef.current?.blur();
        return;
      }
      if (typing) return;
      if (event.key >= "1" && event.key <= "8") {
        const layer = LAYERS[Number(event.key) - 1];
        void navigate({
          search: (prev) => ({
            ...prev,
            view: "atlas",
            layer: prev.layer === layer.id ? undefined : layer.id,
          }),
          replace: true,
        });
        return;
      }
      if (event.key === "j" || event.key === "k" || event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        if (results.length === 0) return;
        const current = visibleSelected ? results.findIndex((item) => item.id === visibleSelected.id) : -1;
        const delta = event.key === "j" || event.key === "ArrowDown" ? 1 : -1;
        const nextIndex =
          current < 0 ? (delta > 0 ? 0 : results.length - 1) : (current + delta + results.length) % results.length;
        void navigate({
          search: (prev) => ({ ...prev, view: "atlas", id: results[nextIndex].id }),
          replace: true,
        });
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [navigate, query, results, search.id, search.layer, visibleSelected]);

  return (
    <div className="atlas-wash min-h-screen">
      <header className="border-b border-line">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex items-start gap-3">
              <Mark />
              <div>
                <p className="font-mono text-xs tracking-widest text-subtle uppercase">
                  Möbii³us / DoinBetter
                </p>
                <h1 className="mt-1 font-display text-3xl font-medium tracking-tight text-fg sm:text-4xl">
                  Orthogonal Atlas
                </h1>
              </div>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted">
              {INSTANTIATIONS.length} prototypes. Eight jobs. The adapter routes differences; it does not erase them.
            </p>
          </div>

          <p className="max-w-3xl text-base leading-relaxed text-muted">
            Each draft felt like a competing operating system at the time it was built. This atlas retasks them: one primary layer, enumerated target sets, then/now attributes, and an explicit keep / drop / compose list.
          </p>

          <div className="flex flex-wrap items-center gap-2">
            <ViewToggle view={search.view} onChange={(view) => patch({ view })} />
            <span className="hidden font-mono text-xs text-subtle md:inline">
              1–8 layers · j/k list · / search
            </span>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <LayerStrip
          active={search.layer}
          onSelect={(layer) =>
            patch({
              layer: search.layer === layer ? undefined : layer,
              view: "atlas",
            })
          }
        />
      </div>

      {search.view === "flow" ? (
        <FlowView onOpen={(id) => patch({ id, view: "atlas" })} />
      ) : (
        <div className="mx-auto grid max-w-7xl gap-6 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:px-8">
          <aside className={cn("min-w-0", visibleSelected ? "hidden lg:block" : "block")}>
            <SearchBar
              inputRef={searchRef}
              query={query}
              count={results.length}
              onQuery={setQuery}
              layer={search.layer}
              onClearLayer={() => patch({ layer: undefined })}
            />
            <InstList
              items={results}
              selectedId={visibleSelected?.id}
              layer={search.layer}
              onSelect={(id) => patch({ id, view: "atlas" })}
            />
          </aside>
          <section className={cn("min-w-0", visibleSelected ? "block" : "hidden lg:block")}>
            {visibleSelected ? (
              <InstDetail
                item={visibleSelected}
                onBack={() => patch({ id: undefined })}
                onOpen={(id) => patch({ id })}
                onLayer={(layer) => patch({ layer, view: "atlas" })}
              />
            ) : (
              <LawPanel />
            )}
          </section>
        </div>
      )}
    </div>
  );
}

function Mark() {
  const heights = ["h-2", "h-3", "h-4", "h-5", "h-6", "h-4", "h-3", "h-5"];
  return (
    <span className="mt-1 inline-flex h-8 items-end gap-0.5" aria-hidden="true">
      {heights.map((height, index) => (
        <span key={index} className={cn("w-0.5 rounded-full bg-accent", height)} />
      ))}
    </span>
  );
}

function ViewToggle({ view, onChange }: { view: ViewId; onChange: (view: ViewId) => void }) {
  return (
    <div className="inline-flex rounded-full border border-line bg-surface p-1">
      {(
        [
          ["atlas", "Atlas"],
          ["flow", "Composition"],
        ] as const
      ).map(([id, label]) => (
        <button
          key={id}
          type="button"
          onClick={() => onChange(id)}
          className={cn(
            "min-h-10 rounded-full px-4 text-sm font-medium transition-colors duration-150",
            view === id ? "bg-fg text-bg" : "text-muted hover:text-fg",
          )}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function LayerStrip({
  active,
  onSelect,
}: {
  active?: LayerId;
  onSelect: (id: LayerId) => void;
}) {
  return (
    <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-8">
      {LAYERS.map((layer) => {
        const Icon = LAYER_ICON[layer.id];
        const count = primaryOn(layer.id).length;
        const isActive = active === layer.id;
        return (
          <button
            key={layer.id}
            type="button"
            aria-pressed={isActive}
            onClick={() => onSelect(layer.id)}
            className={cn(
              "flex min-h-28 flex-col items-start rounded-xl border bg-surface p-3 text-left transition-colors duration-150",
              isActive ? "border-accent bg-elevated" : "border-line hover:border-line-strong",
            )}
          >
            <span className="flex w-full items-center justify-between gap-2">
              <span className="font-mono text-xs text-subtle">{layer.numeral}</span>
              <Icon className="size-3.5 text-accent" strokeWidth={1.75} />
            </span>
            <span className="mt-3 text-sm font-medium text-fg">{layer.name}</span>
            <span className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">{layer.job}</span>
            <span className="mt-auto pt-3 font-mono text-xs tabular-nums text-subtle">
              {count} primary
            </span>
          </button>
        );
      })}
    </div>
  );
}

function SearchBar({
  inputRef,
  query,
  count,
  onQuery,
  layer,
  onClearLayer,
}: {
  inputRef: RefObject<HTMLInputElement | null>;
  query: string;
  count: number;
  onQuery: (value: string) => void;
  layer?: LayerId;
  onClearLayer: () => void;
}) {
  return (
    <div className="mb-3">
      <label className="sr-only" htmlFor="atlas-search">
        Search instantiations
      </label>
      <div className="flex min-h-11 items-center gap-2 rounded-xl border border-line bg-surface px-3">
        <Search className="size-4 shrink-0 text-subtle" strokeWidth={1.75} />
        <input
          id="atlas-search"
          ref={inputRef}
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search attributes, confusions, target sets"
          className="h-11 min-w-0 flex-1 bg-transparent text-sm text-fg outline-none placeholder:text-subtle"
        />
        {query ? (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => onQuery("")}
            className="rounded-full p-1 text-subtle hover:text-fg"
          >
            <X className="size-4" />
          </button>
        ) : null}
      </div>
      <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-subtle">
        <span className="font-mono tabular-nums">{count} shown</span>
        {layer ? (
          <button
            type="button"
            onClick={onClearLayer}
            className="inline-flex min-h-8 items-center gap-1 rounded-full border border-accent/40 bg-elevated px-2.5 text-accent"
          >
            {LAYER_BY_ID[layer].name}
            <X className="size-3" />
          </button>
        ) : (
          <span>all layers</span>
        )}
      </div>
    </div>
  );
}

function InstList({
  items,
  selectedId,
  layer,
  onSelect,
}: {
  items: Instantiation[];
  selectedId?: string;
  layer?: LayerId;
  onSelect: (id: string) => void;
}) {
  if (items.length === 0) {
    return (
      <p className="rounded-xl border border-line bg-surface p-6 text-sm text-muted">
        Nothing matches. Clear the search or pick another layer.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {items.map((item) => {
        const active = item.id === selectedId;
        const secondaryHit = Boolean(layer && item.layer !== layer && item.secondary.includes(layer));
        return (
          <li key={item.id}>
            <button
              type="button"
              aria-current={active ? "true" : undefined}
              onClick={() => onSelect(item.id)}
              className={cn(
                "flex w-full min-h-16 flex-col rounded-xl border px-3 py-3 text-left transition-colors duration-150",
                active ? "border-accent bg-elevated" : "border-line bg-surface hover:border-line-strong",
              )}
            >
              <span className="flex items-start justify-between gap-3">
                <span className="text-sm font-medium text-fg">{item.name}</span>
                <span className={cn("shrink-0 rounded-full border px-2 py-0.5 text-xs", MATURITY_TONE[item.maturity])}>
                  {item.maturity}
                </span>
              </span>
              <span className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-subtle">
                <span>{LAYER_BY_ID[item.layer].name}</span>
                {secondaryHit ? <span>touches {LAYER_BY_ID[layer!].name}</span> : null}
                <span>{item.era}</span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}

function PointerRegistry({ pointers }: { pointers: Pointer[] }) {
  const [kind, setKind] = useState<string>("all");
  const [needle, setNeedle] = useState("");
  const kinds = useMemo(() => Array.from(new Set(pointers.map((pointer) => pointer.kind))), [pointers]);
  const shown = useMemo(() => {
    const q = needle.trim().toLowerCase();
    return pointers.filter((pointer) => {
      if (kind !== "all" && pointer.kind !== kind) return false;
      if (!q) return true;
      return `${pointer.kind} ${pointer.label} ${pointer.href}`.toLowerCase().includes(q);
    });
  }, [pointers, kind, needle]);

  return (
    <Section title="Pointer registry" count={shown.length}>
      <p className="mb-3 text-sm leading-relaxed text-muted">
        Reference IDs only. Opening one leaves this atlas and does not import the body.
      </p>
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center">
        <label className="sr-only" htmlFor="pointer-filter">
          Filter pointers
        </label>
        <input
          id="pointer-filter"
          value={needle}
          onChange={(event) => setNeedle(event.target.value)}
          placeholder="Filter IDs"
          className="min-h-11 w-full rounded-md border border-line bg-elevated px-3 text-sm text-fg placeholder:text-subtle sm:max-w-xs"
        />
        <div className="flex flex-wrap gap-2">
          <FilterChip active={kind === "all"} onClick={() => setKind("all")} label="All" />
          {kinds.map((item) => (
            <FilterChip key={item} active={kind === item} onClick={() => setKind(item)} label={item} />
          ))}
        </div>
      </div>
      <ul className="max-h-80 overflow-auto rounded-lg border border-line">
        {shown.map((pointer) => (
          <li key={pointer.href} className="border-b border-line last:border-b-0">
            <a
              href={pointer.href}
              target="_blank"
              rel="noreferrer"
              className="flex min-h-11 items-center gap-3 px-3 py-2 text-sm hover:bg-elevated"
            >
              <span className="w-16 shrink-0 font-mono text-xs tracking-wide text-subtle uppercase">
                {pointer.kind}
              </span>
              <span className="min-w-0 flex-1 truncate font-mono text-xs text-fg">{pointer.label}</span>
              <ExternalLink className="size-3.5 shrink-0 text-subtle" />
            </a>
          </li>
        ))}
      </ul>
      {shown.length === 0 ? <p className="mt-3 text-sm text-muted">No pointers match.</p> : null}
    </Section>
  );
}

function FilterChip({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "min-h-10 rounded-full border px-3 text-xs capitalize",
        active ? "border-accent/40 text-accent" : "border-line text-muted hover:text-fg",
      )}
    >
      {label}
    </button>
  );
}

function InstDetail({
  item,
  onBack,
  onOpen,
  onLayer,
}: {
  item: Instantiation;
  onBack: () => void;
  onOpen: (id: string) => void;
  onLayer: (id: LayerId) => void;
}) {
  const layer = LAYER_BY_ID[item.layer];
  const Icon = LAYER_ICON[item.layer];

  return (
    <article className="rounded-xl border border-line bg-surface p-4 shadow-panel sm:p-6">
      <div className="mb-5 flex items-start justify-between gap-3">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex min-h-11 items-center gap-2 text-sm text-muted hover:text-fg lg:hidden"
        >
          <ArrowLeft className="size-4" />
          All prototypes
        </button>
        <span className={cn("ml-auto rounded-full border px-2.5 py-1 text-xs", MATURITY_TONE[item.maturity])}>
          {MATURITY_LABEL[item.maturity]}
        </span>
      </div>

      <p className="font-mono text-xs tracking-widest text-subtle uppercase">
        {item.era} · {item.source}
      </p>
      <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-fg sm:text-3xl">{item.name}</h2>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onLayer(item.layer)}
          className="inline-flex min-h-10 items-center gap-2 rounded-full border border-accent/40 bg-elevated px-3 text-sm text-accent"
        >
          <Icon className="size-3.5" strokeWidth={1.75} />
          Primary · {layer.name}
        </button>
        {item.secondary.map((id) => (
          <button
            key={id}
            type="button"
            onClick={() => onLayer(id)}
            className="inline-flex min-h-10 items-center rounded-full border border-line px-3 text-sm text-muted hover:text-fg"
          >
            Also · {LAYER_BY_ID[id].name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <Callout kicker="Then · the confusion" body={item.confusedAs} tone="muted" />
        <Callout kicker="Now · the job" body={item.retaskedTo} tone="accent" />
      </div>

      <Section title="Target set" count={item.targetSet.length}>
        <ol className="grid gap-2 sm:grid-cols-2">
          {item.targetSet.map((target, index) => (
            <li
              key={target}
              className="flex gap-3 rounded-md border border-line bg-elevated px-3 py-3 text-sm leading-relaxed text-fg"
            >
              <span className="font-mono text-xs text-subtle tabular-nums">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span>{target}</span>
            </li>
          ))}
        </ol>
      </Section>

      {item.pointers && item.pointers.length > 0 ? <PointerRegistry pointers={item.pointers} /> : null}

      <Section title="Functional attributes" count={item.attributes.length}>
        <div className="overflow-hidden rounded-lg border border-line">
          <div className="hidden grid-cols-[minmax(0,8rem)_1fr_1fr] border-b border-line bg-elevated px-4 py-2 font-mono text-xs tracking-widest text-subtle uppercase sm:grid">
            <span>Attribute</span>
            <span>Then</span>
            <span>Now</span>
          </div>
          {item.attributes.map((attribute) => (
            <div
              key={attribute.name}
              className="grid gap-3 border-b border-line px-4 py-4 last:border-b-0 sm:grid-cols-[minmax(0,8rem)_1fr_1fr]"
            >
              <div className="text-sm font-medium text-fg">{attribute.name}</div>
              <div>
                <div className="font-mono text-xs tracking-widest text-subtle uppercase sm:hidden">Then</div>
                <p className="text-sm leading-relaxed text-muted">{attribute.then}</p>
              </div>
              <div>
                <div className="font-mono text-xs tracking-widest text-subtle uppercase sm:hidden">Now</div>
                <p className="text-sm leading-relaxed text-fg">{attribute.now}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        <ListCard
          title="Keep"
          icon={<Check className="size-3.5 text-ok" strokeWidth={2} />}
          items={item.keep}
          tone="ok"
        />
        <ListCard
          title="Drop"
          icon={<Minus className="size-3.5 text-danger" strokeWidth={2} />}
          items={item.drop}
          tone="danger"
        />
      </div>

      <Section title="Compose with">
        <div className="flex flex-wrap gap-2">
          {item.composeWith.map((id) => {
            const other = getInst(id);
            if (!other) return null;
            return (
              <button
                key={id}
                type="button"
                onClick={() => onOpen(id)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-line bg-elevated px-3 text-sm text-fg hover:border-line-strong"
              >
                {other.name}
                <ArrowRight className="size-3.5 text-subtle" />
              </button>
            );
          })}
        </div>
      </Section>
    </article>
  );
}

function Callout({
  kicker,
  body,
  tone,
}: {
  kicker: string;
  body: string;
  tone: "muted" | "accent";
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-elevated p-4",
        tone === "accent" ? "border-accent/35" : "border-line",
      )}
    >
      <p className="font-mono text-xs tracking-widest text-subtle uppercase">{kicker}</p>
      <p className={cn("mt-2 text-sm leading-relaxed", tone === "accent" ? "text-fg" : "text-muted")}>{body}</p>
    </div>
  );
}

function Section({
  title,
  count,
  children,
}: {
  title: string;
  count?: number;
  children: ReactNode;
}) {
  return (
    <section className="mt-8">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <h3 className="text-sm font-medium tracking-tight text-fg">{title}</h3>
        {typeof count === "number" ? (
          <span className="font-mono text-xs tabular-nums text-subtle">{count}</span>
        ) : null}
      </div>
      {children}
    </section>
  );
}

function ListCard({
  title,
  icon,
  items,
  tone,
}: {
  title: string;
  icon: ReactNode;
  items: string[];
  tone: "ok" | "danger";
}) {
  return (
    <div
      className={cn(
        "rounded-lg border bg-elevated p-4",
        tone === "ok" ? "border-ok/30" : "border-danger/30",
      )}
    >
      <p className="flex items-center gap-2 text-sm font-medium text-fg">
        {icon}
        {title}
      </p>
      <ul className="mt-3 flex flex-col gap-2">
        {items.map((item) => (
          <li key={item} className="text-sm leading-relaxed text-muted">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

function LawPanel() {
  return (
    <div className="rounded-xl border border-line bg-surface p-4 sm:p-6">
      <p className="font-mono text-xs tracking-widest text-subtle uppercase">Placement law</p>
      <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-fg">
        Carrier ≠ concept ≠ implementation ≠ evidence
      </h2>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">
        Choose a prototype to enumerate its target set and retasked attributes. A HUD saying live is not a test. A share link is a reference ID, not a body. Unsigned math stays unsigned. CRED is logged between people, not gifted by the system.
      </p>
      <ol className="mt-6 grid gap-2 sm:grid-cols-2">
        {LAYERS.map((layer) => (
          <li key={layer.id} className="rounded-md border border-line bg-elevated px-3 py-3">
            <p className="font-mono text-xs text-subtle">
              {layer.numeral} {layer.name}
            </p>
            <p className="mt-1 text-sm text-fg">{layer.job}</p>
            <p className="mt-2 text-xs leading-relaxed text-muted">Confusion: {layer.confusion}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function FlowView({ onOpen }: { onOpen: (id: string) => void }) {
  return (
    <div className="mx-auto grid max-w-7xl gap-8 px-4 pb-16 sm:px-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:px-8">
      <aside>
        <p className="font-mono text-xs tracking-widest text-subtle uppercase">How they compose</p>
        <h2 className="mt-2 font-display text-2xl font-medium tracking-tight text-fg">Unsigned until signed</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          Data does not circulate. Reference IDs do. Control writes stubs first. Surface captures; evidence proves.
        </p>
        <ol className="relative mt-6 border-l border-line pl-5">
          {COMPOSITION.map((hop, index) => (
            <li key={hop.from} className="relative pb-6 last:pb-0">
              <span className="absolute top-1.5 -left-7 size-2.5 rounded-full bg-accent" />
              <p className="font-mono text-xs tabular-nums text-subtle">{String(index + 1).padStart(2, "0")}</p>
              <p className="mt-1 text-sm text-fg">
                {hop.from}
                <span className="text-subtle"> → {hop.to}</span>
              </p>
              <p className="mt-1 text-xs text-muted">via {hop.via}</p>
            </li>
          ))}
        </ol>
      </aside>
      <div className="flex flex-col gap-8">
        {LAYERS.map((layer) => {
          const items = primaryOn(layer.id);
          const Icon = LAYER_ICON[layer.id];
          return (
            <section key={layer.id}>
              <div className="mb-3 flex items-center gap-2">
                <Icon className="size-4 text-accent" strokeWidth={1.75} />
                <h3 className="text-sm font-medium text-fg">
                  {layer.numeral} {layer.name}
                </h3>
                <GitMerge className="size-3.5 text-subtle" />
                <span className="font-mono text-xs text-subtle tabular-nums">{items.length}</span>
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpen(item.id)}
                    className="rounded-lg border border-line bg-surface p-4 text-left hover:border-line-strong"
                  >
                    <p className="text-sm font-medium text-fg">{item.name}</p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-muted">{item.retaskedTo}</p>
                  </button>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
