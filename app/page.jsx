"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";

/*
  AYOCIN-style Landing — enhanced (stabilized)
  • Warm beige palette + continuously moving background waves
  • Subtle grain + dust particles
  • Scroll reveal animations (fade-up) — now safely deferred until after mount
  • Magnetic CTA buttons (null-safe)
  • 3D tilt hover on feature cards
  • Dev self-tests (only in development) to validate DOM hooks
  • Keeps the original layout from the screenshot
*/

export default function Page() {
  const mounted = useMounted();
  useScrollReveal(mounted);
  return (
    <div className="min-h-screen bg-[var(--sand)] text-[var(--ink)]" style={rootVars}>
      <GlobalStyles />
      <BackgroundWaves />
      <GrainOverlay />
      <DustParticles />
      <DevSelfTest />

      {/* TOP BAR */}
      <header className="sticky top-0 z-30 border-b border-black/5 backdrop-blur-md bg-[color:var(--sand)/0.6]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between" data-testid="topbar">
          <div className="flex items-center gap-3">
            <b className="tracking-[0.2em] text-xs md:text-sm">AYOCIN</b>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-[13px] text-[color:var(--ink-soft)]">
            <a href="#features" className="link fx-underline">Features</a>
            <a href="#air" className="link fx-underline">Air Purification</a>
            <a href="#light" className="link fx-underline">Light Therapy</a>
            <a href="#company" className="link fx-underline">Company</a>
            <a href="#help" className="link fx-underline">Help Center</a>
          </nav>
          <div className="flex items-center gap-3">
            <button aria-label="more" className="hidden md:inline-flex items-center justify-center w-9 h-9 rounded-full border border-black/10 text-[var(--ink)]/70">⋮</button>
            <Magnetic>
              <Link href="#preorder" className="btn-cta" data-testid="cta">
                Pre‑Order Now
              </Link>
            </Magnetic>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main>
        <section className="relative overflow-hidden">
          <div className="max-w-7xl mx-auto px-4 md:px-6">
            {/* Giant word behind */}
            <h1
              aria-hidden
              className="select-none leading-[0.9] tracking-tight font-extrabold text-[16vw] md:text-[13vw] lg:text-[11vw] text-[color:var(--ink-faint)]/35 pt-10 md:pt-16"
              style={{ letterSpacing: "-0.02em" }}
              data-testid="hero-word"
            >
              ATMOS LAMP
            </h1>

            {/* Row: left bullets + product*/}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mt-2 md:-mt-6" data-testid="hero-grid">
              {/* LEFT – small tagline */}
              <div className="lg:col-span-4 order-2 lg:order-1 reveal" data-testid="left-bullets">
                <ul className="text-sm md:text-base space-y-3 text-[color:var(--ink-soft)] mt-4">
                  <li className="flex items-start gap-2"><span className="mt-1 w-2 h-2 rounded-full bg-[var(--ink)]/70"/> Improving your health & well‑being</li>
                  <li className="flex items-center gap-2"><span className="w-5 text-center">≈</span> Air purification</li>
                  <li className="flex items-center gap-2"><span className="w-5 text-center">☼</span> Full spectrum lighting</li>
                  <li className="flex items-center gap-2"><span className="w-5 text-center">◐</span> Red light therapy</li>
                </ul>

                <p className="mt-12 text-3xl font-semibold text-[color:var(--ink)] max-w-md">
                  Bringing natural light and fresh air inside your home.
                </p>
              </div>

              {/* CENTER – product visual */}
              <div className="lg:col-span-4 order-1 lg:order-2 reveal" data-testid="product-visual">
                <div className="relative max-w-[32rem] mx-auto aspect-[3/5]">
                  <LampVisual />
                </div>
              </div>

              {/* RIGHT – small meta block mimicking the screenshot */}
              <div className="lg:col-span-4 order-3 lg:order-3 flex lg:justify-end reveal" data-testid="right-meta">
                <div className="text-sm text-[color:var(--ink-soft)] space-y-3 mt-4">
                  <div className="flex items-center gap-2"><span className="w-4 h-[1px] bg-[var(--ink)]/40"/> © {new Date().getFullYear()}</div>
                  <div className="flex items-center gap-2"><span className="w-4 h-[1px] bg-[var(--ink)]/40"/> • ATMOS</div>
                </div>
              </div>
            </div>

            {/* Scroll hint */}
            <div className="mt-20 mb-8 text-xs text-[color:var(--ink-soft)]">SCROLL DOWN</div>
          </div>
        </section>

        {/* CONTENT SECTIONS — placeholders to mirror navigation targets */}
        <section id="features" className="py-20">
          <div className="max-w-7xl mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-8">
            {[
              { t: "Air purification", d: "Multi‑stage filtration with quiet operation." },
              { t: "Full spectrum", d: "Balanced light for daily rhythm and focus." },
              { t: "Red light therapy", d: "Targeted wavelengths for recovery." },
            ].map((x) => (
              <article key={x.t} className="p-6 rounded-2xl border border-black/10 bg-white/30 text-[color:var(--ink)]/90 tilt reveal" data-testid={`feature-${x.t}`}>
                <h3 className="font-semibold">{x.t}</h3>
                <p className="mt-2 text-sm text-[color:var(--ink-soft)]">{x.d}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="air" className="py-20 border-t border-black/10">
          <CopyBlock title="Air Purification" text="Layered filter design removes particulates and VOCs while keeping airflow smooth and silent." />
        </section>

        <section id="light" className="py-20 border-t border-black/10">
          <CopyBlock title="Light Therapy" text="Full‑spectrum and red‑light modes calibrated for comfort and efficacy in daily routines." />
        </section>

        <section id="company" className="py-20 border-t border-black/10">
          <CopyBlock title="Company" text="We build calm, thoughtful devices that blend craft and science." />
        </section>

        <section id="help" className="py-20 border-t border-black/10">
          <CopyBlock title="Help Center" text="FAQs, care instructions, and contact options." />
        </section>
      </main>

      {/* FOOTER */}
      <footer className="border-t border-black/10 py-10 text-sm text-[color:var(--ink-soft)]">
        <div className="max-w-7xl mx-auto px-4 md:px-6 flex flex-col md:flex-row items-center justify-between gap-3">
          <div>© {new Date().getFullYear()} — Atmos</div>
          <div className="flex items-center gap-6">
            <Link href="#">Impressum</Link>
            <Link href="#">Privacy</Link>
            <Link href="#">Contact</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------------- */
function CopyBlock({ title, text }) {
  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 reveal" data-testid={`copy-${title.replace(/\s+/g,"-")}`}>
      <h2 className="text-2xl md:text-3xl font-semibold mb-3">{title}</h2>
      <p className="max-w-3xl text-[color:var(--ink-soft)]">{text}</p>
    </div>
  );
}

/* SVG mock matching the screenshot silhouette */
function LampVisual() {
  return (
    <svg viewBox="0 0 300 500" className="w-full h-full drop-shadow-2xl">
      <defs>
        <linearGradient id="wood" x1="0" x2="1">
          <stop offset="0%" stopColor="#5a3d2e" />
          <stop offset="100%" stopColor="#3e2a21" />
        </linearGradient>
        <linearGradient id="amber" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0%" stopColor="#ffd07a" />
          <stop offset="100%" stopColor="#f3a94b" />
        </linearGradient>
        <linearGradient id="shadow" x1="0" x2="1">
          <stop offset="0%" stopColor="#0000" />
          <stop offset="100%" stopColor="#0003" />
        </linearGradient>
      </defs>

      {/* body */}
      <rect x="50" y="60" width="200" height="400" rx="28" fill="url(#amber)" />
      <rect x="50" y="60" width="200" height="400" rx="28" fill="url(#shadow)" />

      {/* vertical inset slot */}
      <rect x="140" y="120" width="20" height="280" rx="10" fill="#6a5246" opacity="0.85" />
      <rect x="145" y="125" width="10" height="270" rx="5" fill="#cbb6a8" />

      {/* wood cap */}
      <path d="M50 70 Q150 30 250 70 v-18 Q150 10 50 52 Z" fill="url(#wood)" />
      <rect x="50" y="46" width="200" height="24" rx="12" fill="url(#wood)" />
    </svg>
  );
}

/* ------------------ Background + FX ------------------ */
function BackgroundWaves() {
  // Canvas with slow-moving soft waves (beige fabric feel)
  const ref = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const canvas = document.createElement("canvas");
    ref.current = canvas;
    canvas.style.position = "fixed";
    canvas.style.inset = "0";
    canvas.style.zIndex = "-50";
    canvas.style.pointerEvents = "none";
    document.body.appendChild(canvas);
    const ctx = canvas.getContext("2d");
    if (!ctx) return () => { canvas.remove(); };
    let DPR = window.devicePixelRatio || 1;

    function fit() {
      DPR = window.devicePixelRatio || 1;
      canvas.width = innerWidth * DPR;
      canvas.height = innerHeight * DPR;
      canvas.style.width = innerWidth + "px";
      canvas.style.height = innerHeight + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    fit();
    window.addEventListener("resize", fit);

    let raf = 0;
    function loop(now) {
      const t = now * 0.0002; // very slow
      ctx.clearRect(0, 0, innerWidth, innerHeight);

      // base gradient
      const g = ctx.createLinearGradient(0, 0, innerWidth, innerHeight);
      g.addColorStop(0, "#efe7db");
      g.addColorStop(1, "#e6dbce");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, innerWidth, innerHeight);

      // moving soft waves (3 layers)
      for (let i = 0; i < 3; i++) {
        const amp = 26 - i * 6;
        const speed = 0.6 + i * 0.2;
        const y0 = innerHeight * (0.25 + i * 0.28);
        ctx.beginPath();
        for (let x = -50; x <= innerWidth + 50; x += 6) {
          const y = y0 + Math.sin(x * 0.004 + t * speed + i) * amp;
          if (x === -50) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(innerWidth + 50, innerHeight + 50);
        ctx.lineTo(-50, innerHeight + 50);
        ctx.closePath();
        ctx.fillStyle = `rgba(210, 190, 170, ${0.06 - i * 0.015})`;
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", fit);
      canvas.remove();
    };
  }, []);

  return null;
}

function GrainOverlay() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-40 opacity-[0.18] mix-blend-multiply" aria-hidden>
      <div className="w-full h-full grain" />
    </div>
  );
}

function DustParticles() {
  const ref = useRef(null);
  useEffect(() => {
    if (typeof window === "undefined") return;
    const c = document.createElement("canvas");
    c.style.position = "fixed";
    c.style.inset = "0";
    c.style.zIndex = "-30";
    c.style.pointerEvents = "none";
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    if (!ctx) return () => { c.remove(); };
    let DPR = window.devicePixelRatio || 1;
    function fit() {
      DPR = window.devicePixelRatio || 1;
      c.width = innerWidth * DPR;
      c.height = innerHeight * DPR;
      c.style.width = innerWidth + "px";
      c.style.height = innerHeight + "px";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    }
    fit();
    window.addEventListener("resize", fit);
    const N = Math.max(20, Math.floor((innerWidth * innerHeight) / 90000));
    const pts = Array.from({ length: N }, () => ({
      x: Math.random() * innerWidth,
      y: Math.random() * innerHeight,
      r: Math.random() * 1.2 + 0.4,
      vx: (Math.random() - 0.5) * 0.03,
      vy: (Math.random() - 0.5) * 0.03,
    }));
    let raf = 0;
    function loop() {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const p of pts) {
        p.x += p.vx * 60; p.y += p.vy * 60;
        if (p.x < -10) p.x = innerWidth + 10; if (p.x > innerWidth + 10) p.x = -10;
        if (p.y < -10) p.y = innerHeight + 10; if (p.y > innerHeight + 10) p.y = -10;
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 14);
        g.addColorStop(0, "rgba(90,70,60,0.15)");
        g.addColorStop(1, "rgba(90,70,60,0)");
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(loop);
    }
    raf = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(raf); window.removeEventListener("resize", fit); c.remove(); };
  }, []);
  return null;
}

