"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import {
  aiCategories,
  aiServices,
  aiEyebrow,
  aiHeadlineLine1,
  aiHeadlineHighlight,
  aiSubtitle,
  aiCta,
} from "../config/siteData";

export default function AISolutionsSection() {
  const [activeId, setActiveId] = useState(aiCategories[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const active = aiCategories.find((c) => c.id === activeId) ?? aiCategories[0];
  const items = aiServices.filter((s) => s.category === active.id);

  // Arrow keys / Home / End move between tabs (standard tablist behaviour).
  const handleTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = aiCategories.length - 1;
    let next = -1;
    if (e.key === "ArrowRight") next = index === last ? 0 : index + 1;
    else if (e.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = last;
    if (next === -1) return;
    e.preventDefault();
    setActiveId(aiCategories[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <section
      id="ai-solutions"
      className="relative overflow-hidden pt-28 pb-20 lg:pt-32 lg:pb-28"
      style={{
        background:
          "linear-gradient(135deg, var(--brand-navy-dark) 0%, var(--brand-navy) 50%, var(--brand-navy-dark) 100%)",
        fontFamily: "var(--font-raleway), sans-serif",
      }}
    >
      {/* Subtle grid overlay (same treatment as the Contact section) */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        {/* Header */}
        <div className="mb-10 max-w-4xl">
          <div className="mb-4 flex items-center gap-4">
            <span className="h-0.5 w-12" style={{ background: "rgba(255,255,255,0.4)" }} />
            <span className="text-xs font-bold uppercase tracking-widest text-white/60">
              {aiEyebrow}
            </span>
          </div>

          <h2
            className="mb-5 text-3xl font-extrabold leading-tight text-white sm:text-4xl"
            style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
          >
            {aiHeadlineLine1}
            <span className="text-white/70">{aiHeadlineHighlight}</span>
          </h2>

          <p className="max-w-3xl text-base leading-relaxed text-white/60">{aiSubtitle}</p>
        </div>

        {/* Category tabs */}
        <div role="tablist" aria-label="AI service categories" className="mb-6 flex flex-wrap items-center gap-2">
          {aiCategories.map((cat, i) => {
            const selected = cat.id === active.id;
            return (
              <button
                key={cat.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                role="tab"
                id={`ai-tab-${cat.id}`}
                aria-selected={selected}
                aria-controls="ai-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActiveId(cat.id)}
                onKeyDown={(e) => handleTabKeyDown(e, i)}
                className={`cursor-pointer px-4 py-2 text-xs font-bold uppercase tracking-wider transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy-dark ${
                  selected
                    ? "bg-white text-brand-navy"
                    : "border border-white/20 bg-transparent text-white/70 hover:border-white/50 hover:text-white"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        <p className="mb-10 max-w-2xl text-sm leading-relaxed text-white/70">{active.blurb}</p>

        {/* Cards for the active category */}
        <div
          key={active.id}
          id="ai-panel"
          role="tabpanel"
          aria-labelledby={`ai-tab-${active.id}`}
          className={`grid animate-[fade-in-up_0.4s_ease-out_forwards] grid-cols-1 gap-6 motion-reduce:animate-none md:grid-cols-2 ${
            items.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
          }`}
        >
          {items.map((svc) => (
            <article
              key={svc.title}
              className="group relative flex flex-col border border-white/10 bg-white/[0.04] p-8 transition-all duration-500 hover:-translate-y-1 hover:bg-white/[0.07] lg:p-9"
              style={{ borderRadius: "2px" }}
            >
              {/* Top accent – scales in on hover (same as the Services cards) */}
              <div
                className="absolute left-0 right-0 top-0 h-[3px] origin-left scale-x-0 transition-transform duration-500 group-hover:scale-x-100"
                style={{ background: "var(--brand-blue-light)" }}
              />

              <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-sm bg-white/10 text-white transition-all duration-300 group-hover:bg-white group-hover:text-brand-navy">
                {svc.icon}
              </div>

              <h3
                className="mb-3 text-xl font-bold leading-snug text-white"
                style={{ fontFamily: "var(--font-montserrat), sans-serif" }}
              >
                {svc.title}
              </h3>

              <p className="mb-6 text-sm leading-relaxed text-white/70">{svc.desc}</p>

              <ul className="mt-auto space-y-2.5 border-t border-white/10 pt-5">
                {svc.details.map((detail) => (
                  <li key={detail} className="flex items-start gap-3 text-sm font-medium text-white/80">
                    <svg
                      className="mt-0.5 h-4 w-4 shrink-0 text-white/60"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2.5}
                      aria-hidden="true"
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                    {detail}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Closing call to action */}
        <div className="mt-14 flex flex-col gap-6 border-t border-white/10 pt-10 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-base leading-relaxed text-white/70">{aiCta.text}</p>
          <a
            href={aiCta.href}
            className="inline-flex shrink-0 items-center justify-center gap-2 px-8 py-3 text-sm font-bold transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand-navy-dark"
            style={{
              background: "var(--btn-on-dark-bg)",
              color: "var(--btn-on-dark-text)",
            }}
          >
            {aiCta.label}
          </a>
        </div>
      </div>
    </section>
  );
}
