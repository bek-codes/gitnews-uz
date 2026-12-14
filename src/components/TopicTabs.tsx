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
    <div className="relative z-20 border-b border-white/[0.07] bg-app py-2.5 lg:sticky lg:top-[56px]">
      <nav
        aria-label="Mavzular bo'yicha filtr"
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto"
      >
        <span className="mr-1 hidden shrink-0 items-center gap-1.5 pr-1 text-[9px] font-semibold tracking-[0.18em] text-muted uppercase xl:inline-flex">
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
          className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-dashed border-white/[0.12] text-muted transition hover:border-white/25 hover:bg-surface-2 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60"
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
      className={`inline-flex h-8 shrink-0 items-center gap-1.5 rounded-lg px-3 text-[12px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white/60 ${
        isActive
          ? "bg-ink text-app"
          : "border border-transparent text-muted hover:bg-surface-2 hover:text-ink"
      }`}
    >
      {label}
    </button>
  );
}
