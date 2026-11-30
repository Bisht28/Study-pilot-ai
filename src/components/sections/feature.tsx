"use client";

import React from "react";
import { SectionHeading } from "@/components/ui";

const FEATURES = [
  { icon: "fa-comments", title: "AI homework help", text: "Ask in any language, upload a photo or use your voice. Get clear, step-by-step answers with maths and science rendered properly." },
  { icon: "fa-clipboard-check", title: "Exam generator", text: "Build practice exams by subject, topic and difficulty. Get marked results with solutions, explanations and performance insights." },
  { icon: "fa-note-sticky", title: "Smart notes", text: "Turn any topic into structured notes in seconds, organise them by category and revisit them whenever you revise." },
  { icon: "fa-clone", title: "Flashcards", text: "Generate flashcard decks with AI, sort them into categories and drill the cards you find hardest." },
  { icon: "fa-diagram-project", title: "Mind maps", text: "See how ideas connect. Create visual maps of a chapter to understand and remember it faster." },
  { icon: "fa-chart-line", title: "Progress & focus", text: "Track streaks, subject strengths and exam trends, and stay on task with a built-in focus timer." },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20 bg-gray-50 py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow="Everything in one workspace"
          title="Every study tool you need, working together"
          description="Your chats, notes, cards and exams live in one place, tailored to your class and board, and sync across every device you open it on."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article key={f.title} className="card card-hover p-6">
              <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <i className={`fa-solid ${f.icon}`} aria-hidden="true"></i>
              </span>
              <h3 className="text-lg font-semibold text-gray-900">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-600">{f.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Features;
