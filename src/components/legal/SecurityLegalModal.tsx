"use client";

import { useCallback, useEffect, useId, useState, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { FileText, Lock, ShieldCheck, X } from "lucide-react";
import { LegalModalContext, type LegalTab } from "./legalModalContext";

type LegalItem = { heading: string; body: string };

type LegalDocument = {
  id: LegalTab;
  label: string;
  title: string;
  updated: string;
  intro: string;
  items: LegalItem[];
};

const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    id: "privacy",
    label: "Privacy Policy",
    title: "Client Privacy Policy",
    updated: "Last updated: 2026",
    intro:
      "Casa Interior Studio respects the confidentiality of every homeowner, business owner, and visitor who shares enquiry details or floor plans with us.",
    items: [
      {
        heading: "Information We Collect",
        body: "When you book a Display Center visit or request a consultation, we collect only the details you voluntarily provide: your name, email address, optional phone/WhatsApp number, project type, and brief space description.",
      },
      {
        heading: "How Your Information Is Used",
        body: "Your contact details are used solely to schedule your SG Highway studio walkthrough, respond to your interior design enquiry, or share requested project documentation. We never sell, rent, or trade personal data to third-party brokers or advertisers.",
      },
      {
        heading: "Floor Plans & Residence Confidentiality",
        body: "Any floor plans, site photographs, or project briefs shared with our design team are handled strictly for preparing your design concepts and scope. We do not publish photos of your private residence without explicit written consent.",
      },
      {
        heading: "Your Data Rights",
        body: "You may request access to, correction of, or removal of your enquiry details at any time by contacting Casa Interior Studio directly via phone or WhatsApp at +91 84011 11277 or by visiting our SG Highway Display Center.",
      },
    ],
  },
  {
    id: "security",
    label: "Security Practices",
    title: "Security & Confidentiality",
    updated: "Last updated: 2026",
    intro:
      "From your first online enquiry to your final turnkey handover, our studio follows clear digital and operational safeguards designed to protect your privacy and investment.",
    items: [
      {
        heading: "Encrypted Communication & Transport",
        body: "All booking forms and site interactions are served over HTTPS with strict transport security (HSTS), referrer privacy policies, and MIME-sniffing protections enabled.",
      },
      {
        heading: "Built-In Spam & Abuse Protection",
        body: "Consultation forms include automated honeypot filtering and submission timing checks to block bots and protect studio communication channels from spam or unauthorized relays.",
      },
      {
        heading: "Safe External Link Isolation",
        body: "Outbound links to official channels such as WhatsApp and Instagram open with strict noopener and noreferrer isolation so external pages cannot access or hijack your browsing context.",
      },
      {
        heading: "Transparent Studio Accountability",
        body: "Before any execution begins, scope of work, itemized material selections, and payment milestones are reviewed directly in person at our SG Highway Display Center and confirmed in writing.",
      },
    ],
  },
  {
    id: "terms",
    label: "Terms of Engagement",
    title: "Terms of Engagement",
    updated: "Last updated: 2026",
    intro:
      "These terms outline the general principles governing website enquiries, Display Center consultations, and turnkey project engagements with Casa Interior Studio.",
    items: [
      {
        heading: "Consultations & Display Center Visits",
        body: "Booking a studio walkthrough at A 422, Money Plant High Street, S G Highway reserves a dedicated conversation slot during working hours (Mon–Sat 10:00 AM – 7:00 PM, Sun 10:00 AM – 4:00 PM). Submitting a form does not create a paid contract.",
      },
      {
        heading: "Project Proposals & Estimates",
        body: "Initial discussions and indicative ideas shared during a first visit are informational. Formal project timelines, deliverables, material specifications, and milestone payment schedules are governed exclusively by a mutually signed written agreement.",
      },
      {
        heading: "Design & Material Authenticity",
        body: "Selected laminates, veneers, fabrics, stones, and hardware are reviewed physically at our Display Center prior to ordering. Any natural variation in stone or timber finishes is discussed before installation.",
      },
      {
        heading: "Intellectual Property",
        body: "All website photography, layout compositions, written content, and studio design presentations remain the intellectual property of Casa Interior Studio unless transferred in writing as part of a signed agreement.",
      },
    ],
  },
];

