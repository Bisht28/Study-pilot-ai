"use client";

import Link from "next/link";

export function CtaBanner() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="container-page">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-600 to-brand-800 px-6 py-12 text-center shadow-glow sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">From doubt to done, starting today</h2>
          <p className="relative mx-auto mt-4 max-w-xl text-base text-brand-100 sm:text-lg">Join students who study faster and revise smarter with StudyPilot AI.</p>
          <div className="relative mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/auth/signup" className="btn btn-lg bg-white text-brand-700 hover:bg-brand-50">Create free account</Link>
            <Link href="/learning" className="btn btn-lg border border-white/30 text-white hover:bg-white/10">Browse learning materials</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
export default CtaBanner;