/* Scroll reveal — guarded & deferred */
function useScrollReveal(ready) {
  useEffect(() => {
    if (!ready) return;
    if (typeof window === "undefined") return;
    if (!("IntersectionObserver" in window)) return;

    // Defer to next animation frame to ensure DOM has been painted
    const start = () => {
      const els = Array.from(document.querySelectorAll(".reveal"));
      if (els.length === 0) return; // nothing to do
      els.forEach((el) => {
        el.style.opacity = "0";
        el.style.transform = "translateY(10px)";
      });
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const el = e.target ;
              el.style.transition = "opacity .8s ease, transform .8s ease";
              el.style.opacity = "1";
              el.style.transform = "translateY(0)";
              io.unobserve(el);
            }
          });
        },
        { threshold: 0.15 }
      );
      els.forEach((el) => io.observe(el));
    };

    const raf = requestAnimationFrame(start);
    return () => cancelAnimationFrame(raf);
  }, [ready]);
}

/* Magnetic wrapper for CTAs */
function Magnetic({ children }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    function onMove(e) {
      const r = el.getBoundingClientRect();
      const x = e.clientX - (r.left + r.width / 2);
      const y = e.clientY - (r.top + r.height / 2);
      el.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
    }
    function reset() { el.style.transform = "translate(0,0)"; }
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);
    return () => { el.removeEventListener("mousemove", onMove); el.removeEventListener("mouseleave", reset); };
  }, []);
  return <div ref={ref} className="inline-block">{children}</div>;
}

