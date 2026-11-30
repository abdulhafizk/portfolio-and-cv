import { useMemo, useState } from "react";
import {
  FiCode,
  FiWind,
  FiFileText,
  FiCpu,
  FiZap,
  FiTerminal,
  FiSmartphone,
  FiLayout,
  FiFigma,
  FiLayers,
  FiGitBranch,
  FiVideo,
  FiDatabase,
  FiServer,
  FiStar,
} from "react-icons/fi";
import { SKILLS_DATA, SKILL_LEVELS } from "../data/portfolioData";
import { useRevealOnScroll } from "../hooks/useRevealOnScroll";
import Reveal from "./Reveal";

const LEVEL_SEGMENTS = {
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
};

function getSkillIcon(name = "") {
  const key = String(name).toLowerCase();
  if (key.includes("html") || key.includes("css")) return FiCode;
  if (key.includes("tailwind")) return FiWind;
  if (key.includes("javascript") || key.includes("js")) return FiFileText;
  if (key.includes("react")) return FiCpu;
  if (key.includes("vite")) return FiZap;
  if (key.includes("typescript") || key.includes("ts")) return FiTerminal;
  if (key.includes("responsive")) return FiSmartphone;
  if (key.includes("wireframe")) return FiLayout;
  if (key.includes("figma")) return FiFigma;
  if (key.includes("design system")) return FiLayers;
  if (key.includes("git")) return FiGitBranch;
  if (key.includes("obs") || key.includes("stream") || key.includes("video"))
    return FiVideo;
  if (key.includes("api") || key.includes("database")) return FiDatabase;
  if (key.includes("node") || key.includes("server")) return FiServer;
  return FiStar;
}

function getCategoryOrder(category = "") {
  const lower = String(category).toLowerCase();
  if (lower.includes("front")) return 1;
  if (lower.includes("back") || lower.includes("tool")) return 2;
  if (lower.includes("desain") || lower.includes("design") || lower.includes("ui"))
    return 3;
  if (lower.includes("other") || lower.includes("another") || lower.includes("lain"))
    return 4;
  return 5;
}

function getCategorySubtitle(category = "") {
  const lower = String(category).toLowerCase();
  if (lower.includes("front")) return "Antarmuka web modern & interaktif";
  if (lower.includes("back") || lower.includes("tool"))
    return "Alur kerja pengembangan & integrasi";
  if (lower.includes("desain") || lower.includes("design") || lower.includes("ui"))
    return "Sistem visual & tata letak adaptif";
  if (lower.includes("other") || lower.includes("another") || lower.includes("lain"))
    return "Operasional siaran & pendukung";
  return "Keterampilan teknis & praktik";
}

function getGridSpan(category = "", index = 0, total = 0) {
  const lower = String(category).toLowerCase();
  if (lower.includes("front")) return "lg:col-span-7";
  if (lower.includes("back") || lower.includes("tool")) return "lg:col-span-5";
  if (lower.includes("desain") || lower.includes("design") || lower.includes("ui"))
    return "lg:col-span-7";
  if (lower.includes("other") || lower.includes("another") || lower.includes("lain"))
    return "lg:col-span-5";
  if (index === total - 1 && total % 2 === 1) return "lg:col-span-12";
  return "lg:col-span-6";
}

