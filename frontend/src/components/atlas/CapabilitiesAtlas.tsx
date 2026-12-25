"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Sparkles,
  Workflow,
  Network,
  ScanEye,
  Mic,
  FileSearch,
  BarChart3,
  Cog,
  Layers,
  Pause,
  Play,
} from "lucide-react";
import {
  AI_POSSIBILITIES,
  AI_POSSIBILITIES_INTRO,
  type CapabilityItem,
} from "@/content/site-data";
import { MorphingDialog } from "@/components/motion-primitives/morphing-dialog";
import { OrbitingCircles } from "@/components/magicui/orbiting-circles";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  "generative-ai": Sparkles,
  "agentic-ai": Workflow,
  "machine-learning": Network,
  "computer-vision": ScanEye,
  "voice-intelligence": Mic,
  "document-intelligence": FileSearch,
  "data-intelligence": BarChart3,
  "intelligent-automation": Cog,
  "multimodal-ai": Layers,
};

export function CapabilitiesMorphingIndex({
  items = AI_POSSIBILITIES,
  showIntro = true,
}: {
  items?: CapabilityItem[];
  showIntro?: boolean;
}) {
  const [selected, setSelected] = useState<CapabilityItem | null>(null);

  return (
    <div className="w-full">
      {showIntro && (
        <p className="mb-10 max-w-[54ch] text-base leading-relaxed text-[#4a525d] sm:text-lg">
          {AI_POSSIBILITIES_INTRO}
        </p>
      )}

      <ul className="divide-y divide-black/10 border-y border-black/10">
        {items.map((item) => {
          const Icon = ICONS[item.id] ?? Sparkles;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => setSelected(item)}
                className="group grid w-full grid-cols-12 items-center gap-4 py-6 text-left transition-colors duration-200 hover:bg-black/[0.02] cursor-pointer sm:py-7"
              >
                <span className="col-span-2 font-mono text-xs text-[#636c78] sm:col-span-1">
                  {item.index}
                </span>
                <span className="col-span-8 flex flex-col gap-1 sm:col-span-6">
                  <span className="text-[clamp(1.25rem,2.4vw,2rem)] font-normal tracking-[-0.025em] text-[#111418] transition-colors group-hover:text-[#3b627a]">
                    {item.title}
                  </span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78] sm:hidden">
                    {item.shortTag}
                  </span>
                </span>
                <span className="hidden font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78] sm:col-span-3 sm:block">
                  {item.shortTag}
                </span>
                <span className="col-span-2 flex items-center justify-end gap-3">
                  <Icon
                    className="hidden h-4 w-4 text-[#636c78] transition-colors group-hover:text-[#3b627a] sm:block"
                    strokeWidth={1.5}
                  />
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-black/12 text-[#111418] transition-all group-hover:border-[#3b627a] group-hover:bg-[#3b627a] group-hover:text-white">
                    <ArrowUpRight className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <MorphingDialog
        open={Boolean(selected)}
        onOpenChange={(open) => {
          if (!open) setSelected(null);
        }}
        layoutId={selected ? `cap-${selected.id}` : undefined}
        eyebrow={selected ? `${selected.index} / ${selected.shortTag}` : undefined}
        title={selected?.title ?? ""}
      >
        {selected && (
          <div className="space-y-6">
            <p className="text-base leading-relaxed text-[#4a525d] sm:text-lg">
              {selected.description}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-black/10 pt-5">
              <Badge variant="default">AI Possibility • Approved Copy</Badge>
              {selected.relatedDemoId ? (
                <Link
                  href={`/playground/demos#${selected.relatedDemoId}`}
                  onClick={() => setSelected(null)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#111418] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.06em] text-[#f7f6f2] transition-colors hover:bg-[#3b627a]"
                >
                  Open related simulation
                  <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </Link>
              ) : (
                <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#636c78]">
                  Advisory & engineering capability
                </span>
              )}
            </div>
          </div>
        )}
      </MorphingDialog>
    </div>
  );
}

export function CapabilitiesOrbitExplorer({
  items = AI_POSSIBILITIES,
  forceReducedMotion = false,
}: {
  items?: CapabilityItem[];
  forceReducedMotion?: boolean;
}) {
  const [selected, setSelected] = useState<CapabilityItem>(items[0]);
  const [paused, setPaused] = useState(false);

  const innerItems = items.filter((i) => i.ring === "inner");
  const outerItems = items.filter((i) => i.ring === "outer");

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Desktop/Tablet Orbital Stage */}
      <div className="hidden lg:col-span-7 lg:block">
        <div
          className="relative mx-auto flex h-[500px] w-full max-w-[540px] items-center justify-center overflow-hidden rounded-3xl border border-black/10 bg-[#ffffff]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {/* Center architectural core */}
          <div className="z-10 flex h-28 w-28 flex-col items-center justify-center rounded-full border border-black/15 bg-[#090b0e] text-center text-[#f4f3ef] shadow-sm">
            <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8baec4]">
              9 Domains
            </span>
            <span className="mt-1 text-xs font-medium tracking-tight">
              Intelligence
            </span>
          </div>

          <OrbitingCircles
            radius={115}
            duration={36}
            iconSize={46}
            paused={paused || forceReducedMotion}
            pathClassName="stroke-black/12"
          >
            {innerItems.map((item) => {
              const Icon = ICONS[item.id] ?? Sparkles;
              const isSelected = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  onFocus={() => {
                    setPaused(true);
                    setSelected(item);
                  }}
                  aria-label={`Inspect ${item.title}`}
                  title={item.title}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border transition-all cursor-pointer",
                    isSelected
                      ? "scale-110 border-[#3b627a] bg-[#3b627a] text-white shadow-md"
                      : "border-black/15 bg-[#f7f6f2] text-[#111418] hover:border-[#3b627a]"
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </button>
              );
            })}
          </OrbitingCircles>

          <OrbitingCircles
            radius={196}
            duration={52}
            reverse
            iconSize={46}
            paused={paused || forceReducedMotion}
            pathClassName="stroke-black/10 stroke-dasharray-[3_5]"
          >
            {outerItems.map((item) => {
              const Icon = ICONS[item.id] ?? Sparkles;
              const isSelected = selected.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelected(item)}
                  onFocus={() => {
                    setPaused(true);
                    setSelected(item);
                  }}
                  aria-label={`Inspect ${item.title}`}
                  title={item.title}
                  className={cn(
                    "flex h-11 w-11 items-center justify-center rounded-full border transition-all cursor-pointer",
                    isSelected
                      ? "scale-110 border-[#3b627a] bg-[#3b627a] text-white shadow-md"
                      : "border-black/15 bg-white text-[#111418] hover:border-[#3b627a]"
                  )}
                >
                  <Icon className="h-4 w-4" strokeWidth={1.5} />
                </button>
              );
            })}
          </OrbitingCircles>

          {/* Pause/Resume accessibility control */}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? "Resume orbit animation" : "Pause orbit animation"}
            className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full border border-black/15 bg-[#f7f6f2]/90 px-3 py-1.5 font-mono text-[10px] uppercase tracking-[0.08em] text-[#4a525d] hover:border-black/40 cursor-pointer"
          >
            {paused ? (
              <>
                <Play className="h-3 w-3" /> Play
              </>
            ) : (
              <>
                <Pause className="h-3 w-3" /> Pause
              </>
            )}
          </button>

          <span className="absolute right-4 bottom-4 font-mono text-[10px] uppercase tracking-[0.08em] text-[#636c78]">
            Hover or click any node
          </span>
        </div>
      </div>

      {/* Synchronized Accessible Detail + Direct Selector List */}
      <div className="space-y-6 lg:col-span-5">
        <div
          aria-live="polite"
          className="rounded-2xl border border-black/10 bg-[#090b0e] p-6 text-[#f4f3ef] sm:p-8"
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#8baec4]">
            {selected.index} / {selected.shortTag}
          </p>
          <h3 className="mt-3 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
            {selected.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-[#b2b8c0] sm:text-[15px]">
            {selected.description}
          </p>
          {selected.relatedDemoId && (
            <Link
              href={`/ai-in-action#${selected.relatedDemoId}`}
              className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2 text-xs uppercase tracking-[0.06em] text-[#f4f2ec] transition-colors hover:border-[#02a5e7] hover:text-[#02a5e7]"
            >
              See it in AI in Action
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
          {items.map((item) => {
            const active = selected.id === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelected(item)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left text-sm transition-colors cursor-pointer",
                  active
                    ? "border-[#3b627a]/45 bg-[#3b627a]/[0.08] font-medium text-[#111418]"
                    : "border-transparent hover:border-black/10 hover:bg-black/[0.02] text-[#4a525d]"
                )}
              >
                <span className="flex items-center gap-3">
                  <span className="font-mono text-[11px] text-[#636c78]">
                    {item.index}
                  </span>
                  <span>{item.title}</span>
                </span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[#3b627a]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
