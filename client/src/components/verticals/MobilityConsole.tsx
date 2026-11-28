"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { VehicleIcon } from "@/components/brand/Icons";
import { cn } from "@/lib/utils";

/**
 * A wireframe of a fleet operations console. Four tabs, one per capability in
 * the brief, each showing the idea with shapes only (no figures, no names).
 */

type Tab = { id: string; label: string };

function FleetPanel() {
  const rows = [
    { w: "w-28", dot: "bg-green-500" },
    { w: "w-36", dot: "bg-green-500" },
    { w: "w-24", dot: "bg-amber" },
    { w: "w-32", dot: "bg-green-500" },
    { w: "w-20", dot: "bg-green-500" },
  ];
  return (
    <ul className="space-y-2.5">
      {rows.map((row, i) => (
        <li
          key={i}
          className="flex items-center gap-4 rounded-xl border border-indigo-100 bg-white px-4 py-3"
        >
          <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-indigo-100">
            <VehicleIcon size={20} />
          </span>
          <span className="flex-1 space-y-1.5">
            <span className={cn("block h-2 rounded-full bg-indigo-200", row.w)} />
            <span className="block h-2 w-16 rounded-full bg-indigo-100" />
          </span>
          <span className={cn("size-2.5 rounded-full", row.dot)} />
        </li>
      ))}
    </ul>
  );
}

function PlatformPanel() {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="A digital platform connecting mobility, logistics and operations.">
      <g fill="none" stroke="#c8c7d6" strokeWidth="2">
        <path d="M118 60 C 170 60 160 125 200 125" />
        <path d="M118 190 C 170 190 160 125 200 125" />
        <path d="M282 125 L 322 125" />
      </g>
      <g fill="none" stroke="#2ab77c" strokeWidth="2.5" strokeLinecap="round" strokeDasharray="10 190">
        <path d="M118 60 C 170 60 160 125 200 125" className="[animation:bw-line-flow_4s_linear_infinite]" />
        <path d="M118 190 C 170 190 160 125 200 125" className="[animation:bw-line-flow_4s_linear_infinite_-1.5s]" />
        <path d="M282 125 L 322 125" className="[animation:bw-line-flow_4s_linear_infinite_-3s]" />
      </g>
      <g fontFamily="var(--font-display)" fontSize="13" fontWeight="600" textAnchor="middle">
        <rect x="18" y="38" width="100" height="44" rx="12" fill="#ededf2" />
        <text x="68" y="65" fill="#241f5d">Mobility</text>
        <rect x="18" y="168" width="100" height="44" rx="12" fill="#ededf2" />
        <text x="68" y="195" fill="#241f5d">Logistics</text>
        <rect x="118" y="95" width="164" height="60" rx="16" fill="#241f5d" />
        <text x="200" y="130" fill="#ffffff">Digital platform</text>
        <rect x="282" y="103" width="100" height="44" rx="12" fill="#ededf2" />
        <text x="332" y="130" fill="#241f5d">Operations</text>
      </g>
    </svg>
  );
}

function TrackingPanel() {
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="A route on a map with vehicles being tracked.">
      <rect width="400" height="250" rx="14" fill="#f1f1f5" />
      <g stroke="#d3d2df" strokeWidth="1">
        {[50, 100, 150, 200].map((y) => (
          <path key={y} d={`M0 ${y} H400`} />
        ))}
        {[80, 160, 240, 320].map((x) => (
          <path key={x} d={`M${x} 0 V250`} />
        ))}
      </g>
      <path
        d="M30 200 C 100 200 110 120 180 120 C 250 120 250 60 330 60"
        fill="none"
        stroke="#241f5d"
        strokeWidth="3"
        strokeLinecap="round"
      />
      <path
        d="M30 200 C 100 200 110 120 180 120 C 250 120 250 60 330 60"
        fill="none"
        stroke="#35d68f"
        strokeWidth="3"
        strokeLinecap="round"
        strokeDasharray="14 186"
        className="[animation:bw-line-flow_4.5s_linear_infinite]"
      />
      {[
        [30, 200],
        [180, 120],
        [330, 60],
      ].map(([cx, cy], i) => (
        <g key={i}>
          <circle
            cx={cx}
            cy={cy}
            r="10"
            fill="#2ab77c"
            opacity="0.35"
            className="[transform-box:fill-box] [transform-origin:center] [animation:bw-pulse-ring_3s_var(--ease-out-expo)_infinite]"
          />
          <circle cx={cx} cy={cy} r="6" fill="#241f5d" stroke="#fff" strokeWidth="2" />
        </g>
      ))}
    </svg>
  );
}

