"use client";

import React from 'react';
import Link from 'next/link';
import { Navbar } from '@/components';
import { SectionHeading } from '@/components/ui';

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  isPopular?: boolean;
}

const plans: Plan[] = [
  {
    name: 'Basic',
    price: 'Free',
    period: 'forever',
    description: 'Perfect for students getting started',
    features: [
      '100 AI conversations/month',
      'Basic image analysis',
      'Text input only',
      'Email support',
      'Standard response time'
    ],
    isPopular: false
  },
  {
    name: 'Pro',
    price: '₹99',
    period: 'per month',
    description: 'Most popular for serious learners',
    features: [
      'Unlimited AI conversations',
      'Advanced image analysis',
      'Voice input & transcription',
      'Priority support',
      'Export conversations',
      'Custom learning paths'
    ],
    isPopular: true
  },
  {
    name: 'Enterprise',
    price: '₹299',
    period: 'per month',
    description: 'For institutions and organizations',
    features: [
      'Everything in Pro',
      'Team management',
      'Analytics dashboard',
      'API access',
      'Custom integrations',
      'Dedicated support'
    ],
    isPopular: false
  }
];

const FAQS = [
  { q: 'Can I change my plan later?', a: 'Yes! You can upgrade or downgrade your plan at any time. Changes will be reflected in your next billing cycle.' },
  { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, debit cards, and UPI payments through Razorpay.' },
  { q: 'Is there a free trial?', a: 'Our Basic plan is completely free forever. You can also try Pro features with a 7-day free trial.' },
  { q: 'Do you offer student discounts?', a: 'Students with a valid student ID can get 50% off on Pro and Enterprise plans. Contact us for more details.' },
];

export default function PricingPage() {
  return (
    <>
      <Navbar />
      <main className="bg-gray-50 pt-nav">
        <section className="container-page py-14 sm:py-20">
          <SectionHeading
            eyebrow="Pricing"
            title="Simple, transparent pricing"
            description="Start free and upgrade when you need more. All plans include the core AI-powered study tools."
          />

          <div className="mx-auto mt-12 grid max-w-6xl gap-6 md:grid-cols-3 md:items-stretch">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative flex flex-col rounded-2xl p-7 ${
                  plan.isPopular
                    ? 'border-2 border-brand-600 bg-white shadow-glow md:-my-3 md:py-10'
                    : 'card'
                }`}
              >
                {plan.isPopular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 rounded-full bg-brand-600 px-4 py-1 text-xs font-semibold uppercase tracking-wide text-white">
                    Most popular
                  </span>
                )}
                <h3 className="text-lg font-semibold text-gray-900">{plan.name}</h3>
                <p className="mt-1 text-sm text-gray-600">{plan.description}</p>
                <p className="mt-6 flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold tracking-tight text-gray-900">{plan.price}</span>
                  {plan.price !== 'Free' && <span className="text-sm text-gray-500">{plan.period}</span>}
                </p>

                <ul className="mt-6 flex-1 space-y-3">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3 text-sm text-gray-700">
                      <i className="fa-solid fa-circle-check mt-0.5 text-brand-600" aria-hidden="true"></i>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Link
                  href="/auth/signup"
                  className={`mt-8 ${plan.isPopular ? 'btn-primary btn-lg' : 'btn-secondary btn-lg'}`}
                >
                  {plan.name === 'Basic' ? 'Get started free' : 'Choose ' + plan.name}
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="container-page max-w-3xl pb-16 sm:pb-24">
          <h2 className="mb-6 text-center text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">Frequently asked questions</h2>
          <div className="space-y-3">
            {FAQS.map(({ q, a }) => (
              <details key={q} className="group card px-5 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-gray-900 [&::-webkit-details-marker]:hidden">
                  {q}
                  <i className="fa-solid fa-chevron-down text-xs text-gray-400 transition-transform group-open:rotate-180" aria-hidden="true"></i>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
