"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Loader2, Send } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import {
  COUNTRIES,
  NICHES,
  PLATFORMS,
  FOLLOWER_RANGES,
  VIEW_RANGES,
  PARTICIPATION_OPTIONS,
  REFERRAL_SOURCES,
} from "@/lib/content";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success";

export function ApplicationForm() {
  const { toast } = useToast();
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    country: "",
    city: "",
    creatorHandle: "",
    contentNiche: "",
    platforms: [] as string[],
    followerRange: "",
    viewRange: "",
    primaryLink: "",
    otherLinks: "",
    participation: [] as string[],
    aboutYourself: "",
    eventExperience: "",
    referralSource: "",
    agreeTerms: false,
    consentMedia: false,
    optInUpdates: false,
  });

  const update = (
    key: keyof typeof form,
    value: string | string[] | boolean
  ) => {
    setForm((f) => ({ ...f, [key]: value }));
    setError(null);
  };

  const toggleArray = (key: "platforms" | "participation", value: string) => {
    setForm((f) => {
      const arr = f[key];
      const next = arr.includes(value)
        ? arr.filter((v) => v !== value)
        : [...arr, value];
      return { ...f, [key]: next };
    });
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Client-side validation
    if (!form.agreeTerms) {
      setError("You must agree to the Terms & Conditions to continue.");
      return;
    }

    setStatus("submitting");
    try {
      const res = await fetch("/api/applications", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Submission failed.");
      }

      setStatus("success");
      toast({
        title: "Application submitted! 🎉",
        description: `Thanks ${form.firstName}! We'll review your application within 5–7 business days.`,
      });
    } catch (err) {
      setStatus("idle");
      const msg =
        err instanceof Error ? err.message : "Something went wrong.";
      setError(msg);
      toast({ title: "Submission failed", description: msg, variant: "destructive" });
    }
  };

  if (status === "success") {
    return (
      <section id="apply" className="relative py-20 sm:py-28 lg:py-32">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border border-brand/20 bg-gradient-to-b from-[#161618] to-[#0d0d0f] p-10 text-center"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand/10 text-brand animate-pulse-glow">
              <CheckCircle2 className="h-8 w-8" />
            </div>
            <h3 className="mt-6 font-display text-4xl text-white">
              You're In, {form.firstName}!
            </h3>
            <p className="mt-3 text-zinc-400">
              Your application has been received. Our team will review it and
              get back to you within <span className="text-white font-semibold">5–7 business days</span>.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 rounded-full bg-white/5 px-4 py-2 text-sm text-zinc-400">
              <span className="h-2 w-2 rounded-full bg-brand animate-pulse" />
              Application ID received · Keep an eye on your inbox
            </div>
            <button
              type="button"
              onClick={() => {
                setStatus("idle");
                setForm({
                  firstName: "",
                  lastName: "",
                  email: "",
                  phone: "",
                  country: "",
                  city: "",
                  creatorHandle: "",
                  contentNiche: "",
                  platforms: [],
                  followerRange: "",
                  viewRange: "",
                  primaryLink: "",
                  otherLinks: "",
                  participation: [],
                  aboutYourself: "",
                  eventExperience: "",
                  referralSource: "",
                  agreeTerms: false,
                  consentMedia: false,
                  optInUpdates: false,
                });
              }}
              className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Submit another application
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="apply" className="relative py-20 sm:py-28 lg:py-32 bg-[#0b0b0d]">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brand/30 to-transparent" />
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-xs font-semibold tracking-widest text-brand mb-4"
          >
            CREATOR APPLICATION
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl text-white leading-none"
          >
            Apply as a <span className="text-brand">Creator</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-base sm:text-lg text-zinc-400"
          >
            Fill in the form below and we'll review your application within
            5–7 business days.
          </motion.p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-14 space-y-10 rounded-3xl border border-white/5 bg-[#121214] p-6 sm:p-10"
        >
          {/* PERSONAL INFORMATION */}
          <fieldset>
            <legend className="text-xs font-semibold tracking-widest text-brand mb-6">
              PERSONAL INFORMATION
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="FIRST NAME" required>
                <input
                  type="text"
                  required
                  value={form.firstName}
                  onChange={(e) => update("firstName", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="LAST NAME" required>
                <input
                  type="text"
                  required
                  value={form.lastName}
                  onChange={(e) => update("lastName", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="EMAIL ADDRESS" required>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="PHONE NUMBER">
                <input
                  type="tel"
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="COUNTRY" required>
                <select
                  required
                  value={form.country}
                  onChange={(e) => update("country", e.target.value)}
                  className={inputCls}
                >
                  <option value="" disabled>Select your country</option>
                  {COUNTRIES.map((c) => (
                    <option key={c} value={c} className="bg-[#161618]">
                      {c}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="CITY">
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
          </fieldset>

          {/* CREATOR PROFILE */}
          <fieldset>
            <legend className="text-xs font-semibold tracking-widest text-brand mb-6">
              CREATOR PROFILE
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Field label="PRIMARY CREATOR HANDLE / NAME" required>
                <input
                  type="text"
                  required
                  value={form.creatorHandle}
                  onChange={(e) => update("creatorHandle", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="CONTENT NICHE" required>
                <select
                  required
                  value={form.contentNiche}
                  onChange={(e) => update("contentNiche", e.target.value)}
                  className={inputCls}
                >
                  <option value="" disabled>Select your niche</option>
                  {NICHES.map((n) => (
                    <option key={n} value={n} className="bg-[#161618]">
                      {n}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            {/* Platforms */}
            <div className="mt-4">
              <label className="block text-xs font-semibold tracking-widest text-zinc-400 mb-3">
                PRIMARY PLATFORM(S) <span className="text-brand">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
                {PLATFORMS.map((p) => {
                  const active = form.platforms.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleArray("platforms", p)}
                      className={cn(
                        "rounded-lg border px-3 py-2.5 text-xs font-semibold tracking-wide transition-all",
                        active
                          ? "border-brand bg-brand text-white"
                          : "border-white/10 bg-white/5 text-zinc-400 hover:border-white/25 hover:text-white"
                      )}
                    >
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <Field label="TOTAL FOLLOWERS / SUBSCRIBERS" required>
                <select
                  required
                  value={form.followerRange}
                  onChange={(e) => update("followerRange", e.target.value)}
                  className={inputCls}
                >
                  <option value="" disabled>Select range</option>
                  {FOLLOWER_RANGES.map((r) => (
                    <option key={r} value={r} className="bg-[#161618]">
                      {r}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="AVERAGE VIEWS PER POST">
                <select
                  value={form.viewRange}
                  onChange={(e) => update("viewRange", e.target.value)}
                  className={inputCls}
                >
                  <option value="" disabled>Select range</option>
                  {VIEW_RANGES.map((r) => (
                    <option key={r} value={r} className="bg-[#161618]">
                      {r}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="PRIMARY CHANNEL / PROFILE LINK" required>
                <input
                  type="url"
                  required
                  placeholder="https://"
                  value={form.primaryLink}
                  onChange={(e) => update("primaryLink", e.target.value)}
                  className={inputCls}
                />
              </Field>
              <Field label="OTHER SOCIAL MEDIA LINKS">
                <input
                  type="text"
                  value={form.otherLinks}
                  onChange={(e) => update("otherLinks", e.target.value)}
                  className={inputCls}
                />
              </Field>
            </div>
          </fieldset>

          {/* PARTICIPATION PREFERENCES */}
          <fieldset>
            <legend className="text-xs font-semibold tracking-widest text-brand mb-6">
              PARTICIPATION PREFERENCES
            </legend>
            <div className="mb-4">
              <label className="block text-xs font-semibold tracking-widest text-zinc-400 mb-3">
                INTERESTED IN (SELECT ALL THAT APPLY)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {PARTICIPATION_OPTIONS.map((p) => {
                  const active = form.participation.includes(p);
                  return (
                    <button
                      key={p}
                      type="button"
                      onClick={() => toggleArray("participation", p)}
                      className={cn(
                        "flex items-center gap-3 rounded-lg border px-4 py-3 text-left text-xs font-semibold tracking-wide transition-all",
                        active
                          ? "border-brand bg-brand/10 text-white"
                          : "border-white/10 bg-white/5 text-zinc-400 hover:border-white/25 hover:text-white"
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                          active ? "border-brand bg-brand text-white" : "border-white/20"
                        )}
                      >
                        {active && <CheckCircle2 className="h-3 w-3" />}
                      </span>
                      {p}
                    </button>
                  );
                })}
              </div>
            </div>
            <Field label="TELL US ABOUT YOURSELF & WHY YOU WANT TO JOIN" required>
              <textarea
                required
                rows={4}
                value={form.aboutYourself}
                onChange={(e) => update("aboutYourself", e.target.value)}
                className={cn(inputCls, "resize-none")}
              />
            </Field>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
              <Field label="PREVIOUS EVENT EXPERIENCE">
                <textarea
                  rows={2}
                  value={form.eventExperience}
                  onChange={(e) => update("eventExperience", e.target.value)}
                  className={cn(inputCls, "resize-none")}
                />
              </Field>
              <Field label="HOW DID YOU HEAR ABOUT FANFEST 2026?">
                <select
                  value={form.referralSource}
                  onChange={(e) => update("referralSource", e.target.value)}
                  className={inputCls}
                >
                  <option value="" disabled>Select one</option>
                  {REFERRAL_SOURCES.map((r) => (
                    <option key={r} value={r} className="bg-[#161618]">
                      {r}
                    </option>
                  ))}
                </select>
              </Field>
            </div>
          </fieldset>

          {/* Consents */}
          <fieldset className="space-y-3">
            <Consent
              checked={form.agreeTerms}
              onChange={(v) => update("agreeTerms", v)}
              required
              label="I agree to FanFest 2026's Terms & Conditions and Creator Code of Conduct."
            />
            <Consent
              checked={form.consentMedia}
              onChange={(v) => update("consentMedia", v)}
              label="I consent to photos and videos of me being used in FanFest marketing materials."
            />
            <Consent
              checked={form.optInUpdates}
              onChange={(v) => update("optInUpdates", v)}
              label="Keep me updated with FanFest news and future opportunities."
            />
          </fieldset>

          {/* Error */}
          {error && (
            <div className="rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
              {error}
            </div>
          )}

          {/* Submit */}
          <div className="flex flex-col items-center gap-4">
            <button
              type="submit"
              disabled={status === "submitting"}
              className="group inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-brand px-10 py-4 text-base font-semibold text-white transition-all hover:bg-[#ff5252] hover:shadow-[0_0_40px_-5px_rgba(255,60,60,0.7)] active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === "submitting" ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  Submit My Application
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </>
              )}
            </button>
            <p className="text-center text-xs text-zinc-500">
              Applications close June 30, 2026. We'll respond within 5–7
              business days. Limited spots available.
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}

const inputCls =
  "w-full rounded-lg border border-white/10 bg-[#0d0d0f] px-4 py-3 text-sm text-white placeholder:text-zinc-600 transition-colors focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/20";

function Field({
  label,
  required,
  children,
}: {
  label: string;
  required?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-xs font-semibold tracking-widest text-zinc-400 mb-2">
        {label} {required && <span className="text-brand">*</span>}
      </span>
      {children}
    </label>
  );
}

function Consent({
  checked,
  onChange,
  label,
  required,
}: {
  checked: boolean;
  onChange: (v: boolean) => void;
  label: string;
  required?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-white/5 bg-white/[0.02] px-4 py-3 transition-colors hover:bg-white/5">
      <button
        type="button"
        role="checkbox"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={cn(
          "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-all",
          checked
            ? "border-brand bg-brand text-white"
            : "border-white/25 bg-transparent"
        )}
      >
        {checked && <CheckCircle2 className="h-3.5 w-3.5" />}
      </button>
      <span className="text-sm text-zinc-300 leading-relaxed">
        {label}
        {required && <span className="text-brand"> *</span>}
      </span>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="sr-only"
      />
    </label>
  );
}