function InsightsPanel() {
  const bars = [46, 70, 54, 88, 66, 104, 82];
  return (
    <svg viewBox="0 0 400 250" className="h-full w-full" role="img" aria-label="Charts of fleet data turning into insight.">
      <g fill="#ededf2">
        <rect x="14" y="14" width="112" height="46" rx="10" />
        <rect x="144" y="14" width="112" height="46" rx="10" />
        <rect x="274" y="14" width="112" height="46" rx="10" />
      </g>
      <g fill="#d3d2df">
        <rect x="26" y="26" width="48" height="7" rx="3.5" />
        <rect x="156" y="26" width="38" height="7" rx="3.5" />
        <rect x="286" y="26" width="56" height="7" rx="3.5" />
      </g>
      <g fill="#241f5d">
        <rect x="26" y="40" width="30" height="10" rx="3" />
        <rect x="156" y="40" width="40" height="10" rx="3" />
        <rect x="286" y="40" width="24" height="10" rx="3" />
      </g>
      {bars.map((h, i) => (
        <rect
          key={i}
          x={26 + i * 52}
          y={236 - h}
          width="30"
          height={h}
          rx="6"
          fill={i === 5 ? "#2ab77c" : "#d3d2df"}
        />
      ))}
      <path
        d="M41 168 L93 148 L145 162 L197 132 L249 150 L301 112 L353 130"
        fill="none"
        stroke="#241f5d"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const PANELS = [FleetPanel, PlatformPanel, TrackingPanel, InsightsPanel];

export function MobilityConsole({ tabs }: { tabs: readonly Tab[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const move = (to: number) => {
    const next = (to + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowDown" || event.key === "ArrowRight") {
      event.preventDefault();
      move(active + 1);
    } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
      event.preventDefault();
      move(active - 1);
    }
  };

  const Panel = PANELS[active];

  return (
    <div className="overflow-hidden rounded-2xl border border-indigo-100 bg-white shadow-(--shadow-deep)">
      <div className="flex items-center gap-2 border-b border-indigo-100 bg-cloud px-4 py-3">
        <span className="size-2.5 rounded-full bg-indigo-200" />
        <span className="size-2.5 rounded-full bg-indigo-200" />
        <span className="size-2.5 rounded-full bg-indigo-200" />
        <span className="ml-3 font-mono text-[11px] uppercase tracking-[0.14em] text-slate-400">
          Fleet operations
        </span>
      </div>

      <div className="grid md:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]">
        <div
          role="tablist"
          aria-label="Mobility technology capabilities"
          aria-orientation="vertical"
          onKeyDown={onKeyDown}
          className="flex flex-col gap-1.5 border-b border-indigo-100 p-3 md:border-b-0 md:border-r"
        >
          {tabs.map((tab, i) => (
            <button
              key={tab.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`console-tab-${tab.id}`}
              aria-selected={active === i}
              aria-controls="console-panel"
              tabIndex={active === i ? 0 : -1}
              onClick={() => setActive(i)}
              className={cn(
                "flex min-h-11 items-start gap-3 rounded-xl px-4 py-3 text-left font-display text-[14px] font-semibold leading-snug transition-colors duration-200",
                active === i
                  ? "bg-indigo-800 text-white"
                  : "text-indigo-800 hover:bg-indigo-100/70",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 font-mono text-[11px]",
                  active === i ? "text-green-300" : "text-slate-400",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              {tab.label}
            </button>
          ))}
        </div>

        <div
          role="tabpanel"
          id="console-panel"
          aria-labelledby={`console-tab-${tabs[active].id}`}
          className="flex min-h-[20rem] items-center justify-center bg-cloud/60 p-5 sm:p-8"
        >
          <div className="h-64 w-full max-w-md">
            <Panel />
          </div>
        </div>
      </div>
    </div>
  );
}
