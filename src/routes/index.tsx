import { createFileRoute } from "@tanstack/react-router";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { useRef, useState, useEffect } from "react";
import { ArrowUpRight, ArrowRight, Plus, Menu, X } from "lucide-react";
import sneakerHero from "@/assets/sneaker-hero.jpg";
import sneaker2 from "@/assets/sneaker-2.jpg";
import sneaker3 from "@/assets/sneaker-3.jpg";
import sneaker4 from "@/assets/sneaker-4.jpg";

export const Route = createFileRoute("/")({
  component: Index,
});

const EASE = [0.22, 1, 0.36, 1] as const;

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const links = [
    ["Collection", "#collection"],
    ["Technology", "#technology"],
    ["Journal", "#manifesto"],
    ["Stockists", "#footer"],
  ];

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: EASE }}
      className="fixed top-0 inset-x-0 z-50 mix-blend-difference"
    >
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-6 flex items-center justify-between text-foreground">
        <a href="#" className="font-display font-bold tracking-[-0.05em] text-2xl">
          VORNE<span className="text-acid">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-10 text-sm font-medium">
          {links.map(([label, href]) => (
            <a key={label} href={href} className="opacity-80 hover:opacity-100 transition-opacity">{label}</a>
          ))}
        </nav>
        <div className="flex items-center gap-4 text-sm">
          <button className="hidden md:inline opacity-80 hover:opacity-100">Account</button>
          <button className="relative px-3 md:px-4 py-2 border border-foreground/30 rounded-full hover:bg-foreground hover:text-background transition-colors">
            Bag · 2
          </button>
          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden grid size-10 place-items-center border border-foreground/30 rounded-full"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav className="md:hidden mx-4 mb-4 rounded-2xl border border-foreground/20 bg-background/95 p-5 text-lg backdrop-blur-xl">
          <div className="flex flex-col gap-5">
            {links.map(([label, href]) => (
              <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
            ))}
          </div>
        </nav>
      )}
    </motion.header>
  );
}