export default function Skills() {
  const [activeFilter, setActiveFilter] = useState("Semua");
  const { ref: gridRef, isVisible: gridVisible } = useRevealOnScroll({
    threshold: 0.08,
  });

  const groups = Array.isArray(SKILLS_DATA) ? SKILLS_DATA : [];
  const levels =
    Array.isArray(SKILL_LEVELS) && SKILL_LEVELS.length > 0
      ? SKILL_LEVELS
      : ["Beginner", "Intermediate", "Advanced"];

  const totalSkillsCount = useMemo(
    () =>
      groups.reduce(
        (acc, g) => acc + (Array.isArray(g?.items) ? g.items.length : 0),
        0
      ),
    [groups]
  );

  const filterOptions = useMemo(() => ["Semua", ...levels], [levels]);

  const visibleGroups = useMemo(
    () =>
      groups
        .map((group) => {
          const items = Array.isArray(group?.items) ? group.items : [];
          const filtered = items.filter(
            (skill) => activeFilter === "Semua" || skill.level === activeFilter
          );
          return { group, filtered };
        })
        .filter((entry) => entry.filtered.length > 0)
        .sort(
          (a, b) =>
            getCategoryOrder(a.group.category) - getCategoryOrder(b.group.category)
        ),
    [groups, activeFilter]
  );

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <Reveal className="mb-10">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
            Keahlian & Stack
          </p>

          <div className="mt-2 mb-7 grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-4xl">
                Peta penguasaan{" "}
                <span className="font-editorial text-4xl font-normal italic text-amber-700 dark:text-amber-400 sm:text-5xl">
                  teknologi & desain
                </span>
              </h2>
            </div>

            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm lg:col-span-5">
              Ringkasan teknologi frontend, alur pengembangan, perancangan
              antarmuka, dan keterampilan pendukung yang digunakan dalam praktik.
            </p>
          </div>

          {/* Filter Pills */}
          <div
            role="group"
            aria-label="Filter level keahlian"
            className="flex flex-wrap items-center gap-2"
          >
            {filterOptions.map((level) => {
              const isSelected = activeFilter === level;
              return (
                <button
                  key={level}
                  type="button"
                  onClick={() => setActiveFilter(level)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 active:scale-[0.97] ${
                    isSelected
                      ? "bg-amber-400 text-stone-950 shadow-2xs"
                      : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:-translate-y-0.5 hover:border-amber-500/40 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {level === "Semua" ? `Semua (${totalSkillsCount})` : level}
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Bento Grid Seimbang */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 items-stretch gap-5 lg:grid-cols-12"
        >
          {visibleGroups.map(({ group, filtered }, gIdx) => {
            const colSpan = getGridSpan(
              group.category,
              gIdx,
              visibleGroups.length
            );
            const subtitle = getCategorySubtitle(group.category);

            return (
              <Reveal
                key={group.category || `cat-${gIdx}`}
                delay={gIdx * 50}
                className={`${colSpan} flex flex-col rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-colors duration-200 hover:border-amber-600/35 sm:p-6`}
              >
                <div className="mb-3 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-3.5">
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--text-primary)]">
                      {group.category}
                    </h3>
                    <p className="mt-0.5 text-[11px] text-[var(--text-secondary)]">
                      {subtitle}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                    {filtered.length} Skills
                  </span>
                </div>

                <ul className="divide-y divide-[var(--border-hairline)]/75">
                  {filtered.map((skill, sIdx) => {
                    const Icon = getSkillIcon(skill.name);
                    const segments =
                      typeof skill.segments === "number"
                        ? skill.segments
                        : LEVEL_SEGMENTS[skill.level] || 1;

                    return (
                      <li
                        key={`${skill.name}-${sIdx}`}
                        className="flex items-center justify-between gap-3 py-3 first:pt-1.5 last:pb-1"
                      >
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-amber-600 dark:text-amber-400">
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <span className="truncate text-xs font-semibold text-[var(--text-primary)] sm:text-sm">
                            {skill.name}
                          </span>
                        </div>

                        {/* 3-Segment Compact Progress Bar */}
                        <div className="flex shrink-0 items-center gap-3">
                          <div
                            aria-hidden="true"
                            className="flex items-center gap-1"
                          >
                            {[1, 2, 3].map((step) => {
                              const activeSeg = gridVisible && step <= segments;
                              return (
                                <span
                                  key={step}
                                  style={{
                                    transitionDelay: `${sIdx * 35 + step * 30}ms`,
                                  }}
                                  className={`h-1.5 w-5 rounded-full transition-all duration-300 ${
                                    activeSeg
                                      ? segments === 3
                                        ? "bg-amber-400 shadow-[0_0_8px_rgba(245,158,11,0.45)]"
                                        : segments === 2
                                          ? "bg-amber-400/80"
                                          : "bg-amber-400/55"
                                      : "bg-[var(--border-hairline)]"
                                  }`}
                                />
                              );
                            })}
                          </div>
                          <span className="w-[72px] text-right text-[11px] font-medium text-[var(--text-secondary)]">
                            {skill.level}
                          </span>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}