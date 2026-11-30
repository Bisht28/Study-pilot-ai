"use client";

import React from "react";
import Image from "next/image";
import { SectionHeading } from "@/components/ui";

const TESTIMONIALS = [
  {
    feedback: "StudyPilot AI is like having a study buddy who never gets tired. I just type my question, and it explains everything step by step. Math homework is finally stress-free!",
    client: "Rimjhim Choudhary",
    title: "Student",
    img: "/image/avatar1.jpg",
  },
  {
    feedback: "I'm preparing for my exams and StudyPilot AI helps me practice grammar and translations every day. It's like having a personal tutor on call.",
    client: "Avantika Nagpal",
    title: "Student",
    img: "/image/avatar2.jpg",
  },
  {
    feedback: "Whenever I'm stuck revising, StudyPilot AI breaks down tough topics into simple explanations. It saves me hours of searching online.",
    client: "Shalini Singh",
    title: "Student",
    img: "/image/avatar3.jpg",
  },
];

export function Testimonials() {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-page">
        <SectionHeading eyebrow="Student stories" title="Students feel the difference" />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <figure key={t.client} className="card flex flex-col p-6">
              <div className="mb-3 flex gap-0.5 text-amber-400" aria-label="5 out of 5 stars">
                {[0, 1, 2, 3, 4].map((i) => <i key={i} className="fa-solid fa-star text-sm" aria-hidden="true"></i>)}
              </div>
              <blockquote className="flex-1 text-sm leading-relaxed text-gray-700">&ldquo;{t.feedback}&rdquo;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <Image src={t.img} alt="" width={40} height={40} className="h-10 w-10 rounded-full object-cover" />
                <div>
                  <p className="text-sm font-semibold text-gray-900">{t.client}</p>
                  <p className="text-xs text-gray-500">{t.title}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Testimonials;
