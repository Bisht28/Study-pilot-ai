"use client";

import React from "react";
import Link from "next/link";
import { SectionHeading } from "@/components/ui";

const ITEMS = [
  { icon: "fa-book", title: "Subjects", text: "Every subject for your class" },
  { icon: "fa-video", title: "Video lessons", text: "Curated by chapter" },
  { icon: "fa-file-pdf", title: "Books & PDFs", text: "Filtered to your board" },
  { icon: "fa-sliders", title: "Always adjustable", text: "Change class or board anytime" },
];

export function LearningMaterials() {
  return (
    <section className="bg-gray-50 py-16 sm:py-24">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            eyebrow="Personalised learning"
            title="Study materials matched to your class and board"
            description="Browse subjects, videos and books filtered to your curriculum. Update your class and board in your profile settings whenever you need to."
          />
          <Link href="/learning" className="btn-primary btn-lg mt-8">
            <i className="fa-solid fa-book-open" aria-hidden="true"></i> Explore learning materials
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-4">
          {ITEMS.map((i) => (
            <div key={i.title} className="card p-5">
              <span className="mb-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-50 text-brand-600">
                <i className={`fa-solid ${i.icon}`} aria-hidden="true"></i>
              </span>
              <h3 className="text-sm font-semibold text-gray-900 sm:text-base">{i.title}</h3>
              <p className="mt-1 text-xs text-gray-600 sm:text-sm">{i.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default LearningMaterials;
