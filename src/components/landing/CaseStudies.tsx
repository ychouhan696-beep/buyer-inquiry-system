import { useEffect, useRef, useState } from "react";

import { Reveal, SectionHeading } from "./landing-primitives";

type Stat = {
  value: string;
  label: string;
};

type CaseStudy = {
  tag: string;
  title: string;
  line: string;
  stats: Stat[];
  screenshot: string;
  alt: string;
};

const caseStudies: CaseStudy[] = [
  {
    tag: "RESIDENTIAL PLOTS | GREATER NOIDA",
    title: "OM Enclave 5, Gated Plotting Project",
    line: "Fully gated plots 100-250 sq yd in Greater Noida, near Jewar Airport.",
    stats: [
      { value: "₹66.3L", label: "Ad Spend" },
      { value: "27,454", label: "Form Leads" },
      { value: "~₹241", label: "Cost / Lead" },
    ],
    screenshot: "/images/case-study-1.png",
    alt: "Meta Ads Manager campaign results for OM Enclave 5",
  },
  {
    tag: "COMMERCIAL | NOIDA",
    title: "EON (Eye of Noida), Commercial Project",
    line: "Commercial units in Noida, near expressway + 3 metro stations.",
    stats: [
      { value: "₹1.57L", label: "Ad Spend" },
      { value: "234", label: "Enquiries" },
      { value: "~₹670", label: "Cost / Enquiry" },
    ],
    screenshot: "/images/case-study-2.png",
    alt: "Meta Ads Manager campaign results for EON",
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="mx-auto max-w-[1280px] scroll-mt-20 px-6 py-[120px]">
      <Reveal>
        <SectionHeading title="Case Studies" className="max-w-2xl" />
      </Reveal>
      <div className="mt-20 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
        {caseStudies.map((study, index) => (
          <Reveal key={study.title} delay={index * 90} className="h-full">
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <article className="lift sheen-card flex h-full min-w-0 flex-col rounded-[24px] border border-gold/40 bg-card p-5 shadow-[var(--shadow-card)] sm:p-7 lg:p-8">
      <p className="font-display text-xs font-extrabold tracking-[0.12em] text-gold uppercase">
        {study.tag}
      </p>
      <h3 className="mt-4 text-2xl tracking-[-0.025em] sm:text-3xl">{study.title}</h3>

      <dl className="mt-7 grid min-w-0 grid-cols-3 gap-3 border-y border-border py-5 sm:gap-4">
        {study.stats.map((stat) => (
          <div key={stat.label} className="min-w-0">
            <dt className="text-[11px] leading-[1.35] tracking-[0.1em] text-muted-foreground uppercase">
              {stat.label}
            </dt>
            <dd className="mt-2 whitespace-nowrap font-display text-[clamp(1.25rem,4vw,2.25rem)] leading-none font-extrabold tracking-[-0.04em] text-gold">
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-5 text-sm leading-[1.55] text-muted-foreground sm:text-[15px]">
        {study.line}
      </p>

      <div className="mt-auto pt-6">
        <div className="overflow-hidden rounded-2xl border border-border bg-background">
          <button
            ref={triggerRef}
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Enlarge Meta Ads Manager screenshot"
            className="group block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-card"
          >
            <img
              src={study.screenshot}
              alt={study.alt}
              loading="lazy"
              className="w-full object-contain"
            />
          </button>
        </div>
        <p className="mt-3 text-center text-xs text-slate-400">Tap to enlarge</p>

        <span className="mt-5 inline-flex rounded-full border border-gold/50 bg-gold-soft px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-gold uppercase">
          Verified in Meta Ads Manager
        </span>
      </div>

      {open && (
        <ProofViewer
          src={study.screenshot}
          alt={study.alt}
          onClose={() => {
            setOpen(false);
            window.setTimeout(() => triggerRef.current?.focus(), 0);
          }}
        />
      )}
    </article>
  );
}

function ProofViewer({ src, alt, onClose }: { src: string; alt: string; onClose: () => void }) {
  const viewerRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !viewerRef.current) return;
      const focusable = viewerRef.current.querySelectorAll<HTMLElement>(
        'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  return (
    <div
      ref={viewerRef}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      tabIndex={-1}
      className="fixed inset-0 z-50 flex items-center justify-center overflow-auto bg-slate-950/95 p-4 sm:p-8 motion-reduce:transition-none"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <button
        ref={closeRef}
        type="button"
        aria-label="Close image viewer"
        className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-slate-900/80 text-2xl leading-none text-white transition-colors hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold sm:top-6 sm:right-6"
        onClick={onClose}
      >
        <span aria-hidden="true">×</span>
      </button>
      <img
        src={src}
        alt={alt}
        className="max-h-none max-w-none shrink-0 object-contain"
        onClick={(event) => event.stopPropagation()}
      />
    </div>
  );
}
