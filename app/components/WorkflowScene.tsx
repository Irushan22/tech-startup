"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { hero } from "../config/siteData";
import { WorkflowIcon } from "./WorkflowIcons";

/* ==========================================================================
   WorkflowScene — isometric 3D "growth staircase" of the service workflow.
   Pure CSS 3D (no WebGL / extra deps).
   - Blocks rise out of the floor one by one on load.
   - A glowing pulse hops from block to block (with a trail).
   - The scene tilts with the mouse; hovering a block previews it,
     clicking pins it. The detail card shows the active step.
   ========================================================================== */

const STEPS = hero.workflow;
const N = STEPS.length;
const BLOCK = 112; // block footprint (px)
const GAP = 172; // distance between block centers (px)
const HEIGHTS = [34, 62, 90, 118]; // block heights — rising like growth
const LIFT = 16; // how far the active block rises (px)
const STEP_MS = 2600; // time each step stays active
const HOP_START = 0.6; // fraction of a step spent resting before hopping on
const HOP_ARC = 80; // peak height of the hop above the straight path (px)
const INTRO_STAGGER = 0.18; // seconds between blocks rising on load
const INTRO_MS = 1400; // when the loop starts after mount
const TRAIL = 6; // number of trail dots behind the pulse
const BASE_RX = 58; // tilt toward viewer (deg)
const BASE_RZ = -45; // isometric turn (deg)
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

const STAGE_W = GAP * (N - 1) + BLOCK;
const centerX = (i: number) => i * GAP + BLOCK / 2;
const heightOf = (i: number) => HEIGHTS[i] ?? HEIGHTS[HEIGHTS.length - 1];
const topZ = (i: number) => heightOf(i) + LIFT + 10;
const easeInOut = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
const clamp01 = (t: number) => Math.min(Math.max(t, 0), 1);

/** Undo the stage rotation so an element faces the camera. */
const FACE_CAMERA = "rotateZ(calc(var(--rz) * -1)) rotateX(calc(var(--rx) * -1))";

/** Where the pulse is at loop progress p (0 … N, measured in steps). */
function pulseAt(p: number) {
  const wrapped = ((p % N) + N) % N;
  const i = Math.floor(wrapped);
  const phase = wrapped - i;

  if (i < N - 1 && phase >= HOP_START) {
    const t = (phase - HOP_START) / (1 - HOP_START);
    const e = easeInOut(t);
    return {
      x: centerX(i) + e * GAP,
      z: topZ(i) + (topZ(i + 1) - topZ(i)) * e + Math.sin(Math.PI * t) * HOP_ARC,
      opacity: 1,
    };
  }

  let opacity = 1;
  if (i === N - 1) opacity = 1 - clamp01((phase - 0.65) / 0.25); // fade out at the end
  if (i === 0) opacity = clamp01(phase / 0.12); // fade back in at the start
  return { x: centerX(i), z: topZ(i), opacity };
}

const pulseTransform = (x: number, z: number) =>
  `translate3d(${x}px, ${BLOCK / 2}px, ${z}px) ${FACE_CAMERA} translate(-50%, -50%)`;

