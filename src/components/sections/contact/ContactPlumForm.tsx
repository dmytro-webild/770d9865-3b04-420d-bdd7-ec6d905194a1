import { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Lock, MessageCircle, ShieldCheck } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import EraTitle from "@/components/kit/EraTitle";
import EraArchWindow from "@/components/kit/EraArchWindow";
import { useKitMotion, usePreloadImages } from "@/components/kit/kitMotion";
import Media from "@/components/kit/Media";
import { useSiteForm } from "@/components/kit/submitForm";
import { useLegalModal } from "@/components/legal/legalModalContext";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Detail = { label: string; value: string };

type FormLabels = {
  name?: string;
  email?: string;
  phone?: string;
  enquiry?: string;
  message?: string;
  sending?: string;
  sent?: string;
  thanks?: string;
  error?: string;
};

type ContactPlumFormProps = {
  title?: string;
  script?: string;
  options?: string[];
  labels?: FormLabels;
  submitText?: string;
  whatsappUrl?: string;
  whatsappText?: string;
  highlightBadge?: string;
  imageSrc?: string;
  imageAlt?: string;
  details?: Detail[];
  ariaLabel?: string;
  className?: string;
};

const ContactPlumForm = ({
  title = "Get in touch",
  script = "hello",
  options = ["A booking", "An event", "Something else"],
  labels,
  submitText = "Send",
  whatsappUrl,
  whatsappText = "WhatsApp Direct",
  highlightBadge,
  imageSrc,
  imageAlt = "",
  details = [],
  ariaLabel,
  className,
}: ContactPlumFormProps) => {
  const reduce = useReducedMotion();
  const kit = useKitMotion();
  const formRef = useRef<HTMLFormElement>(null);
  const form = useSiteForm(() => formRef.current?.reset());
  const sectionRef = useRef<HTMLElement>(null);
  const { openLegal } = useLegalModal();
  usePreloadImages(sectionRef, "200%");

  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -10% 0px" },
    transition: { duration: kit.base, ease: kit.ease, delay },
  });

  return (
    <section ref={sectionRef} aria-label={ariaLabel ?? title} className={cn("relative bg-secondary py-[var(--section-space)] text-secondary-foreground", className)}>
      <div className="mx-auto grid w-[var(--container)] grid-cols-1 gap-[clamp(3rem,6vw,5.5rem)] lg:grid-cols-2 lg:items-stretch">
        <div className="flex flex-col gap-[clamp(2rem,4vw,3.5rem)]">
          <div>
            {highlightBadge && (
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-secondary-foreground/25 bg-secondary-foreground/[0.05] px-4 py-1.5">
                <ShieldCheck className="size-3.5 shrink-0" strokeWidth={1.5} />
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[0.16em] text-secondary-foreground/85">
                  {highlightBadge}
                </p>
              </div>
            )}
            <EraTitle text={title} script={script} align="left" className="max-w-[4.5em]" />
          </div>

          <motion.form ref={formRef} {...fade(0.2)} onSubmit={form.onSubmit} className="flex flex-col gap-7">
            {form.honeypot}
            <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.name ?? "Name"}</p>
                <input
                  name="name"
                  required
                  maxLength={100}
                  autoComplete="name"
                  className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
                />
              </label>
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.email ?? "Email"}</p>
                <input
                  name="email"
                  type="email"
                  required
                  maxLength={160}
                  autoComplete="email"
                  className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
                />
              </label>
            </div>
            <div className="grid grid-cols-1 gap-7 xl:grid-cols-2">
              <label className="flex flex-col gap-2">
                <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.phone ?? "Phone / WhatsApp"}</p>
                <input
                  name="phone"
                  type="tel"
                  maxLength={24}
                  autoComplete="tel"
                  placeholder="+91"
                  className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground placeholder:text-secondary-foreground/35 outline-none transition-colors duration-300 focus:border-secondary-foreground"
                />
              </label>
              {options.length > 0 && (
                <label className="flex flex-col gap-2">
                  <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.enquiry ?? "Enquiry"}</p>
                  <select name="topic" defaultValue={options[0]} className="border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground">
                    {options.map((option) => (
                      <option key={option} value={option} className="bg-secondary text-secondary-foreground">
                        {option}
                      </option>
                    ))}
                  </select>
                </label>
              )}
            </div>
            <label className="flex flex-col gap-2">
              <p className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/75">{labels?.message ?? "Message"}</p>
              <textarea
                name="message"
                rows={3}
                maxLength={1200}
                className="resize-none border-0 border-b border-secondary-foreground/30 bg-transparent py-2 text-[length:var(--text-body)] text-secondary-foreground outline-none transition-colors duration-300 focus:border-secondary-foreground"
              />
            </label>

            <label className="flex cursor-pointer items-start gap-3 text-[length:var(--text-small)] leading-[1.5] text-secondary-foreground/80">
              <input
                type="checkbox"
                name="privacy_consent"
                value="accepted"
                required
                className="mt-1 size-4 shrink-0 cursor-pointer accent-primary"
              />
              <span>
                I agree that my enquiry details remain confidential and are handled under the{" "}
                <button
                  type="button"
                  onClick={() => openLegal("privacy")}
                  className="cursor-pointer underline decoration-secondary-foreground/50 underline-offset-4 transition-colors duration-200 hover:text-secondary-foreground hover:decoration-secondary-foreground"
                >
                  Privacy &amp; Confidentiality Policy
                </button>
                .
              </span>
            </label>

            <div className="flex flex-wrap items-center gap-4">
              <button type="submit" disabled={form.sent || form.sending} className="btn-primary disabled:cursor-default">
                <span className="btn-label">
                  {form.sending ? (labels?.sending ?? "Sending") : form.sent ? (labels?.sent ?? "Sent") : form.failed ? (labels?.error ?? "Not sent, please try again") : submitText}
                </span>
              </button>
              {whatsappUrl && (
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary"
                >
                  <MessageCircle className="size-4 shrink-0" strokeWidth={1.5} />
                  <span className="btn-label">{whatsappText}</span>
                </a>
              )}
            </div>

            {form.sent && (
              <p aria-live="polite" className="text-[length:var(--text-small)] font-medium text-secondary-foreground">
                {labels?.thanks ?? "Thank you, we will reply within a day."}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-secondary-foreground/15 pt-5 text-[length:var(--text-label)] uppercase tracking-[0.14em] text-secondary-foreground/70">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="size-3.5 shrink-0" strokeWidth={1.5} />
                SSL-Encrypted Form
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="size-3.5 shrink-0" strokeWidth={1.5} />
                Zero Third-Party Sharing
              </span>
            </div>
          </motion.form>
        </div>

        <div className="flex flex-col gap-8">
          {imageSrc && (
            <div className="flex w-full flex-col border border-secondary-foreground/20 bg-background/30 p-2.5 lg:min-h-[26rem] lg:flex-1">
              <EraArchWindow className="aspect-[4/5] w-full lg:aspect-auto lg:flex-1">
                <Media src={imageSrc} alt={imageAlt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
              </EraArchWindow>
            </div>
          )}
          {details.length > 0 && (
            <motion.dl {...fade(0.3)} className="grid grid-cols-1 gap-6 border-t border-secondary-foreground/20 pt-6 sm:grid-cols-2">
              {details.map((detail) => (
                <div key={detail.label} className="flex flex-col gap-1.5">
                  <dt className="text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-secondary-foreground/65">{detail.label}</dt>
                  <dd className="text-[length:var(--text-small)] leading-[1.6] text-secondary-foreground [overflow-wrap:anywhere]">{detail.value}</dd>
                </div>
              ))}
            </motion.dl>
          )}
        </div>
      </div>
    </section>
  );
};

export default ContactPlumForm;
