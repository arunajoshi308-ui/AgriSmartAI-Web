"use client";

import Link from "next/link";

const tools = [
  {
    number: "01",
    icon: "⌕",
    title: "Check a crop",
    description: "Upload a leaf photo and get a starting point for identifying possible plant health issues.",
    href: "/scanner",
    tone: "bg-[#E9EED9]",
  },
  {
    number: "02",
    icon: "✳",
    title: "Ask an advisor",
    description: "Explore practical growing questions with the AgriSmart AI crop assistant.",
    href: "/chat",
    tone: "bg-[#E8E4F4]",
  },
  {
    number: "03",
    icon: "↗",
    title: "Plan your yield",
    description: "Estimate crop output and revenue with a simple planning tool.",
    href: "/yield",
    tone: "bg-[#DDECF1]",
  },
];

const steps = [
  { number: "01", title: "Choose a tool", copy: "Start with a crop question, a photo, or a yield estimate." },
  { number: "02", title: "Add your details", copy: "Share the crop and context that help shape a useful answer." },
  { number: "03", title: "Plan your next step", copy: "Use the result as a guide for what to check or ask next." },
];

export default function BusinessPage() {
  return (
    <main className="min-h-screen bg-[#F6F7F1] text-[#17231B]">
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 md:grid-cols-[1.02fr_.98fr] md:px-8 md:pb-24 md:pt-20">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#C9D2BE] bg-white/70 px-4 py-2 text-xs font-bold uppercase tracking-[.16em] text-[#506345]">
            <span className="h-2 w-2 rounded-full bg-[#86A84F]" />
            Practical tools for better growing
          </div>
          <h1 className="max-w-2xl text-5xl font-semibold leading-[1.02] tracking-[-.055em] md:text-7xl">
            Make your next
            <span className="block font-serif italic font-normal text-[#6E8744]">growing decision</span>
            with more clarity.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[#59665A] md:text-lg">
            AgriSmart AI brings crop guidance, plant health checks, and yield planning together in one clear workspace.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/scanner" className="rounded-full bg-[#1D3324] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-[#1D3324]/15 transition hover:-translate-y-0.5 hover:bg-[#2B4933]">
              Check a plant <span aria-hidden="true">↗</span>
            </Link>
            <Link href="#tools" className="rounded-full border border-[#BCC7B5] bg-white px-6 py-3.5 text-sm font-bold text-[#25372A] transition hover:-translate-y-0.5 hover:border-[#6E8744]">
              Explore the tools
            </Link>
          </div>
          <div className="mt-10 flex items-center gap-3 text-sm text-[#657065]">
            <div className="flex -space-x-2" aria-hidden="true">
              {["🌱", "🌾", "🍃"].map((icon) => (
                <span key={icon} className="grid h-9 w-9 place-items-center rounded-full border-2 border-[#F6F7F1] bg-[#E5EBD9]">{icon}</span>
              ))}
            </div>
            Built by student innovators, for curious growers
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[540px] [perspective:1200px]">
          <div className="absolute -left-7 top-20 h-36 w-36 rounded-full bg-[#DCE8B5] blur-3xl" />
          <div className="absolute -right-5 bottom-8 h-40 w-40 rounded-full bg-[#E6D7BD] blur-3xl" />
          <div className="relative rounded-[2rem] border border-white/70 bg-[#17271D] p-4 shadow-[0_32px_100px_-30px_rgba(20,39,27,.55)] transition-transform duration-700 hover:[transform:rotateY(-3deg)_rotateX(2deg)] md:p-6">
            <div className="flex items-center justify-between px-1 pb-5 text-white">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#B8C99D]">AgriSmart workspace</p>
                <p className="mt-1 text-lg font-semibold">Your field, in focus</p>
              </div>
              <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs text-[#D8E6C5]">Preview</span>
            </div>
            <div className="relative overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-[#CAD9A3] via-[#AABF7D] to-[#6A8C5D] p-5 md:p-7">
              <div className="absolute -right-8 -top-12 h-52 w-52 rounded-full border border-white/30" />
              <div className="absolute -right-1 top-2 h-40 w-40 rounded-full border border-white/30" />
              <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#23422E]/40 to-transparent" />
              <div className="relative z-10 flex min-h-[260px] flex-col justify-between md:min-h-[300px]">
                <div className="flex items-start justify-between">
                  <div className="rounded-2xl border border-white/45 bg-white/25 px-4 py-3 backdrop-blur-md">
                    <p className="text-[10px] font-bold uppercase tracking-[.16em] text-[#38533A]">Today’s overview</p>
                    <p className="mt-1 text-2xl font-semibold text-[#183222]">Field notes</p>
                  </div>
                  <div className="grid h-14 w-14 place-items-center rounded-full border border-white/50 bg-white/25 text-3xl shadow-lg backdrop-blur-md">☀️</div>
                </div>
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-[7.5rem] drop-shadow-[0_18px_18px_rgba(30,55,31,.25)] md:text-[9rem]" aria-hidden="true">🌱</div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-2xl border border-white/40 bg-[#F8F8EC]/85 p-4 backdrop-blur-md">
                    <p className="text-xs font-semibold text-[#63705D]">Plant health</p>
                    <p className="mt-2 text-lg font-semibold text-[#1D3324]">Check a leaf <span className="text-[#78914D]">↗</span></p>
                  </div>
                  <div className="rounded-2xl border border-white/40 bg-[#F8F8EC]/85 p-4 backdrop-blur-md">
                    <p className="text-xs font-semibold text-[#63705D]">Planning</p>
                    <p className="mt-2 text-lg font-semibold text-[#1D3324]">Estimate yield <span className="text-[#78914D]">↗</span></p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between px-2 pt-5 text-xs text-[#D8E0D2]">
              <span>Crop guidance • Plant checks • Yield planning</span>
              <span className="text-[#B8C99D]">● Ready</span>
            </div>
          </div>
          <div className="absolute -bottom-5 -left-5 hidden rounded-2xl border border-[#DCE3D4] bg-white px-4 py-3 shadow-xl md:block">
            <p className="text-xs font-semibold text-[#6C786C]">A simpler way to</p>
            <p className="mt-0.5 font-semibold text-[#25372A]">think through the season</p>
          </div>
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-6xl px-5 py-14 md:px-8 md:py-20">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#71864E]">One workspace, useful tools</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] md:text-5xl">Start with what you need.</h2>
          </div>
          <p className="max-w-md text-sm leading-6 text-[#657065]">A clear set of tools for common growing questions. Explore one at a time, then return whenever you need another view.</p>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {tools.map((tool) => (
            <Link key={tool.number} href={tool.href} className={`group rounded-[1.6rem] border border-[#E0E5DA] ${tool.tone} p-6 transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_-30px_rgba(35,55,39,.35)] md:p-7`}>
              <div className="flex items-center justify-between">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/75 text-2xl text-[#37523C]">{tool.icon}</span>
                <span className="text-xs font-bold tracking-[.16em] text-[#75806E]">{tool.number}</span>
              </div>
              <h3 className="mt-8 text-xl font-semibold tracking-tight text-[#1D3324]">{tool.title}</h3>
              <p className="mt-2 min-h-[3rem] text-sm leading-6 text-[#58655A]">{tool.description}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#435C35]">Open tool <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-24">
        <div className="overflow-hidden rounded-[2rem] bg-[#1D3324] px-6 py-10 text-white md:px-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-[.8fr_1.2fr] md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[.18em] text-[#C8D7A7]">A straightforward workflow</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em] md:text-4xl">From question to next step.</h2>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {steps.map((step) => (
                <div key={step.number} className="border-t border-white/20 pt-4">
                  <p className="text-xs font-bold tracking-[.16em] text-[#C8D7A7]">{step.number}</p>
                  <h3 className="mt-3 font-semibold">{step.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/70">{step.copy}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/20 pt-6">
            <p className="max-w-lg text-sm leading-6 text-white/75">AgriSmart AI is a student-built project. Use AI suggestions as a starting point and confirm important crop decisions with a trusted agricultural expert.</p>
            <Link href="/chat" className="rounded-full bg-[#D9E7AA] px-5 py-3 text-sm font-bold text-[#1D3324] transition hover:bg-white">Ask the crop advisor ↗</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
