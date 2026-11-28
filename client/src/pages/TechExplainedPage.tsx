import { Link } from "react-router-dom";

export default function TechExplainedPage() {
  const articles = [
    {
      category: "GRAPHICS ARCHITECTURE",
      title: "Why two laptops with the same GPU perform differently",
      summary:
        "The name on the spec sheet is only half the story. Total Graphics Power (TGP) limits, thermal headroom, chassis acoustics, and vBIOS power curves determine how fast a laptop GPU actually runs.",
      readTime: "6 min read",
      date: "Nov 2026",
    },
    {
      category: "DISPLAYS & SPECTROMETRY",
      title: "OLED vs. Mini-LED: choosing a modern laptop display",
      summary:
        "Evaluating per-pixel true blacks against high sustained full-screen brightness. What creators, programmers, and gamers need to know about PWM flicker, power consumption, and subpixel rendering.",
      readTime: "5 min read",
      date: "Nov 2026",
    },
    {
      category: "PROCESSOR SILICON",
      title: "Unified Memory vs. SO-DIMM: bandwidth vs. upgradeability",
      summary:
        "Apple Silicon and Intel Lunar Lake place memory on-package to exceed 120GB/s bandwidth. We examine what is gained in latency and efficiency, and what is lost when laptops cannot be upgraded.",
      readTime: "7 min read",
      date: "Oct 2026",
    },
    {
      category: "THERMAL ENGINEERING",
      title: "Vapor Chambers vs. Heatpipes: how cooling affects sustained clocks",
      summary:
        "Thin chassis require advanced thermal dissipation to avoid thermal throttling. A breakdown of planar vapor chambers, liquid metal thermal interfaces, and dual-fan exhaust configurations.",
      readTime: "8 min read",
      date: "Oct 2026",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 py-8 space-y-8">
      {/* Header */}
      <div className="border-b border-[#EAEAEF] pb-5">
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[12px] text-[#6B7280] mb-2 font-mono">
          <Link to="/" className="hover:text-[#111112]">Home</Link>
          <span className="text-[#9999A5]">/</span>
          <span className="text-[#111112] font-medium">Tech Explained</span>
        </nav>
        <p className="text-[11px] font-mono uppercase tracking-widest text-[#6B7280] font-semibold">
          OBJECTIVE HARDWARE JOURNALISM
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111112] mt-0.5">
          Tech Explained
        </h1>
        <p className="mt-1 text-sm text-[#6B7280] max-w-2xl">
          Deep-dive analyses into notebook silicon, thermal physics, display engineering, and performance architectures.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {articles.map((art) => (
          <article
            key={art.title}
            className="p-6 border border-[#EAEAEF] rounded-md bg-white hover:border-[#1A56DB] hover:shadow-sm transition-all flex flex-col justify-between"
          >
            <div>
              <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-[#1A56DB]">
                {art.category}
              </span>
              <h2 className="text-lg font-bold text-[#111112] mt-2 leading-snug">
                {art.title}
              </h2>
              <p className="text-xs text-[#6B7280] mt-2.5 leading-relaxed">
                {art.summary}
              </p>
            </div>
            <div className="mt-6 pt-4 border-t border-[#EAEAEF] flex items-center justify-between text-[11px] font-mono text-[#9999A5]">
              <span>{art.readTime}</span>
              <span>{art.date}</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
