"use client";

import {
  useState,
  useMemo,
  useCallback,
  useEffect,
  useRef,
  useId,
  useTransition,
  type FormEvent,
  type MouseEvent,
} from "react";
import { useRouter, type ReadonlyURLSearchParams } from "next/navigation";
import { Search, X, Filter } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { FILTER_DATA } from "@/features/filters/filter-data";
import {
  isRadioFilterKey,
  normalizeFilterValue,
} from "@/features/filters/filter-validation";

interface FilterBarInnerProps {
  initialSearchParams: ReadonlyURLSearchParams;
  expandedSections: Set<string>;
  onToggleSection: (sectionKey: string) => void;
}

interface FilterPanelBodyProps {
  /** Only the dialog copy needs an id (for aria-labelledby). */
  headingId?: string;
  searchValue: string;
  onSearchChange: (value: string) => void;
  onSearchSubmit: (e: FormEvent) => void;
  checkedValues: Record<string, string[]>;
  onCheck: (filterKey: string, value: string, isCheckbox: boolean) => void;
  expandedSections: Set<string>;
  onToggleSection: (sectionKey: string) => void;
  activeCount: number;
  canApply: boolean;
  canClear: boolean;
  isPending: boolean;
  onClear: () => void;
  onApply: () => void;
  onClose?: () => void;
}

type CheckedValues = Record<string, string[]>;

function parseCheckedValues(params: URLSearchParams): CheckedValues {
  const values: CheckedValues = {};
  for (const [key, value] of params.entries()) {
    const canonical = normalizeFilterValue(key, value);
    if (!canonical) continue;
    const current = values[key];
    if (isRadioFilterKey(key) && current?.length) continue;
    if (current?.includes(canonical)) continue;
    values[key] = [...(current ?? []), canonical];
  }
  return values;
}

/** Canonical query string for a filter selection (stable order). */
function serializeFilters(search: string, checked: CheckedValues): string {
  const params = new URLSearchParams();
  const query = search.trim().replace(/\s+/g, " ");
  if (query) params.set("q", query);
  for (const section of FILTER_DATA) {
    for (const value of [...(checked[section.key] ?? [])].sort()) {
      params.append(section.key, value);
    }
  }
  return params.toString();
}

function FilterPanelBody({
  headingId,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  checkedValues,
  onCheck,
  expandedSections,
  onToggleSection,
  activeCount,
  canApply,
  canClear,
  isPending,
  onClear,
  onApply,
  onClose,
}: FilterPanelBodyProps) {
  // The sidebar and the mobile dialog render this panel twice. Radio inputs
  // outside a <form> are grouped by `name` across the whole document, so each
  // copy needs its own names or they steal each other's checked state.
  const groupId = useId();

  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="flex items-center justify-between border-b border-outline p-4">
        <h3 id={headingId} className="font-medium text-on-surface">
          Filters
        </h3>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close filters"
            className="flex h-8 w-8 items-center justify-center rounded-full hover:bg-outline-variant"
          >
            <X className="h-5 w-5 text-on-surface" />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <form onSubmit={onSearchSubmit} className="mb-4">
          <div className="flex items-center overflow-hidden rounded-lg border border-outline">
            <Search className="ml-3 h-4 w-4 text-on-surface-variant" />
            <input
              type="search"
              value={searchValue}
              onChange={(e) => onSearchChange(e.target.value)}
              aria-label="Search recipes"
              placeholder="Search recipes..."
              className="flex-1 bg-transparent px-3 py-2.5 text-sm text-on-surface outline-none placeholder:text-on-surface-variant"
            />
          </div>
        </form>

        {FILTER_DATA.map((section) => (
          <Accordion
            key={section.key}
            label={section.label}
            expanded={expandedSections.has(section.key)}
            selectedCount={checkedValues[section.key]?.length ?? 0}
            onToggle={() => onToggleSection(section.key)}
          >
            <div className="space-y-1.5">
              {section.options.map((opt) => {
                const checked = (checkedValues[section.key] ?? []).includes(
                  opt.value,
                );
                return (
                  <label
                    key={opt.value}
                    className={`flex cursor-pointer items-center gap-2.5 rounded px-2 py-1.5 text-sm text-on-surface transition-colors hover:bg-outline-variant ${
                      checked ? "text-primary" : ""
                    }`}
                  >
                    <input
                      type={section.type}
                      name={`${groupId}-${section.key}`}
                      value={opt.value}
                      checked={checked}
                      onChange={() =>
                        onCheck(
                          section.key,
                          opt.value,
                          section.type === "checkbox",
                        )
                      }
                      className="accent-primary"
                    />
                    {opt.label}
                  </label>
                );
              })}
            </div>
          </Accordion>
        ))}
      </div>

      <div className="flex gap-3 border-t border-outline p-4">
        <button
          type="button"
          onClick={onClear}
          disabled={!canClear}
          className="flex-1 rounded-full border border-outline py-2.5 text-sm font-medium text-on-surface transition-colors hover:bg-outline-variant disabled:cursor-not-allowed disabled:opacity-50"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={onApply}
          disabled={!canApply}
          aria-busy={isPending}
          className="flex-1 rounded-full bg-primary py-2.5 text-sm font-medium text-on-primary transition-colors hover:bg-primary/90 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-primary"
        >
          {isPending ? "Applying…" : "Apply"}
          {!isPending && activeCount > 0 && (
            <span className="ml-1.5 text-xs">({activeCount})</span>
          )}
        </button>
      </div>
    </div>
  );
}