export default function WorkflowScene() {
  const [active, setActive] = useState(0);
  const [built, setBuilt] = useState(false); // blocks have risen
  const [introDone, setIntroDone] = useState(false); // intro finished, loop running
  const [pinned, setPinned] = useState(false);

  const sceneRef = useRef<HTMLDivElement>(null);
  const pulseRef = useRef<HTMLDivElement>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progressRef = useRef(0);
  const activeRef = useRef(0);
  const hoverRef = useRef(false);
  const pinnedRef = useRef(false);
  const runningRef = useRef(false);

  // Intro: raise the blocks, then start the loop.
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const raf = requestAnimationFrame(() => setBuilt(true));
    const t = setTimeout(
      () => {
        setIntroDone(true);
        runningRef.current = !reduceMotion;
      },
      reduceMotion ? 0 : INTRO_MS
    );
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(t);
    };
  }, []);

  // Animation loop: moves the pulse every frame; React state only changes per step.
  useEffect(() => {
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 100); // avoid jumps after a background tab
      last = now;

      if (runningRef.current && !hoverRef.current && !pinnedRef.current) {
        progressRef.current = (progressRef.current + dt / STEP_MS) % N;
      }

      const p = progressRef.current;
      const i = Math.floor(p);
      if (i !== activeRef.current) {
        activeRef.current = i;
        setActive(i);
      }

      const visible = runningRef.current || pinnedRef.current ? 1 : 0;
      const head = pulseAt(p);
      if (pulseRef.current) {
        pulseRef.current.style.transform = pulseTransform(head.x, head.z);
        pulseRef.current.style.opacity = String(head.opacity * visible);
      }
      trailRefs.current.forEach((el, k) => {
        if (!el) return;
        const pt = pulseAt(p - (k + 1) * 0.022);
        el.style.transform = pulseTransform(pt.x, pt.z);
        el.style.opacity = String(pt.opacity * visible * (1 - (k + 1) / (TRAIL + 1)) * 0.6);
      });

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const goTo = (i: number) => {
    progressRef.current = i;
    activeRef.current = i;
    setActive(i);
  };

  const pin = (i: number) => {
    pinnedRef.current = true;
    setPinned(true);
    goTo(i);
  };

  const togglePlay = () => {
    const next = !pinnedRef.current;
    pinnedRef.current = next;
    setPinned(next);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = sceneRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    el.style.setProperty("--rx", `${BASE_RX - ny * 7}deg`);
    el.style.setProperty("--rz", `${BASE_RZ + nx * 9}deg`);
  };

  const handleMouseLeave = () => {
    const el = sceneRef.current;
    if (el) {
      el.style.setProperty("--rx", `${BASE_RX}deg`);
      el.style.setProperty("--rz", `${BASE_RZ}deg`);
    }
    hoverRef.current = false;
  };

  const step = STEPS[active];

  return (
    <div
      ref={sceneRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative h-full w-full select-none"
      style={
        {
          perspective: "1600px",
          "--rx": `${BASE_RX}deg`,
          "--rz": `${BASE_RZ}deg`,
        } as CSSProperties
      }
    >
      {/* Screen-reader version of the flow */}
      <ol className="sr-only">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            Step {i + 1}: {s.title} — {s.description}. {s.points.join(". ")}.
          </li>
        ))}
      </ol>

      <div aria-hidden className="absolute inset-0 flex items-center justify-center">
        {/* Stage — the tilted isometric plane */}
        <div
          className="relative"
          style={{
            width: STAGE_W,
            height: BLOCK,
            transformStyle: "preserve-3d",
            transform: "translate(-40px, 40px) rotateX(var(--rx)) rotateZ(var(--rz))",
            transition: `transform 0.5s ${EASE}`,
          }}
        >
          {/* Floor grid */}
          <div
            className="absolute"
            style={{
              left: -260,
              top: -300,
              width: STAGE_W + 520,
              height: BLOCK + 600,
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.07) 1px, transparent 1px)",
              backgroundSize: "43px 43px",
              maskImage: "radial-gradient(ellipse at center, black 20%, transparent 65%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 20%, transparent 65%)",
            }}
          />

          {/* Connector on the floor */}
          <div
            className="absolute workflow-dash"
            style={{
              left: centerX(0),
              top: BLOCK / 2 - 1,
              width: centerX(N - 1) - centerX(0),
              height: 2,
              transform: "translateZ(1px)",
              backgroundImage: "linear-gradient(90deg, rgba(140,190,240,0.7) 50%, transparent 50%)",
              backgroundSize: "16px 2px",
              opacity: built ? 1 : 0,
              transition: "opacity 1s 0.6s",
            }}
          />

          {/* Step blocks */}
          {STEPS.map((s, i) => {
            const h = built ? heightOf(i) : 0;
            const isActive = introDone && i === active;
            const delay = introDone ? 0 : i * INTRO_STAGGER;
            const rise = `0.9s ${EASE} ${delay}s`;
            return (
              <div
                key={s.title}
                className="absolute top-0 cursor-pointer"
                onMouseEnter={() => {
                  hoverRef.current = true;
                  if (!pinnedRef.current) goTo(i);
                }}
                onMouseLeave={() => {
                  hoverRef.current = false;
                }}
                onClick={() => pin(i)}
                style={{
                  left: i * GAP,
                  width: BLOCK,
                  height: BLOCK,
                  transformStyle: "preserve-3d",
                  transform: `translateZ(${isActive ? LIFT : 0}px)`,
                  transition: `transform 0.6s ${EASE}`,
                }}
              >
                {/* Soft shadow on the floor */}
                <div
                  className="absolute inset-0 rounded-md"
                  style={{
                    transform: `translateZ(${isActive ? 1 - LIFT : 1}px) translate(10px, 10px)`,
                    background: "rgba(5,12,20,0.55)",
                    filter: "blur(10px)",
                    opacity: built ? 1 : 0,
                    transition: `transform 0.6s, opacity ${rise}`,
                  }}
                />

                {/* Front (+y) face */}
                <div
                  className="absolute left-0"
                  style={{
                    top: BLOCK,
                    width: BLOCK,
                    height: h,
                    transformOrigin: "top",
                    transform: "rotateX(90deg)",
                    background: isActive
                      ? "linear-gradient(to bottom, #3a78bf, #2a5a8c)"
                      : "linear-gradient(to bottom, #1d4268, #132b45)",
                    transition: `height ${rise}, background 0.5s`,
                  }}
                />

                {/* Left (-x) face */}
                <div
                  className="absolute top-0"
                  style={{
                    left: -h,
                    width: h,
                    height: BLOCK,
                    transformOrigin: "right",
                    transform: "rotateY(90deg)",
                    background: isActive
                      ? "linear-gradient(to right, #2e66a3, #4685cc)"
                      : "linear-gradient(to right, #17365a, #22496f)",
                    transition: `left ${rise}, width ${rise}, background 0.5s`,
                  }}
                />

                {/* Top face */}
                <div
                  className="absolute inset-0 flex items-center justify-center"
                  style={{
                    transform: `translateZ(${h}px)`,
                    background: isActive
                      ? "linear-gradient(135deg, #7db4ee, #2a6aac)"
                      : "linear-gradient(135deg, #2c5c8e, #1e4670)",
                    boxShadow: isActive
                      ? "0 0 40px rgba(120,180,245,0.75), inset 0 0 0 1px rgba(255,255,255,0.5)"
                      : "inset 0 0 0 1px rgba(255,255,255,0.12)",
                    color: "#ffffff",
                    transition: `transform ${rise}, background 0.5s, box-shadow 0.5s`,
                  }}
                >
                  <div
                    style={{
                      transform: "rotateZ(45deg)",
                      opacity: isActive ? 1 : 0.55,
                      transition: "opacity 0.5s",
                    }}
                  >
                    <WorkflowIcon name={s.icon} />
                  </div>
                </div>

                {/* Floating label (faces the camera) */}
                <div
                  className="absolute"
                  style={{
                    left: BLOCK / 2,
                    top: BLOCK / 2,
                    width: 0,
                    height: 0,
                    transformStyle: "preserve-3d",
                    transform: `translateZ(${h + 24}px) ${FACE_CAMERA}`,
                    transition: `transform ${introDone ? `0.5s ${EASE}` : rise}`,
                  }}
                >
                  <div
                    className="absolute bottom-0 left-0 whitespace-nowrap px-3.5 py-2"
                    style={{
                      transform: `translate(-50%, ${isActive ? -14 : 0}px)`,
                      background: isActive ? "#ffffff" : "rgba(255,255,255,0.08)",
                      border: `1px solid ${isActive ? "#ffffff" : "rgba(255,255,255,0.18)"}`,
                      clipPath: "polygon(8px 0, 100% 0, calc(100% - 8px) 100%, 0 100%)",
                      opacity: built ? (isActive ? 1 : 0.75) : 0,
                      transition: `transform 0.5s ${EASE}, background 0.5s, border-color 0.5s, opacity 0.5s ${introDone ? 0 : delay + 0.5}s`,
                    }}
                  >
                    <div
                      className="text-[10px] font-bold uppercase tracking-[0.18em]"
                      style={{ color: isActive ? "var(--brand-blue-light)" : "rgba(255,255,255,0.6)" }}
                    >
                      Step {String(i + 1).padStart(2, "0")}
                    </div>
                    <div
                      className="text-sm font-extrabold"
                      style={{ color: isActive ? "var(--brand-navy-dark)" : "#ffffff" }}
                    >
                      {s.title}
                    </div>
                    <div
                      className="text-[11px] font-medium"
                      style={{ color: isActive ? "var(--text-secondary)" : "rgba(255,255,255,0.6)" }}
                    >
                      {s.description}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Pulse trail */}
          {Array.from({ length: TRAIL }, (_, k) => (
            <div
              key={k}
              ref={(el) => {
                trailRefs.current[k] = el;
              }}
              className="pointer-events-none absolute left-0 top-0 rounded-full"
              style={{
                width: 10 - k,
                height: 10 - k,
                background: "rgba(160,205,250,1)",
                boxShadow: "0 0 10px 3px rgba(120,180,245,0.6)",
                opacity: 0,
              }}
            />
          ))}

          {/* Pulse */}
          <div
            ref={pulseRef}
            className="pointer-events-none absolute left-0 top-0 rounded-full"
            style={{
              width: 16,
              height: 16,
              background: "#ffffff",
              boxShadow: "0 0 18px 6px rgba(120,180,245,0.85), 0 0 50px 14px rgba(42,106,172,0.6)",
              opacity: 0,
            }}
          />
        </div>
      </div>

      {/* Detail card for the active step */}
      <div
        className="absolute bottom-6 right-8 w-[280px] p-5 text-white"
        style={{
          background: "linear-gradient(160deg, rgba(42,90,140,0.55), rgba(15,31,46,0.75))",
          border: "1px solid rgba(255,255,255,0.14)",
          boxShadow: "0 20px 50px rgba(5,12,20,0.45)",
          clipPath: "polygon(14px 0, 100% 0, 100% calc(100% - 14px), calc(100% - 14px) 100%, 0 100%, 0 14px)",
          opacity: introDone ? 1 : 0,
          transform: introDone ? "translateY(0)" : "translateY(12px)",
          transition: `opacity 0.7s, transform 0.7s ${EASE}`,
        }}
      >
        <div key={active} className="workflow-fade">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold uppercase tracking-[0.18em]" style={{ color: "#a8d0f7" }}>
              Step {String(active + 1).padStart(2, "0")} / {String(N).padStart(2, "0")}
            </span>
            <span
              className="px-2 py-0.5 text-[10px] font-semibold"
              style={{ background: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.8)" }}
            >
              {step.duration}
            </span>
          </div>

          <h3 className="mt-3 text-lg font-extrabold leading-tight">{step.title}</h3>

          <ul className="mt-2.5 space-y-1.5">
            {step.points.map((pt) => (
              <li key={pt} className="flex items-start gap-2 text-[12.5px] leading-snug text-white/80">
                <svg aria-hidden viewBox="0 0 24 24" className="mt-0.5 h-3.5 w-3.5 shrink-0" fill="none" stroke="#7db4ee" strokeWidth={3}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4.5 4.5L19 7.5" />
                </svg>
                {pt}
              </li>
            ))}
          </ul>

          <a
            href={step.href}
            className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-white transition-colors hover:text-[#a8d0f7]"
          >
            {step.linkLabel}
            <svg aria-hidden className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>

        {/* Step dots + play/pause */}
        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3.5">
          <div className="flex items-center gap-1.5">
            {STEPS.map((s, i) => (
              <button
                key={s.title}
                type="button"
                onClick={() => pin(i)}
                aria-label={`Show step ${i + 1}: ${s.title}`}
                aria-current={i === active ? "step" : undefined}
                className="h-1.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                style={{
                  width: i === active ? 22 : 6,
                  background: i === active ? "#ffffff" : "rgba(255,255,255,0.3)",
                }}
              />
            ))}
          </div>
          <button
            type="button"
            onClick={togglePlay}
            aria-label={pinned ? "Play workflow animation" : "Pause workflow animation"}
            className="flex h-7 w-7 cursor-pointer items-center justify-center text-white/70 transition-colors hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
          >
            {pinned ? (
              <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M7 5v14l12-7z" />
              </svg>
            ) : (
              <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor">
                <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
