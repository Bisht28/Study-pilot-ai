"use client";

import Link from "next/link";

function ProductPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
      <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-tr from-brand-200/60 via-brand-100/40 to-transparent blur-2xl" aria-hidden="true" />
      <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-pop">
        {/* window chrome */}
        <div className="flex items-center gap-1.5 border-b border-gray-100 bg-gray-50 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-1 text-xs text-gray-400 ring-1 ring-gray-200">studypilot.ai/app</span>
        </div>
        <div className="grid grid-cols-[3.5rem_1fr] sm:grid-cols-[10rem_1fr]">
          {/* sidebar */}
          <div className="space-y-1 border-r border-gray-100 p-2 sm:p-3">
            {[
              ["fa-comments", "Chat", true],
              ["fa-note-sticky", "Notes", false],
              ["fa-clone", "Flashcards", false],
              ["fa-clipboard-check", "Exam mode", false],
              ["fa-chart-line", "Progress", false],
            ].map(([icon, label, active]) => (
              <div key={label as string} className={`flex items-center justify-center gap-2.5 rounded-lg px-2 py-2 text-xs font-medium sm:justify-start sm:px-3 ${active ? "bg-brand-50 text-brand-700" : "text-gray-500"}`}>
                <i className={`fa-solid ${icon} w-4 text-center`} aria-hidden="true"></i>
                <span className="hidden sm:inline">{label as string}</span>
              </div>
            ))}
          </div>
          {/* chat */}
          <div className="space-y-3 p-4 sm:p-5">
            <div className="ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-sm text-white">
              Explain why the sky is blue, step by step.
            </div>
            <div className="max-w-[92%] rounded-2xl rounded-bl-md border border-gray-200 bg-white px-4 py-3 text-sm text-gray-700 shadow-card">
              <p className="font-semibold text-gray-900">Rayleigh scattering</p>
              <ol className="mt-1.5 list-decimal space-y-1 pl-4 text-[13px] leading-relaxed">
                <li>Sunlight contains every colour.</li>
                <li>Air molecules scatter short wavelengths far more.</li>
                <li>Blue light reaches your eyes from every direction.</li>
              </ol>
            </div>
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="rounded-xl border border-gray-200 p-3">
                <p className="text-[11px] font-medium text-gray-500">Last exam</p>
                <p className="text-xl font-bold text-gray-900">86%</p>
                <div className="mt-1.5 h-1.5 rounded-full bg-gray-100"><div className="h-full w-[86%] rounded-full bg-emerald-500" /></div>
              </div>
              <div className="rounded-xl border border-gray-200 p-3">
                <p className="text-[11px] font-medium text-gray-500">Study streak</p>
                <p className="text-xl font-bold text-gray-900">12 days</p>
                <div className="mt-1.5 flex gap-1">{[1, 1, 1, 1, 1, 0.4, 0.4].map((o, i) => <span key={i} className="h-1.5 flex-1 rounded-full bg-brand-600" style={{ opacity: o }} />)}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Hero() {
  return (
    <header className="relative overflow-hidden bg-white pt-nav">
      <div className="pointer-events-none absolute inset-0 -z-0 bg-[radial-gradient(60rem_30rem_at_50%_-10%,theme(colors.brand.100),transparent)]" aria-hidden="true" />
      <div className="container-page relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-16 lg:py-28">
        <div className="animate-fade-up text-center lg:text-left">
          <span className="badge-brand mb-5">
            <i className="fa-solid fa-wand-magic-sparkles text-[10px]" aria-hidden="true"></i> AI study platform for your browser
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.05]">
            Study smarter with an AI tutor that <span className="text-brand-600">explains, tests and tracks</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-gray-600 sm:text-lg lg:mx-0">
            Step-by-step homework help, exams generated for your class and board, notes, flashcards and mind maps - everything you need to go from doubt to done, in one workspace.
          </p>
          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:flex-row lg:justify-start">
            <Link href="/auth/signup" className="btn-primary btn-lg shadow-glow">
              Start learning free
              <i className="fa-solid fa-arrow-right text-sm" aria-hidden="true"></i>
            </Link>
            <Link href="#features" className="btn-secondary btn-lg">
              See what&apos;s inside
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">No credit card needed. Works on any laptop, tablet or phone browser.</p>
        </div>
        <div className="animate-fade-up [animation-delay:120ms]">
          <ProductPreview />
        </div>
      </div>
    </header>
  );
}

export default Hero;
