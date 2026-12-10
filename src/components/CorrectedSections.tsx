"use client";
import { useRef, useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/content/portfolio";
import { techGroups } from "@/content/technologies";

gsap.registerPlugin(ScrollTrigger);

export function WorkList() {
  const [active, setActive] = useState<number | null>(null);
  const preview = useRef<HTMLDivElement>(null);
  useEffect(
    () => () => {
      if (preview.current) gsap.killTweensOf(preview.current);
    },
    [],
  );
  const index = active ?? 0;
  const project = projects[index];
  return (
    <section id="work" className="work work-corrected section">
      <div className="reference-inner">
        <div className="section-top mono">
          <span>SELECTED PROJECTS / 2026</span>
          <span>ENGINEERING & PRODUCT</span>
        </div>
        <h2 className="reference-heading">
          SELECTED <em>works</em>
        </h2>
        <span className="mint-rule" />
        <div
          className="work-rows"
          onPointerMove={(e) => {
            if (
              e.pointerType === "touch" ||
              !preview.current ||
              matchMedia("(prefers-reduced-motion:reduce)").matches
            )
              return;
            gsap.to(preview.current, {
              x: Math.max(20, Math.min(innerWidth - 420, e.clientX - 200)),
              y: Math.max(20, Math.min(innerHeight - 300, e.clientY - 125)),
              rotation: (e.clientX / innerWidth - 0.5) * 9,
              duration: 0.65,
              ease: "power3.out",
              overwrite: true,
            });
          }}
          onPointerLeave={() => setActive(null)}
        >
          {projects.map((p, i) => (
            <Link
              key={p.slug}
              href={`/projects/${p.slug}`}
              className="work-row"
              onPointerEnter={(e) => {
                if (e.pointerType === "touch") return;
                if (preview.current)
                  gsap.set(preview.current, {
                    x: Math.max(20, Math.min(innerWidth - 420, e.clientX - 200)),
                    y: Math.max(20, Math.min(innerHeight - 300, e.clientY - 125)),
                  });
                setActive(i);
              }}
              onFocus={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                if (preview.current)
                  gsap.set(preview.current, {
                    x: Math.max(16, Math.min(innerWidth - 416, r.right - 420)),
                    y: Math.max(16, Math.min(innerHeight - 296, r.top)),
                    rotation: -4,
                  });
                setActive(i);
              }}
              onBlur={() => setActive(null)}
            >
              <span className="row-index mono">0{i + 1}</span>
              <div className="row-copy">
                <h3>{p.name}</h3>
                <div className="row-technologies">
                  {p.stack.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <p>{p.status}</p>
              </div>
              <span className="row-action mono">VIEW PROJECT →</span>
              <div className="mobile-project-preview">
                {p.image ? (
                  <Image
                    src={p.image}
                    alt={`${p.name} live project homepage, captured November 2026`}
                    width={720}
                    height={450}
                    sizes="(max-width:767px) 90vw,400px"
                  />
                ) : (
                  <div className="editorial-preview">
                    <span className="mono">EDITORIAL PROJECT GRAPHIC</span>
                    <strong>{p.name}</strong>
                    <span>{p.kind}</span>
                  </div>
                )}
              </div>
            </Link>
          ))}
          <div
            ref={preview}
            className={`floating-project ${active !== null ? "is-visible" : ""}`}
            aria-hidden="true"
          >
            {project.image ? (
              <Image
                src={project.image}
                alt=""
                width={720}
                height={450}
                sizes="(max-width:767px) 90vw,400px"
              />
            ) : (
              <div className="editorial-preview">
                <span className="mono">EDITORIAL PROJECT GRAPHIC</span>
                <strong>{project.name}</strong>
                <span>{project.kind}</span>
              </div>
            )}
            <span className="floating-label mono">EXPLORE ↗</span>
          </div>
        </div>
        <Link className="text-link" href="/projects">
          All case studies →
        </Link>
      </div>
    </section>
  );
}

export function TechStack() {
  const [selected, setSelected] = useState("All Categories");
  const logos = useRef(new Map<string, HTMLElement>());

  /* One forward turn (0° → 360°), then a smooth return to rest
     (360° → 0°). ~1.0s total. Rapid re-entry restarts cleanly. */
  const spin = (name: string, pointerType: string) => {
    if (
      pointerType === "touch" ||
      matchMedia("(prefers-reduced-motion:reduce)").matches
    )
      return;
    const img = logos.current.get(name);
    if (!img) return;
    img.dataset.spinning = "1";
    gsap.killTweensOf(img);
    gsap
      .timeline({
        onComplete: () => {
          gsap.set(img, { rotation: 0 });
          delete img.dataset.spinning;
        },
      })
      .fromTo(
        img,
        { rotation: 0 },
        { rotation: 360, duration: 0.58, ease: "power2.inOut" },
      )
      .to(img, { rotation: 0, duration: 0.42, ease: "power2.out" });
  };

  const groups =
    selected === "All Categories"
      ? techGroups
      : techGroups.filter((g) => g.name === selected);
  const count = groups.reduce((sum, g) => sum + g.items.length, 0);

  /* Filtering changes this section's height. Wait for React to commit
     and the layout to settle, then refresh every ScrollTrigger so
     downstream sections (journey, experience, contact) can never stay
     hidden behind stale trigger positions. */
  useEffect(() => {
    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => ScrollTrigger.refresh());
    });
    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [selected]);

  return (
    <section id="tech-stack" className="tech-section section">
      <div className="reference-inner">
        <h2 className="reference-heading">
          MY TECH <em>stack</em>
        </h2>
        <span className="mint-rule" />
        <p className="tech-intro">
          The tools I use to turn product decisions into working software.
        </p>
        <div
          className="tech-filters"
          role="group"
          aria-label="Technology categories"
        >
          {["All Categories", ...techGroups.map((g) => g.name)].map((name) => (
            <button
              key={name}
              aria-pressed={selected === name}
              onClick={() => setSelected(name)}
            >
              {name}
            </button>
          ))}
        </div>
        <p className="sr-only" role="status">
          {count} technologies in {selected}
        </p>
        <div className="technology-groups">
          {groups.map((group) => (
            <div className="technology-group" key={group.name}>
              <div>
                <h3>{group.name}</h3>
                <p className="mono">{group.items.length} TECHNOLOGIES</p>
              </div>
              <div className="technology-grid">
                {group.items.map((item) => (
                  <div
                    className="technology-card"
                    key={item.name}
                    onPointerEnter={(e) => spin(item.name, e.pointerType)}
                  >
                    <Image
                      ref={(el) => {
                        if (el) logos.current.set(item.name, el);
                        else logos.current.delete(item.name);
                      }}
                      src={item.logo}
                      className={
                        ["Next.js", "Express", "GitHub", "Vercel"].includes(
                          item.name,
                        )
                          ? "logo-light"
                          : undefined
                      }
                      unoptimized
                      alt=""
                      width={38}
                      height={38}
                    />
                    <span>{item.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <p className="tech-note mono">
          BRAND ICONS / DEVICON. PROTOCOLS / ORIGINAL SYMBOLS. GSAP / THIS
          PORTFOLIO ONLY.
        </p>
      </div>
    </section>
  );
}
