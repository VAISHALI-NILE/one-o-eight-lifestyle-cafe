"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import {
  MapPin,
  Clock,
  MessageCircle,
  UtensilsCrossed,
  Bike,
} from "lucide-react";
import { FadeIn } from "@/components/animations/FadeIn";
import { BUSINESS_INFO } from "@/lib/constants";

const GUEST_OPTIONS = [
  { value: "1", label: "1 Person" },
  { value: "2", label: "2 People" },
  { value: "4", label: "4 People" },
  { value: "6+", label: "6+ People" },
];

function formatDate(value: string) {
  const [y, m, d] = value.split("-").map(Number);
  if (!y || !m || !d) return value;
  return new Date(y, m - 1, d).toLocaleDateString("en-IN", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function todayISO() {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
}

interface FormState {
  name: string;
  guests: string;
  date: string;
  message: string;
}

export function Contact() {
  const [form, setForm] = useState<FormState>({
    name: "",
    guests: "2",
    date: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sent">("idle");
  const [whatsappUrl, setWhatsappUrl] = useState("");
  // Set on the client only: the page is statically prerendered, so a build-time
  // date would be stale and cause a hydration mismatch.
  const [minDate, setMinDate] = useState<string>();
  useEffect(() => setMinDate(todayISO()), []);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // There is no reservation backend: the request is handed to the cafe's
  // WhatsApp with the details pre-filled, and the guest sends it from there.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const guestsLabel = GUEST_OPTIONS.find((o) => o.value === form.guests)?.label;
    const lines = [
      "Hello One O Eight, I'd like to reserve a table.",
      "",
      `Name: ${form.name.trim()}`,
      `Guests: ${guestsLabel ?? form.guests}`,
      `Preferred date: ${formatDate(form.date)}`,
    ];
    if (form.message.trim()) lines.push(`Message: ${form.message.trim()}`);
    const url = `https://wa.me/${BUSINESS_INFO.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    setWhatsappUrl(url);
    // Must run synchronously inside the submit handler so it isn't blocked
    // as a popup. Fall back to same-tab navigation if it is.
    const win = window.open(url, "_blank");
    if (win) {
      win.opener = null;
    } else {
      window.location.href = url;
    }
    setStatus("sent");
  };

  return (
    <section
      id="visit"
      className="relative py-28 md:py-36 bg-surface-container overflow-hidden"
      aria-label="Visit and reservation"
    >
      <div className="px-6 md:px-16 max-w-[1280px] mx-auto relative z-10">
        <div className="bg-white p-6 sm:p-8 md:p-16 lg:p-20 shadow-2xl flex flex-col lg:flex-row gap-16">
          {/* Form */}
          <div className="w-full lg:w-1/2 space-y-10">
            <FadeIn>
              <div>
                <h2 className="font-bodoni text-4xl md:text-5xl mb-3">
                  Visit Our Sanctuary.
                </h2>
                <p className="font-work text-on-surface-variant text-sm leading-relaxed">
                  Reserve your table or reach out for inquiries. We look forward
                  to hosting you.
                </p>
              </div>
            </FadeIn>

            {status === "sent" ? (
              <FadeIn>
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 bg-secondary-container rounded-full flex items-center justify-center mx-auto">
                    <svg
                      className="w-8 h-8 text-secondary"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h3 className="font-bodoni text-2xl">
                    Almost There
                  </h3>
                  <p className="font-work text-on-surface-variant text-sm max-w-sm mx-auto">
                    We&apos;ve opened WhatsApp with your reservation details.
                    Tap send to share them with us and we&apos;ll confirm your
                    table there.
                  </p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-4">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block py-2 font-work text-[11px] font-semibold tracking-[0.15em] uppercase border-b border-primary text-primary"
                    >
                      Open WhatsApp Again
                    </a>
                    <button
                      type="button"
                      onClick={() => setStatus("idle")}
                      className="py-2 font-work text-[11px] font-semibold tracking-[0.15em] uppercase text-on-surface-variant hover:text-primary transition-colors"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              </FadeIn>
            ) : (
              <FadeIn delay={0.1}>
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-2">
                      <label
                        htmlFor="name"
                        className="font-work text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.12em]"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Jane Doe"
                        required
                        className="w-full bg-surface-container border-0 border-b border-outline/30 focus:border-primary focus:ring-0 outline-none transition-colors py-3 font-work text-sm placeholder:text-outline"
                      />
                    </div>
                    <div className="space-y-2">
                      <label
                        htmlFor="guests"
                        className="font-work text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.12em]"
                      >
                        Guests
                      </label>
                      <select
                        id="guests"
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className="w-full bg-surface-container border-0 border-b border-outline/30 focus:border-primary focus:ring-0 outline-none transition-colors py-3 font-work text-sm"
                      >
                        {GUEST_OPTIONS.map((o) => (
                          <option key={o.value} value={o.value}>
                            {o.label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="date"
                      className="font-work text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.12em]"
                    >
                      Preferred Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      value={form.date}
                      onChange={handleChange}
                      min={minDate}
                      required
                      className="w-full bg-surface-container border-0 border-b border-outline/30 focus:border-primary focus:ring-0 outline-none transition-colors py-3 font-work text-sm"
                    />
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="message"
                      className="font-work text-[10px] font-semibold text-on-surface-variant uppercase tracking-[0.12em]"
                    >
                      Message (Optional)
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Special requests, dietary needs..."
                      className="w-full bg-surface-container border-0 border-b border-outline/30 focus:border-primary focus:ring-0 outline-none transition-colors py-3 font-work text-sm placeholder:text-outline resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary text-on-primary py-5 font-work text-[11px] font-semibold tracking-[0.15em] uppercase hover:bg-on-surface-variant transition-colors active:scale-[0.98] disabled:opacity-60"
                  >
                    Request via WhatsApp
                  </button>
                </form>
              </FadeIn>
            )}

            {/* Quick Links */}
            <FadeIn delay={0.2}>
              <div className="flex flex-wrap gap-5 pt-8 border-t border-outline-variant/30">
                <a
                  href={`https://wa.me/${BUSINESS_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 group"
                  aria-label="Contact via WhatsApp"
                >
                  <span className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                    <MessageCircle size={16} className="text-green-600" />
                  </span>
                  <span className="font-work text-[11px] font-semibold tracking-widest uppercase group-hover:text-primary transition-colors">
                    WhatsApp
                  </span>
                </a>
                <a
                  href="https://www.zomato.com/pune/one-o-eight-cafe-koregaon-park"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 group"
                  aria-label="Order on Zomato"
                >
                  <span className="w-10 h-10 bg-red-50 rounded-full flex items-center justify-center">
                    <UtensilsCrossed size={16} className="text-red-500" />
                  </span>
                  <span className="font-work text-[11px] font-semibold tracking-widest uppercase group-hover:text-primary transition-colors">
                    Zomato
                  </span>
                </a>
                <a
                  href="https://www.swiggy.com/restaurants/one-o-eight-cafe-koregaon-park-kalyani-nagar-29143/dineout"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 group"
                  aria-label="Order on Swiggy"
                >
                  <span className="w-10 h-10 bg-orange-50 rounded-full flex items-center justify-center">
                    <Bike size={16} className="text-orange-500" />
                  </span>
                  <span className="font-work text-[11px] font-semibold tracking-widest uppercase group-hover:text-primary transition-colors">
                    Swiggy
                  </span>
                </a>
              </div>
            </FadeIn>
          </div>

          {/* Map & Info */}
          <div className="w-full lg:w-1/2 space-y-10">
            <FadeIn delay={0.15} direction="left">
              <div className="relative aspect-square w-full overflow-hidden rounded-[32px] border border-outline-variant/20 group bg-surface-container-highest">
                {/* Google Map */}
                <iframe
                  title="One O Eight Cafe Location"
                  src="https://www.google.com/maps?q=Pingale+Farms,+Koregaon+Park,+Pune&z=15&output=embed"
                  width="100%"
                  height="100%"
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full grayscale-[0.2] contrast-[1.05] transition-transform duration-[5s] group-hover:scale-[1.03]"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-black/10 pointer-events-none" />

                {/* Floating card */}
                <div className="absolute left-4 bottom-4 sm:left-6 sm:bottom-6 bg-black/70 backdrop-blur-xl border border-white/10 rounded-2xl px-5 py-4 max-w-[calc(100%-2rem)] sm:max-w-[280px]">
                  <div className="flex items-start gap-3">
                    <div className="mt-1">
                      <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
                    </div>

                    <div>
                      <h3 className="font-bodoni text-xl text-white mb-1">
                        One O Eight Cafe
                      </h3>

                      <p className="font-work text-xs leading-relaxed text-white/80">
                        Pingale Farms, Koregaon Park,
                        <br />
                        Pune, Maharashtra 411001
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10">
                <address className="space-y-3 not-italic">
                  <h3 className="font-work text-[10px] font-semibold text-secondary uppercase tracking-[0.15em] border-b border-outline-variant/30 pb-2 flex items-center gap-2">
                    <MapPin size={12} />
                    Location
                  </h3>
                  <p className="font-work text-sm leading-relaxed text-on-surface">
                    Pingale Farms, S Main Rd,
                    <br />
                  Koregaon Park, Pune, Maharashtra
                    411001
                  </p>
                </address>
                <div className="space-y-3">
                  <h3 className="font-work text-[10px] font-semibold text-secondary uppercase tracking-[0.15em] border-b border-outline-variant/30 pb-2 flex items-center gap-2">
                    <Clock size={12} />
                    Hours
                  </h3>
                  <p className="font-work text-sm leading-relaxed text-on-surface">
                    {BUSINESS_INFO.hours}
                    <br />
                    <span className="text-on-surface-variant text-xs">
                      {BUSINESS_INFO.kitchenCloses}
                    </span>
                  </p>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