const TAB_ICONS: Record<LegalTab, typeof ShieldCheck> = {
  privacy: Lock,
  security: ShieldCheck,
  terms: FileText,
};

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

export function LegalModalProvider({ children }: { children: ReactNode }) {
  const [activeTab, setActiveTab] = useState<LegalTab | null>(null);
  const reduce = useReducedMotion();
  const titleId = useId();

  const openLegal = useCallback((tab: LegalTab = "privacy") => {
    setActiveTab(tab);
  }, []);

  const closeLegal = useCallback(() => {
    setActiveTab(null);
  }, []);

  useEffect(() => {
    if (!activeTab) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeLegal();
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeTab, closeLegal]);

  const currentDoc = LEGAL_DOCUMENTS.find((doc) => doc.id === activeTab) ?? LEGAL_DOCUMENTS[0];

  return (
    <LegalModalContext.Provider value={{ openLegal, closeLegal }}>
      {children}
      <AnimatePresence>
        {activeTab && (
          <motion.div
            key="legal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.25 }}
            onClick={closeLegal}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-deep/75 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              key="legal-panel"
              initial={reduce ? false : { opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.98 }}
              transition={{ duration: reduce ? 0 : 0.35, ease: EASE_OUT }}
              onClick={(event) => event.stopPropagation()}
              className="relative flex max-h-[88svh] w-full max-w-[48rem] flex-col overflow-hidden border border-foreground/15 bg-background text-foreground shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-foreground/15 px-6 pb-5 pt-6 sm:px-8">
                <div className="flex flex-col gap-1.5">
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                    Casa Interior Studio · Trust Center
                  </p>
                  <h2 id={titleId} className="text-[length:var(--text-h2)] uppercase leading-[0.95]">
                    {currentDoc.title}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={closeLegal}
                  aria-label="Close policy dialog"
                  className="flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-foreground/25 transition-colors duration-300 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
                >
                  <X className="size-4" strokeWidth={1.5} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 border-b border-foreground/15 bg-card/50 px-6 py-3 sm:px-8">
                {LEGAL_DOCUMENTS.map((doc) => {
                  const Icon = TAB_ICONS[doc.id];
                  const isActive = doc.id === activeTab;
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => setActiveTab(doc.id)}
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-[length:var(--text-label)] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                        isActive
                          ? "border-primary bg-primary text-primary-foreground"
                          : "border-foreground/20 bg-transparent text-foreground/80 hover:border-foreground hover:text-foreground"
                      }`}
                    >
                      <Icon className="size-3.5" strokeWidth={1.5} />
                      {doc.label}
                    </button>
                  );
                })}
              </div>

              <div className="overflow-y-auto px-6 py-6 sm:px-8 sm:py-8">
                <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-muted-foreground">
                  {currentDoc.updated}
                </p>
                <p className="mt-3 text-[length:var(--text-body)] leading-[1.65] text-foreground/90">
                  {currentDoc.intro}
                </p>
                <div className="mt-8 flex flex-col divide-y divide-foreground/15 border-y border-foreground/15">
                  {currentDoc.items.map((item, idx) => (
                    <div key={item.heading} className="grid grid-cols-1 gap-2 py-5 sm:grid-cols-[2.5rem_1fr] sm:gap-4">
                      <p className="text-[length:var(--text-label)] font-semibold tabular-nums tracking-[0.14em] text-muted-foreground">
                        {String(idx + 1).padStart(2, "0")}
                      </p>
                      <div className="flex flex-col gap-1.5">
                        <h3 className="text-[length:var(--text-h3)] uppercase leading-[1.05]">
                          {item.heading}
                        </h3>
                        <p className="text-[length:var(--text-small)] leading-[1.65] text-muted-foreground">
                          {item.body}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-col items-start justify-between gap-3 border-t border-foreground/15 bg-card/40 px-6 py-4 sm:flex-row sm:items-center sm:px-8">
                <p className="text-[length:var(--text-label)] uppercase tracking-[0.14em] text-muted-foreground">
                  Questions? Call or WhatsApp +91 84011 11277
                </p>
                <button type="button" onClick={closeLegal} className="btn-primary">
                  <span className="btn-label">Close</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </LegalModalContext.Provider>
  );
}
