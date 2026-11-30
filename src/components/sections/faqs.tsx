"use client";

import React from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui";

const FAQS = [
  { q: "How do I get started?", a: "Create a free account, choose your class and board, and start asking questions. The tutor adapts its explanations to your curriculum." },
  { q: "How accurate are the AI answers?", a: "Answers come from advanced AI models and are a strong study aid, but always double-check important facts against your textbook or teacher." },
  { q: "Can I upload images or PDFs?", a: "Yes. Upload a photo of a problem or a PDF and the tutor reads the text, then explains it or answers your questions about it." },
  { q: "Can I change or cancel my plan?", a: "Any time. Upgrade, downgrade or cancel from your billing page; a cancelled plan stays active until the end of the billing period." },
  { q: "Does it work on my phone?", a: "Yes. StudyPilot AI is a web app that adapts to any screen, so you can use it in your browser on a laptop, tablet or phone with nothing to install." },
  { q: "What if I need help?", a: "Visit the Help & Support page and our team will get back to you." },
];

export function Faqs() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="container-page max-w-3xl">
        <SectionHeading eyebrow="FAQ" title="Questions, answered" />
        <div className="mt-10 space-y-3">
          {FAQS.map(({ q, a }) => (
            <details key={q} className="group card px-5 py-4 open:shadow-pop">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                {q}
                <i className="fa-solid fa-chevron-down text-xs text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true"></i>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">{a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-center text-sm text-gray-600">
          Still stuck? <Link href="/help" className="font-semibold text-brand-600 hover:text-brand-700">Contact support</Link>
        </p>
      </div>
    </section>
  );
}
export default Faqs;