export function FilterBarInner({
  initialSearchParams,
  expandedSections,
  onToggleSection,
}: FilterBarInnerProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [isOpen, setIsOpen] = useState(false);
  const [searchValue, setSearchValue] = useState(
    initialSearchParams.get("q") ?? "",
  );
  const [checkedValues, setCheckedValues] = useState<CheckedValues>(() =>
    parseCheckedValues(initialSearchParams),
  );
  // This component is keyed by the URL, so the initial props are the
  // currently applied filters.
  const [appliedQuery] = useState(() =>
    serializeFilters(
      initialSearchParams.get("q") ?? "",
      parseCheckedValues(initialSearchParams),
    ),
  );
  const draftQuery = serializeFilters(searchValue, checkedValues);
  const canApply = !isPending && draftQuery !== appliedQuery;
  const canClear = !isPending && (draftQuery !== "" || appliedQuery !== "");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const activeCount = useMemo(
    () =>
      Object.values(checkedValues).reduce(
        (sum, values) => sum + values.length,
        0,
      ),
    [checkedValues],
  );

  const navigate = useCallback(
    (query: string) => {
      startTransition(() => {
        router.push(query ? `/recipes?${query}` : "/recipes");
      });
    },
    [router],
  );

  const handleApply = useCallback(() => {
    if (!canApply) return;
    navigate(draftQuery);
    setIsOpen(false);
  }, [canApply, draftQuery, navigate]);

  const handleClear = useCallback(() => {
    setSearchValue("");
    setCheckedValues({});
    // Only navigate if filters are actually applied; otherwise just reset
    // the unsaved selection.
    if (appliedQuery !== "") {
      navigate("");
      setIsOpen(false);
    }
  }, [appliedQuery, navigate]);

  const handleSearchSubmit = (e: FormEvent) => {
    e.preventDefault();
    handleApply();
  };

  const handleCheck = useCallback(
    (filterKey: string, value: string, isCheckbox: boolean) => {
      setCheckedValues((prev) => {
        const current = prev[filterKey] ?? [];
        const exists = current.includes(value);
        const updated = isCheckbox
          ? exists
            ? current.filter((v) => v !== value)
            : [...current, value]
          : [value];
        return { ...prev, [filterKey]: updated };
      });
    },
    [],
  );

  const handleBackdropClick = (e: MouseEvent<HTMLDialogElement>) => {
    if (e.target === e.currentTarget) setIsOpen(false);
  };

  const panelProps = {
    searchValue,
    onSearchChange: setSearchValue,
    onSearchSubmit: handleSearchSubmit,
    checkedValues,
    onCheck: handleCheck,
    expandedSections,
    onToggleSection,
    activeCount,
    canApply,
    canClear,
    isPending,
    onClear: handleClear,
    onApply: handleApply,
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className={`fixed right-4 bottom-[calc(var(--mobile-nav-height)+16px)] z-30 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-on-primary shadow-lg transition-transform hover:scale-105 md:hidden ${
          isOpen ? "scale-0" : "scale-100"
        }`}
        aria-label="Open filters"
      >
        <Filter className="h-5 w-5" />
        {activeCount > 0 && (
          <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-on-primary text-xs font-bold text-primary">
            {activeCount}
          </span>
        )}
      </button>

      <aside className="hidden shrink-0 flex-col border-r border-outline bg-surface md:sticky md:top-[var(--header-height)] md:flex md:h-[calc(100vh-var(--header-height))] md:w-[300px] lg:w-[340px]">
        <FilterPanelBody {...panelProps} />
      </aside>

      <dialog
        ref={dialogRef}
        aria-labelledby={headingId}
        onClose={() => setIsOpen(false)}
        onClick={handleBackdropClick}
        className="m-0 ml-auto h-full max-h-none w-[min(100%,400px)] max-w-none flex-col border-y-0 border-r-0 border-l border-outline bg-surface p-0 open:flex md:hidden"
      >
        <FilterPanelBody
          {...panelProps}
          headingId={headingId}
          onClose={() => setIsOpen(false)}
        />
      </dialog>
    </>
  );
}
