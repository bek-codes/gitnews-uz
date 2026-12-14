"use client";

import { useState } from "react";
import {
  EXTRA_TOPICS,
  PRIMARY_TOPICS,
  type TopicId,
} from "@/lib/topics";
import { PlusIcon, SlidersIcon } from "./icons";

interface TopicTabsProps {
  activeTopic: TopicId;
  onChange: (topic: TopicId) => void;
}

export function TopicTabs({ activeTopic, onChange }: TopicTabsProps) {
  const [showAll, setShowAll] = useState(false);
  const activeIsExtra = EXTRA_TOPICS.some((topic) => topic.id === activeTopic);
  const extrasVisible = showAll || activeIsExtra;

  return (
    <div className="relative z-20 border-b border-line/70 bg-app/90 py-2.5 backdrop-blur-xl lg:sticky lg:top-[60px]">
      <nav
        aria-label="Mavzular bo'yicha filtr"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
      >
        <span className="mr-1 hidden shrink-0 items-center gap-1.5 pr-1 text-[9px] font-bold tracking-[0.18em] text-muted uppercase xl:inline-flex">
          <SlidersIcon className="size-3.5" />
          Mavzular
        </span>

        {PRIMARY_TOPICS.map((topic) => (
          <TopicButton
            key={topic.id}
            label={topic.label}
            isActive={activeTopic === topic.id}
            onClick={() => onChange(topic.id)}
          />
        ))}

        {extrasVisible &&
          EXTRA_TOPICS.map((topic) => (
            <TopicButton
              key={topic.id}
              label={topic.label}
              isActive={activeTopic === topic.id}
              onClick={() => onChange(topic.id)}
            />
          ))}

        <button
          type="button"
          onClick={() => setShowAll((current) => !current)}
          aria-expanded={extrasVisible}
          aria-label={extrasVisible ? "Qo'shimcha mavzularni yopish" : "Yana mavzular"}
          title={extrasVisible ? "Mavzularni yopish" : "Yana mavzular"}
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-dashed border-line text-muted transition hover:border-emerald-400/40 hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500"
        >
          <PlusIcon
            className={`size-3.5 transition-transform duration-300 ${
              extrasVisible ? "rotate-45" : ""
            }`}
          />
        </button>
      </nav>
    </div>
  );
}

function TopicButton({
  label,
  isActive,
  onClick,
}: {
  label: string;
  isActive: boolean;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={isActive}
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3.5 text-[12px] font-semibold whitespace-nowrap transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-500 ${
        isActive
          ? "bg-gradient-to-r from-emerald-500 to-teal-400 text-slate-950 shadow-lg shadow-emerald-500/20"
          : "border border-transparent text-muted hover:bg-surface-2 hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