/* ------------------ Styles ------------------ */
function GlobalStyles() {
  return (
    <style>{`
      :root{ --sand:#e9e0d3; --ink:#3a2f2a; --ink-soft:#5c514c; --ink-faint:#4d4039 }
      .btn-cta{ display:inline-flex; align-items:center; gap:.5rem; border-radius:9999px; padding:.625rem 1rem; background:var(--ink); color:var(--sand); font-weight:600; box-shadow:0 8px 40px rgba(58,47,42,.25); transition:transform .2s ease, box-shadow .2s ease }
      .btn-cta:hover{ transform:translateY(-1px); box-shadow:0 12px 50px rgba(58,47,42,.32) }
      .link{ position:relative }
      .fx-underline::after{ content:""; position:absolute; left:0; bottom:-3px; width:100%; height:1px; background:currentColor; transform:scaleX(0); transform-origin:left; transition:transform .25s ease }
      .fx-underline:hover::after{ transform:scaleX(1) }
      /* subtle grain texture */
      .grain{ background-image:url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="160" height="160" viewBox="0 0 160 160"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="table" tableValues="0 0 0 .2 0"/></feComponentTransfer></filter><rect width="100%" height="100%" filter="url(%23n)"/></svg>'); background-size:160px 160px; opacity:.9 }
      /* 3D tilt on cards (with perspective) */
      .tilt{ transform-style:preserve-3d; perspective:800px; transition:transform .2s ease, box-shadow .2s ease }
      .tilt:hover{ transform:rotateX(2deg) rotateY(-2deg) translateY(-1px); box-shadow:0 12px 40px rgba(0,0,0,.08) }
    `}</style>
  );
}

const rootVars = {
  // Palette derived from the screenshot
  "--sand": "#e9e0d3",
  "--ink": "#3a2f2a",
  "--ink-soft": "#5c514c",
  "--ink-faint": "#4d4039",
};

/* ------------------ Dev helpers ------------------ */
function useMounted(){
  const [m,setM] = useState(false);
  useEffect(()=>{ setM(true); },[]);
  return m;
}

function DevSelfTest(){
  useEffect(()=>{
    if (typeof window === "undefined") return;
    if (process.env.NODE_ENV === "production") return;
    const results = [];
    results.push({ name:"has .reveal elements", pass: document.querySelectorAll(".reveal").length > 0 });
    results.push({ name:"IntersectionObserver available", pass: "IntersectionObserver" in window });
    results.push({ name:"CTA exists", pass: !!document.querySelector('[data-testid="cta"]') });
    // Render quick table for dev feedback
    // eslint-disable-next-line no-console
    console.table(results);
  },[]);
  return null;
}
