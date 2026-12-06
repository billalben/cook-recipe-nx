"use client";

import { useState, useRef, useId, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionProps {
  label: string;
  children: ReactNode;
  /** Shows a badge so users can see a collapsed section has selections. */
  selectedCount?: number;
  expanded?: boolean;
  defaultExpanded?: boolean;
  onToggle?: (expanded: boolean) => void;
}

export function Accordion({
  label,
  children,
  selectedCount = 0,
  expanded,
  defaultExpanded = false,
  onToggle,
}: AccordionProps) {
  const [internalExpanded, setInternalExpanded] = useState(defaultExpanded);
  const isControlled = expanded !== undefined;
  const isExpanded = isControlled ? expanded : internalExpanded;
  const contentRef = useRef<HTMLDivElement>(null);
  const panelId = useId();

  const handleToggle = () => {
    if (isControlled) {
      onToggle?.(!isExpanded);
    } else {
      setInternalExpanded((prev) => !prev);
    }
  };

  return (
    <div className="border-b border-outline">
      <button
        type="button"
        onClick={handleToggle}
        aria-expanded={isExpanded}
        aria-controls={panelId}
        className="flex w-full items-center justify-between py-3 text-sm font-medium text-on-surface transition-colors hover:text-primary"
      >
        <span className="flex items-center gap-2">
          {label}
          {selectedCount > 0 && (
            <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-on-primary">
              {selectedCount}
              <span className="sr-only"> selected</span>
            </span>
          )}
        </span>
        <ChevronDown
          className={`h-4 w-4 transition-transform duration-200 ${
            isExpanded ? "rotate-180" : ""
          }`}
        />
      </button>
      <div
        ref={contentRef}
        id={panelId}
        aria-hidden={!isExpanded}
        inert={!isExpanded}
        className="grid transition-all duration-200"
        style={{
          gridTemplateRows: isExpanded ? "1fr" : "0fr",
        }}
      >
        <div className="overflow-hidden">
          <div className="pb-3">{children}</div>
        </div>
      </div>
    </div>
  );
}
