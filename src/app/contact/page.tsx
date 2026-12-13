"use client";

import React, { useState } from "react";
import { PROFILE_DATA } from "@/data/profile";
import { Send, Mail, Phone, MapPin, GitBranch, Briefcase, AtSign, AlertCircle, CheckCircle2, Info } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "validated">("idle");

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      newErrors.name = "Please share your name (at least 2 characters).";
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = "Please enter a valid email address.";
    }
    if (!formData.subject.trim() || formData.subject.trim().length < 3) {
      newErrors.subject = "Please add a brief subject.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 15) {
      newErrors.message = "Please write a slightly longer message (at least 15 characters).";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      setStatus("validated");
    } else {
      setStatus("idle");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-5 sm:px-8 py-12 sm:py-16 space-y-14">
      {/* Header */}
      <header className="border-b border-rule/70 pb-8 space-y-3">
        <span className="font-serif italic text-sm text-oxide block">
          Correspondence
        </span>
        <h1 className="font-serif text-4xl sm:text-5xl text-ink font-normal tracking-tight">
          Say Hello
        </h1>
        <p className="text-sm sm:text-base text-ink/75 font-sans max-w-2xl leading-relaxed">
          {PROFILE_DATA.seekingNote} If you want to talk about backend software engineering, applied AI, or internship opportunities, feel free to write.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Direct Links */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-paper-creamy/65 border border-ink/12 rounded-sm p-6 space-y-5">
            <h2 className="font-serif text-2xl text-ink font-normal border-b border-rule/60 pb-2.5">
              Where to find me
            </h2>

            <div className="space-y-4 text-sm font-sans">
              <div className="space-y-1">
                <span className="text-xs text-ink/55 flex items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-oxide" /> Email
                </span>
                <a
                  href={`mailto:${PROFILE_DATA.contact.email}`}
                  className="text-ink hover:text-oxide font-medium block text-xs font-mono"
                >
                  {PROFILE_DATA.contact.email}
                </a>
              </div>

              <div className="space-y-1 pt-3 border-t border-rule/50">
                <span className="text-xs text-ink/55 flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5 text-olive" /> Phone
                </span>
                <a
                  href={`tel:${PROFILE_DATA.contact.phone.replace(/\s+/g, "")}`}
                  className="text-ink hover:text-oxide font-medium block text-xs font-mono"
                >
                  {PROFILE_DATA.contact.phone}
                </a>
              </div>

              <div className="space-y-1 pt-3 border-t border-rule/50">
                <span className="text-xs text-ink/55 flex items-center gap-1.5">
                  <GitBranch className="w-3.5 h-3.5 text-olive" /> GitHub
                </span>
                <a
                  href={PROFILE_DATA.contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-oxide hover:underline block truncate text-xs font-mono"
                >
                  github.com/sandraNotTaken
                </a>
              </div>

              <div className="space-y-1 pt-3 border-t border-rule/50">
                <span className="text-xs text-ink/55 flex items-center gap-1.5">
                  <Briefcase className="w-3.5 h-3.5 text-ink/60" /> LinkedIn
                </span>
                <a
                  href={PROFILE_DATA.contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-oxide hover:underline block truncate text-xs font-mono"
                >
                  linkedin.com/in/esewi-sandra-8bb433319
                </a>
              </div>

              {PROFILE_DATA.contact.instagram && (
                <div className="space-y-1 pt-3 border-t border-rule/50">
                  <span className="text-xs text-ink/55 flex items-center gap-1.5">
                    <AtSign className="w-3.5 h-3.5 text-oxide" /> Instagram
                  </span>
                  <a
                    href={PROFILE_DATA.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-oxide hover:underline block truncate text-xs font-mono"
                  >
                    {PROFILE_DATA.contact.instagram.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </a>
                </div>
              )}

              <div className="space-y-1 pt-3 border-t border-rule/50">
                <span className="text-xs text-ink/55 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-oxide" /> Based in
                </span>
                <p className="text-ink/80 text-xs leading-relaxed">
                  {PROFILE_DATA.contact.locationNote}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-paper-creamy/45 border border-ink/12 p-4 rounded-sm flex items-start gap-3 text-xs font-sans text-ink/75">
            <Info className="w-4 h-4 text-oxide shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              This form validates your note locally and opens your email client rather than pretending a message was sent—no backend mail service is connected yet.
            </p>
          </div>
        </div>

        {/* Form */}
        <div className="lg:col-span-7 bg-paper-creamy/75 border border-ink/12 rounded-sm p-6 sm:p-10 shadow-paper-sm">
          <h2 className="font-serif text-3xl text-ink font-normal mb-1.5">
            Write a note
          </h2>
          <p className="font-sans text-xs text-ink/60 mb-6 border-b border-rule/60 pb-4">
            Every field below is checked before opening your mail app.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label htmlFor="name" className="block font-sans text-xs font-medium text-ink/85 mb-1.5">
                Your name
              </label>
              <input
                id="name"
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="Ada Lovelace"
                className={`w-full px-3.5 py-2.5 bg-paper-archive/70 border rounded-sm font-sans text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-oxide ${
                  errors.name ? "border-oxide" : "border-ink/15"
                }`}
              />
              {errors.name && (
                <p className="mt-1 font-sans text-xs text-oxide flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="email" className="block font-sans text-xs font-medium text-ink/85 mb-1.5">
                Email address
              </label>
              <input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="name@example.com"
                className={`w-full px-3.5 py-2.5 bg-paper-archive/70 border rounded-sm font-sans text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-oxide ${
                  errors.email ? "border-oxide" : "border-ink/15"
                }`}
              />
              {errors.email && (
                <p className="mt-1 font-sans text-xs text-oxide flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="subject" className="block font-sans text-xs font-medium text-ink/85 mb-1.5">
                Subject
              </label>
              <input
                id="subject"
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="Internship opportunity or project inquiry"
                className={`w-full px-3.5 py-2.5 bg-paper-archive/70 border rounded-sm font-sans text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-oxide ${
                  errors.subject ? "border-oxide" : "border-ink/15"
                }`}
              />
              {errors.subject && (
                <p className="mt-1 font-sans text-xs text-oxide flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block font-sans text-xs font-medium text-ink/85 mb-1.5">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me a little about what you're working on or would like to discuss..."
                className={`w-full px-3.5 py-2.5 bg-paper-archive/70 border rounded-sm font-sans text-sm text-ink placeholder:text-ink/35 focus:outline-none focus:border-oxide ${
                  errors.message ? "border-oxide" : "border-ink/15"
                }`}
              />
              {errors.message && (
                <p className="mt-1 font-sans text-xs text-oxide flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 bg-ink hover:bg-oxide text-paper-archive font-sans text-sm transition-colors rounded-sm shadow-paper-sm"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Prepare message</span>
            </button>
          </form>

          {status === "validated" && (
            <div className="mt-6 p-5 bg-olive-faint/55 border border-olive-border/60 rounded-sm space-y-3">
              <div className="flex items-center gap-2 font-sans text-xs text-olive font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>Your note looks complete — ready to send via your email app</span>
              </div>
              <p className="text-xs font-sans text-ink/75 leading-relaxed">
                Since no backend mail server is connected yet, nothing has been transmitted automatically. Click below to open this draft in your email client:
              </p>
              <a
                href={`mailto:${PROFILE_DATA.contact.email}?subject=${encodeURIComponent(
                  formData.subject
                )}&body=${encodeURIComponent(
                  `From: ${formData.name} (${formData.email})\n\n${formData.message}`
                )}`}
                className="inline-flex items-center gap-2 px-4 py-2 bg-olive text-paper-archive font-sans text-xs rounded-sm hover:bg-olive-hover transition-colors"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>Open in Email Client</span>
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