function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 4]);
  const titleY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 60, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 60, damping: 20 });

  return (
    <section
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - r.left - r.width / 2) / 30);
        mouseY.set((e.clientY - r.top - r.height / 2) / 30);
      }}
      className="relative min-h-screen overflow-hidden"
      style={{ background: "var(--gradient-radial), var(--color-background)" }}
    >
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 1px, transparent 1px), linear-gradient(to bottom, white 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      <div className="relative mx-auto max-w-[1600px] px-5 md:px-10 pt-32 md:pt-48 pb-14 md:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1, ease: EASE }}
          className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-muted-foreground mb-16"
        >
          <span>SS26 / Drop 04</span>
          <span className="hidden md:inline">Engineered in Rotterdam</span>
          <span>N° 001 — 004</span>
        </motion.div>

        <div className="grid grid-cols-12 gap-4 items-center">
          <motion.div style={{ y: titleY }} className="col-span-12 md:col-span-7 relative z-10 min-w-0">
            <h1 className="font-display font-medium leading-[0.85] tracking-[-0.05em] text-[clamp(4rem,14vw,13rem)]">
              {["Motion", "in", "form."].map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ y: "110%", opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 + i * 0.12, duration: 1.1, ease: EASE }}
                  className="block overflow-hidden"
                >
                  <span className="block">
                    {word === "in" ? <em className="not-italic text-acid">in</em> : word}
                  </span>
                </motion.span>
              ))}
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.9, ease: EASE }}
              className="mt-10 max-w-md text-base md:text-lg text-muted-foreground leading-relaxed"
            >
              A four-piece capsule of precision-engineered footwear. Sculpted midsoles, breathable knit chassis, zero compromise.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.9, ease: EASE }}
              className="mt-10 flex items-center gap-4"
            >
              <button className="group inline-flex items-center gap-3 pl-6 pr-2 py-2 bg-acid text-acid-foreground rounded-full font-medium hover:bg-foreground transition-colors">
                Explore the drop
                <span className="w-9 h-9 rounded-full bg-acid-foreground text-acid grid place-items-center group-hover:rotate-45 transition-transform">
                  <ArrowUpRight size={16} strokeWidth={2.5} />
                </span>
              </button>
              <button className="text-sm font-medium opacity-70 hover:opacity-100">
                Watch film →
              </button>
            </motion.div>
          </motion.div>

          <motion.div
            style={{ x: springX, y: springY }}
            className="col-span-12 md:col-span-5 relative min-w-0"
          >
            <motion.div style={{ y, scale, rotate }} className="relative aspect-square w-full max-w-full">
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.2, duration: 1.4, ease: EASE }}
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--gradient-acid)", filter: "blur(80px)", opacity: 0.35 }}
              />
              <motion.img
                src={sneakerHero}
                alt="VORNE 001 flagship sneaker"
                width={1600}
                height={1600}
                initial={{ opacity: 0, scale: 0.6, rotate: -30 }}
                animate={{ opacity: 1, scale: 1, rotate: -8 }}
                transition={{ delay: 0.4, duration: 1.6, ease: EASE }}
                className="relative w-full h-full object-contain drop-shadow-[0_60px_60px_rgba(0,0,0,0.6)]"
              />
              {[
                { top: "22%", left: "68%", label: "FlyKnit 2.0" },
                { top: "58%", left: "18%", label: "Air-Cell chassis" },
                { top: "78%", left: "62%", label: "Continental grip" },
              ].map((a, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 1.6 + i * 0.15, duration: 0.6, ease: EASE }}
                  style={{ top: a.top, left: a.left }}
                  className="absolute flex items-center gap-2"
                >
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-acid opacity-75" />
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-acid" />
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-foreground/80 whitespace-nowrap">
                    {a.label}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6, duration: 1 }}
          className="mt-14 md:mt-20 grid grid-cols-2 md:grid-cols-4 gap-5 md:gap-6 pt-6 md:pt-8 border-t border-border/50"
        >
          {[
            ["01", "Weight", "218g"],
            ["02", "Drop", "6mm"],
            ["03", "Stack", "34/28"],
            ["04", "Colorways", "07"],
          ].map(([n, k, v]) => (
            <div key={n} className="flex items-baseline gap-3">
              <span className="text-xs font-mono text-muted-foreground">{n}</span>
              <div>
                <div className="text-xs uppercase tracking-widest text-muted-foreground">{k}</div>
                <div className="font-display text-2xl">{v}</div>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Marquee() {
  const words = ["Motion Engineered", "Made For Speed", "Zero Compromise", "VORNE SS26"];
  return (
    <div className="border-y border-border/60 py-8 overflow-hidden bg-background">
      <div className="marquee flex gap-16 whitespace-nowrap w-max">
        {[...Array(2)].flatMap((_, i) =>
          words.map((w, j) => (
            <div key={`${i}-${j}`} className="flex items-center gap-16">
              <span className="font-display text-5xl md:text-7xl font-medium tracking-[-0.04em]">
                {w}
              </span>
              <span className="text-acid text-5xl">✦</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const PRODUCTS = [
  { id: "002", name: "Voidwalker", price: "€ 320", tag: "All Black", img: sneaker2 },
  { id: "003", name: "Ember Runner", price: "€ 285", tag: "Cream / Rust", img: sneaker3 },
  { id: "004", name: "Cobalt Hi", price: "€ 240", tag: "Ultra Blue", img: sneaker4 },
  { id: "001", name: "Prime Knit", price: "€ 340", tag: "Bone / Acid", img: sneakerHero },
];

function Collection() {
  const [active, setActive] = useState<string | null>(null);
  return (
    <section id="collection" className="relative py-24 md:py-44 bg-background">
      <div className="mx-auto w-full min-w-0 max-w-[1600px] px-6 md:px-10">
        <div className="flex items-end justify-between mb-16 md:mb-24">
          <div>
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              — The Collection
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-none tracking-[-0.04em] max-w-2xl text-balance">
              Four silhouettes. One obsession.
            </h2>
          </div>
          <a href="#" className="hidden md:inline text-sm opacity-70 hover:opacity-100">
            View all →
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
          {PRODUCTS.map((p, i) => (
            <motion.a
              key={p.id}
              href="#"
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1, ease: EASE, delay: (i % 2) * 0.1 }}
              onMouseEnter={() => setActive(p.id)}
              onMouseLeave={() => setActive(null)}
              className={`group relative min-w-0 rounded-2xl overflow-hidden bg-surface aspect-[5/6] ${i % 3 === 1 ? "md:translate-y-16" : ""}`}
            >
              <motion.img
                src={p.img}
                alt={p.name}
                width={1200}
                height={1200}
                loading="lazy"
                animate={{ scale: active === p.id ? 1.08 : 1, rotate: active === p.id ? 4 : 0 }}
                transition={{ duration: 0.9, ease: EASE }}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/10 to-transparent" />

              <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
                <span className="text-xs font-mono uppercase tracking-widest opacity-80">N° {p.id}</span>
                <motion.span
                  animate={{ rotate: active === p.id ? 45 : 0 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="w-10 h-10 rounded-full bg-foreground/10 backdrop-blur-md border border-foreground/20 grid place-items-center"
                >
                  <Plus size={16} />
                </motion.span>
              </div>

              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-2">
                  {p.tag}
                </div>
                <div className="flex items-end justify-between">
                  <h3 className="font-display text-3xl md:text-4xl tracking-[-0.03em]">
                    {p.name}
                  </h3>
                  <div className="text-lg font-medium">{p.price}</div>
                </div>
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: active === p.id ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  style={{ originX: 0 }}
                  className="mt-6 h-px bg-acid"
                />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const rotate = useTransform(scrollYProgress, [0, 1], [-20, 25]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const specs = [
    { n: "01", t: "Sculpted TPU chassis", d: "A single-piece thermoplastic frame cradles the midfoot, eliminating torsion with 34% less material." },
    { n: "02", t: "Zonal FlyKnit upper", d: "Density mapped in seven zones. Breathable where you need air, locked where you need hold." },
    { n: "03", t: "Nitrogen air cell", d: "Pressurized cushioning tuned to a 6mm drop. Return energy on every stride." },
    { n: "04", t: "Continental rubber", d: "German-engineered outsole compound. 40,000 kilometer certified." },
  ];

  return (
    <section id="technology" ref={ref} className="relative py-24 md:py-44 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="col-span-1 md:col-span-5 md:sticky md:top-32 min-w-0">
            <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">
              — Technology
            </div>
            <h2 className="font-display text-5xl md:text-7xl leading-[0.9] tracking-[-0.04em]">
              Every gram <em className="not-italic text-acid">accounted</em> for.
            </h2>

            <motion.div style={{ y }} className="mt-16 relative aspect-square max-w-md overflow-hidden">
              <div
                className="absolute inset-0 rounded-full"
                style={{ background: "var(--gradient-acid)", filter: "blur(100px)", opacity: 0.3 }}
              />
              <motion.img
                src={sneaker3}
                alt="Technology detail"
                width={1200}
                height={1200}
                loading="lazy"
                style={{ rotate }}
                className="relative w-3/4 h-3/4 md:w-full md:h-full mx-auto object-contain"
              />
            </motion.div>
          </div>

          <div className="col-span-1 md:col-span-7 md:col-start-6 min-w-0">
            <ul className="divide-y divide-border/60">
              {specs.map((s, i) => (
                <motion.li
                  key={s.n}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.9, ease: EASE, delay: i * 0.08 }}
                  className="py-10 grid grid-cols-12 gap-4 group cursor-pointer"
                >
                  <span className="col-span-2 font-mono text-sm text-muted-foreground pt-2">
                    N°{s.n}
                  </span>
                  <div className="col-span-10">
                    <h3 className="font-display text-3xl md:text-4xl tracking-[-0.03em] mb-3 group-hover:text-acid transition-colors">
                      {s.t}
                    </h3>
                    <p className="text-muted-foreground max-w-lg leading-relaxed">{s.d}</p>
                  </div>
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

function ManifestoWord({ word, progress, start, end }: { word: string; progress: any; start: number; end: number }) {
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.25em]">
      {word}
    </motion.span>
  );
}

function Manifesto() {
  const words = "We build shoes the way engineers build machines. Every stitch is a decision. Every gram, a discipline.".split(" ");
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.3"] });

  return (
    <section id="manifesto" ref={ref} className="py-24 md:py-56 bg-surface">
      <div className="mx-auto max-w-[1400px] px-6 md:px-10">
        <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-10 md:mb-16">
          — Manifesto
        </div>
        <p className="font-display text-4xl md:text-7xl leading-[1.1] tracking-[-0.03em] text-balance">
          {words.map((w, i) => (
            <ManifestoWord
              key={i}
              word={w}
              progress={scrollYProgress}
              start={i / words.length}
              end={(i + 1) / words.length}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

function CTA() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10">
        <div
          className="relative rounded-3xl overflow-hidden p-6 md:p-20 border border-border"
          style={{ background: "var(--gradient-radial), var(--color-surface)" }}
        >
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center relative z-10">
            <div className="col-span-1 md:col-span-7 min-w-0">
              <div className="text-xs font-mono uppercase tracking-widest text-acid mb-6">
                Drop 04 — Registration open
              </div>
              <h2 className="font-display text-5xl md:text-8xl leading-[0.9] tracking-[-0.04em] mb-8">
                Be first in line.
              </h2>
              <p className="text-muted-foreground max-w-md mb-10 leading-relaxed">
                We release in limited waves. Join the list for early access, exclusive colorways, and drops that never hit retail.
              </p>
              <form className="flex w-full min-w-0 flex-col sm:flex-row gap-3 max-w-lg" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="you@domain.com"
                  className="min-w-0 w-full flex-1 bg-background/60 backdrop-blur border border-border rounded-full px-6 py-4 text-sm outline-none focus:border-acid transition-colors"
                />
                <button className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 bg-foreground text-background rounded-full px-6 py-4 text-sm font-medium hover:bg-acid hover:text-acid-foreground transition-colors">
                  Notify me
                  <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            </div>

            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
              className="col-span-1 md:col-span-5 relative aspect-square min-w-0"
            >
              <img
                src={sneaker4}
                alt=""
                width={1200}
                height={1200}
                loading="lazy"
                className="absolute inset-0 w-full h-full object-contain drop-shadow-[0_40px_60px_rgba(0,0,0,0.5)]"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer id="footer" className="border-t border-border bg-background">
      <div className="mx-auto max-w-[1600px] px-6 md:px-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10 mb-16">
          <div className="col-span-2">
            <div className="font-display font-bold text-3xl tracking-[-0.05em]">
              VORNE<span className="text-acid">.</span>
            </div>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs">
              Engineered in Rotterdam. Made in Portugal. Shipped worldwide.
            </p>
          </div>
          {([
            ["Shop", ["New", "Collection", "Archive", "Gift card"]],
            ["Support", ["Sizing", "Shipping", "Returns", "Contact"]],
            ["Studio", ["About", "Journal", "Press", "Careers"]],
          ] as const).map(([h, links]) => (
            <div key={h}>
              <div className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-4">{h}</div>
              <ul className="space-y-2 text-sm">
                {links.map((l) => (
                  <li key={l}><a href="#" className="opacity-80 hover:opacity-100 hover:text-acid transition-colors">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pt-8 border-t border-border/60 text-xs font-mono uppercase tracking-widest text-muted-foreground">
          <span>© 2026 Vorne Studio B.V.</span>
          <span>Motion engineered · Rotterdam ↔ Porto</span>
        </div>
      </div>
    </footer>
  );
}

function Index() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => setLoaded(true), []);

  return (
    <main className="relative bg-background text-foreground">
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: loaded ? "-100%" : 0 }}
        transition={{ delay: 0.6, duration: 1.2, ease: EASE }}
        className="fixed inset-0 z-[100] bg-background grid place-items-center pointer-events-none"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4 }}
          className="font-display text-5xl tracking-[-0.05em]"
        >
          VORNE<span className="text-acid">.</span>
        </motion.div>
      </motion.div>

      <Nav />
      <Hero />
      <Marquee />
      <Collection />
      <Technology />
      <Manifesto />
      <CTA />
      <Footer />
    </main>
  );
}
