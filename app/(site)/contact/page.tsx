"use client";

import { useState } from "react";
import type { Metadata } from "next";

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden py-16 sm:py-20">
        <div className="absolute inset-0 bg-gradient-to-b from-slate-50 to-white" />
        <div className="absolute -right-20 top-10 h-40 w-40 rounded-full bg-sky-200/40 blur-3xl" />
        <div className="absolute -left-10 bottom-0 h-32 w-32 rounded-full bg-violet-200/30 blur-3xl" />

        <div className="container-width relative">
          <div className="mx-auto max-w-2xl text-center">
            <span className="badge">Get in touch</span>
            <h1 className="mt-5 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
              Contact Us
            </h1>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Have a question, suggestion, or feedback about Object Generator Pro? We&apos;d love to hear from you. Fill out the form below and we&apos;ll get back to you as soon as possible.
            </p>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="container-width pb-20">
        <div className="mx-auto max-w-2xl">
          <ContactForm />

          {/* Info Cards */}
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            <div className="card p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-2xl">
                📧
              </div>
              <h3 className="mt-4 font-bold text-slate-900">Email</h3>
              <p className="mt-2 text-sm text-slate-600">hello@objectgenerator.pro</p>
            </div>
            <div className="card p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-50 text-2xl">
                ⏱️
              </div>
              <h3 className="mt-4 font-bold text-slate-900">Response Time</h3>
              <p className="mt-2 text-sm text-slate-600">Within 24-48 hours</p>
            </div>
            <div className="card p-6 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-50 text-2xl">
                🌍
              </div>
              <h3 className="mt-4 font-bold text-slate-900">Location</h3>
              <p className="mt-2 text-sm text-slate-600">Available worldwide</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="card animate-scale-in p-8 text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-3xl">
          ✅
        </div>
        <h2 className="mt-6 text-2xl font-black text-slate-900">Message Sent!</h2>
        <p className="mt-3 text-slate-600">
          Thank you for reaching out. We&apos;ll review your message and get back to you within 24-48 hours.
        </p>
        <button
          onClick={() => { setSubmitted(false); setFormData({ name: "", email: "", subject: "", message: "" }); }}
          className="button-secondary mt-6"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card p-6 sm:p-8">
      <h2 className="text-2xl font-black text-slate-900">Send a Message</h2>
      <p className="mt-2 text-sm text-slate-600">All fields are required.</p>

      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Your name</span>
          <input
            type="text"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="John Doe"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-semibold text-slate-700">Email address</span>
          <input
            type="email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
          />
        </label>
      </div>

      <label className="mt-5 block space-y-2">
        <span className="text-sm font-semibold text-slate-700">Subject</span>
        <select
          required
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
        >
          <option value="">Select a topic...</option>
          <option value="feedback">General Feedback</option>
          <option value="bug">Bug Report</option>
          <option value="feature">Feature Request</option>
          <option value="partnership">Partnership / Collaboration</option>
          <option value="other">Other</option>
        </select>
      </label>

      <label className="mt-5 block space-y-2">
        <span className="text-sm font-semibold text-slate-700">Message</span>
        <textarea
          required
          rows={5}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="Tell us what's on your mind..."
          className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 outline-none transition-all focus:border-sky-400 focus:bg-white focus:ring-2 focus:ring-sky-100"
        />
      </label>

      <button type="submit" className="button-primary mt-6 w-full sm:w-auto">
        <svg className="mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        Send message
      </button>
    </form>
  );
}
