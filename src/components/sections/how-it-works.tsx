"use client";

import React from "react";
import { SectionHeading } from "@/components/ui";

const STEPS = [
  { n: "1", title: "Set up your profile", text: "Pick your class and board once. Every answer, exam and study material is matched to your curriculum." },
  { n: "2", title: "Ask, practise, revise", text: "Chat with the tutor, generate notes and flashcards, then take an exam to find the gaps." },
  { n: "3", title: "Watch yourself improve", text: "Progress analytics show what is working so you can spend time where it counts." },
];

const STATS = [
  { value: "500+", label: "Students helped" },
  { value: "10+", label: "Languages supported" },
  { value: "24/7", label: "Always available" },
  { value: "5/5", label: "Student rating" },
];

export function HowItWorks() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="How it works" title="From first question to exam-ready in three steps" />
        <ol className="mt-12 grid gap-6 md:grid-cols-3">
          {STEPS.map((s) => (
            <li key={s.n} className="relative rounded-2xl border border-gray-200 bg-gray-50 p-6">
              <span className="mb-4 grid h-9 w-9 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{s.n}</span>
              <h3 className="text-lg font-semibold text-gray-900">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{s.text}</p>
            </li>
          ))}
        </ol>

        <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-gray-200 bg-gray-200 lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="bg-white px-4 py-7 text-center">
              <dt className="order-2 mt-1 text-sm text-gray-500">{s.label}</dt>
              <dd className="text-3xl font-extrabold tracking-tight text-gray-900 sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
export default HowItWorks;
