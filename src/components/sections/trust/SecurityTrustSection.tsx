"use client";

import { motion, useReducedMotion } from "motion/react";
import { Building2, ClipboardCheck, EyeOff, FileSignature, Lock, ShieldCheck } from "lucide-react";
import EraTitle from "@/components/kit/EraTitle";
import { useLegalModal } from "@/components/legal/legalModalContext";

type TrustMetric = {
  value: string;
  label: string;
};

type AssurancePillar = {
  id: string;
  number: string;
  title: string;
  tag: string;
  description: string;
  icon: "lock" | "privacy" | "contract" | "showroom" | "quality" | "shield";
};

type ProcessStep = {
  step: string;
  title: string;
  detail: string;
};

type SecurityTrustSectionProps = {
  title?: string;
  script?: string;
  subtitle?: string;
  metrics?: TrustMetric[];
  pillars?: AssurancePillar[];
  processTitle?: string;
  processSteps?: ProcessStep[];
  primaryCta?: { text: string; href: string };
  policyCtaText?: string;
  ariaLabel?: string;
};

const ICON_MAP = {
  lock: Lock,
  privacy: EyeOff,
  contract: FileSignature,
  showroom: Building2,
  quality: ClipboardCheck,
  shield: ShieldCheck,
};

const DEFAULT_METRICS: TrustMetric[] = [
  { value: "SSL", label: "Encrypted Enquiry Forms" },
  { value: "Private", label: "Floor Plan Confidentiality" },
  { value: "Written", label: "Itemized Turnkey Scope" },
  { value: "7 Days", label: "Showroom Open Incl. Sunday" },
];

const DEFAULT_PILLARS: AssurancePillar[] = [
  {
    id: "encrypted-booking",
    number: "01",
    title: "Encrypted Consultations",
    tag: "Digital Security",
    description:
      "Every booking enquiry runs over HTTPS with strict transport headers, referrer privacy, and built-in spam protection to keep your details safe.",
    icon: "lock",
  },
  {
    id: "floorplan-privacy",
    number: "02",
    title: "Home & Floor Plan Privacy",
    tag: "Confidentiality",
    description:
      "Your architectural drawings, residence address, and site photographs stay strictly internal. Private homes are never published without written permission.",
    icon: "privacy",
  },
  {
    id: "written-agreements",
    number: "03",
    title: "Transparent Agreements",
    tag: "Financial Clarity",
    description:
      "Every turnkey engagement starts with a documented scope of work, itemized material schedules, and milestone-linked approvals before each phase begins.",
    icon: "contract",
  },
  {
    id: "physical-showroom",
    number: "04",
    title: "Physical Display Center",
    tag: "Accountability",
    description:
      "Inspect full-scale veneers, finishes, stones, and hardware in person at our permanent SG Highway studio before committing to any material order.",
    icon: "showroom",
  },
  {
    id: "stage-quality",
    number: "05",
    title: "Stage-Wise Quality Checks",
    tag: "Execution Safety",
    description:
      "Dedicated onsite supervision monitors structural alignment, electrical safety, finishes, and cabinetry installation against approved drawings at every stage.",
    icon: "quality",
  },
  {
    id: "zero-spam",
    number: "06",
    title: "Zero Data Sharing",
    tag: "Client Respect",
    description:
      "Your phone number and email are never sold to third-party brokers, vendors, or ad networks. Expect direct studio responses only.",
    icon: "shield",
  },
];

const DEFAULT_STEPS: ProcessStep[] = [
  {
    step: "Phase 01",
    title: "Private Brief",
    detail: "Share your vision through our encrypted form or direct studio WhatsApp line.",
  },
  {
    step: "Phase 02",
    title: "Material Sign-Off",
    detail: "Touch and approve real finishes together at our Money Plant High Street Display Center.",
  },
  {
    step: "Phase 03",
    title: "Milestone Reviews",
    detail: "Track every turnkey phase through written scope checks and scheduled site walkthroughs.",
  },
  {
    step: "Phase 04",
    title: "Final Handover",
    detail: "Complete a joint room-by-room inspection and receive your studio handover record.",
  },
];

const EASE_OUT: [number, number, number, number] = [0.25, 1, 0.5, 1];

export default function SecurityTrustSection({
  title = "Protected By Design",
  script = "Trust & Security",
  subtitle = "From encrypted consultation forms to written turnkey milestones and confidential floor plan handling, every detail of working with our SG Highway studio is structured around your peace of mind.",
  metrics = DEFAULT_METRICS,
  pillars = DEFAULT_PILLARS,
  processTitle = "Client Protection Protocol",
  processSteps = DEFAULT_STEPS,
  primaryCta = { text: "Book Private Visit", href: "#contact-plum-form" },
  policyCtaText = "Read Privacy & Security Charter",
  ariaLabel = "Trust, privacy, and security standards",
}: SecurityTrustSectionProps) {
  const reduce = useReducedMotion();
  const { openLegal } = useLegalModal();

  return (
    <section
      aria-label={ariaLabel}
      className="relative overflow-hidden bg-deep py-[var(--section-space)] text-deep-foreground"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 65% 45% at 50% 0%, color-mix(in srgb, var(--secondary) 22%, transparent), transparent 72%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-deep-foreground/30 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-deep-foreground/25 to-transparent"
      />

      <div className="relative mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[48rem] flex-col items-center text-center">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6, ease: EASE_OUT }}
            className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-deep-foreground/25 px-4 py-1.5"
          >
            <ShieldCheck className="size-3.5 text-secondary" strokeWidth={1.5} />
            <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-deep-foreground/85">
              Client Privacy & Studio Safeguards
            </p>
          </motion.div>

          <EraTitle text={title} script={script} rule scriptClassName="text-secondary/95" />

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.15 }}
            className="mt-8 max-w-[40rem] text-balance text-[length:var(--text-body-lg)] leading-[1.6] text-deep-foreground/75"
          >
            {subtitle}
          </motion.p>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.1 }}
          className="mt-[clamp(3rem,6vw,4.5rem)] grid grid-cols-2 border border-deep-foreground/20 lg:grid-cols-4"
        >
          {metrics.map((metric, index) => (
            <div
              key={metric.label}
              className={`flex flex-col items-center justify-center px-5 py-7 text-center sm:py-9 ${
                index % 2 === 1 ? "border-l border-deep-foreground/20" : ""
              } ${index >= 2 ? "border-t border-deep-foreground/20 lg:border-t-0" : ""} ${
                index === 2 ? "lg:border-l" : ""
              }`}
            >
              <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h2)] uppercase leading-none text-secondary">
                {metric.value}
              </p>
              <p className="mt-2.5 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-deep-foreground/70">
                {metric.label}
              </p>
            </div>
          ))}
        </motion.div>

        <div className="mt-[clamp(3rem,5vw,4.5rem)] grid grid-cols-1 gap-px border border-deep-foreground/20 bg-deep-foreground/20 md:grid-cols-2 lg:grid-cols-3">
          {pillars.map((pillar, index) => {
            const Icon = ICON_MAP[pillar.icon];
            return (
              <motion.article
                key={pillar.id}
                initial={reduce ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.7, ease: EASE_OUT, delay: Math.min(index, 5) * 0.06 }}
                className="group relative flex flex-col justify-between bg-deep p-7 transition-colors duration-500 hover:bg-deep-foreground/[0.04] sm:p-9"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex size-12 items-center justify-center rounded-full border border-deep-foreground/25 text-secondary transition-colors duration-500 group-hover:border-secondary group-hover:bg-secondary/10">
                      <Icon className="size-5" strokeWidth={1.35} />
                    </div>
                    <p className="text-[length:var(--text-label)] tabular-nums tracking-[0.18em] text-deep-foreground/45">
                      {pillar.number}
                    </p>
                  </div>

                  <p className="mt-7 text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary/85">
                    {pillar.tag}
                  </p>
                  <h3 className="mt-2 text-[length:var(--text-h3)] uppercase leading-[1.08] text-deep-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-3.5 text-[length:var(--text-small)] leading-[1.68] text-deep-foreground/70">
                    {pillar.description}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="mt-8 h-px w-full bg-deep-foreground/15 transition-colors duration-500 group-hover:bg-secondary/50"
                />
              </motion.article>
            );
          })}
        </div>

        <div className="mt-[clamp(4rem,7vw,6rem)] border-t border-deep-foreground/20 pt-[clamp(2.5rem,5vw,4rem)]">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-[length:var(--text-label)] uppercase tracking-[var(--label-tracking)] text-secondary/85">
                How We Protect Every Project
              </p>
              <h3 className="mt-2 text-[length:var(--text-h2)] uppercase leading-[0.98] text-deep-foreground">
                {processTitle}
              </h3>
            </div>
            <p className="max-w-[26rem] text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/65">
              Every stage requires your direct sign-off before the next begins — keeping your budget, design choices, and home privacy fully in your control.
            </p>
          </div>

          <ol className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {processSteps.map((item, idx) => (
              <motion.li
                key={item.step}
                initial={reduce ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, ease: EASE_OUT, delay: idx * 0.08 }}
                className="relative flex flex-col border-t border-deep-foreground/25 pt-5"
              >
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary">
                  {item.step}
                </p>
                <h4 className="mt-2.5 text-[length:var(--text-h3)] uppercase leading-[1.08] text-deep-foreground">
                  {item.title}
                </h4>
                <p className="mt-2.5 text-[length:var(--text-small)] leading-[1.6] text-deep-foreground/70">
                  {item.detail}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>

        <div className="mt-[clamp(3.5rem,6vw,5rem)] flex flex-col items-center justify-between gap-6 border border-deep-foreground/20 bg-deep-foreground/[0.03] p-7 text-center sm:p-9 lg:flex-row lg:text-left">
          <div className="flex flex-col items-center gap-2 lg:items-start">
            <p className="font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] uppercase leading-[1.05] text-deep-foreground">
              Prefer To Verify Everything In Person?
            </p>
            <p className="text-[length:var(--text-small)] text-deep-foreground/70">
              Visit our SG Highway Display Center — open Mon–Sat 10 AM – 7 PM &amp; Sundays 10 AM – 4 PM.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={() => openLegal("security")}
              className="btn-link text-deep-foreground"
            >
              {policyCtaText}
            </button>
            <a
              href={primaryCta.href}
              className="btn-secondary border-deep-foreground/50 text-deep-foreground hover:border-secondary hover:text-secondary-foreground before:bg-secondary"
            >
              <span className="btn-label">{primaryCta.text}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
