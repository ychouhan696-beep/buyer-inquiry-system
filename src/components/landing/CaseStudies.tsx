import { useEffect, useRef, useState } from "react";

import { PrimaryButton, Reveal, SectionHeading } from "./landing-primitives";

type Stat = {
  value: string;
  label: string;
};

type InfoRow = {
  label: string;
  text: string;
};

type CaseStudy = {
  tag: string;
  title: string;
  stats: Stat[];
  info: InfoRow[];
  highlight?: string;
  footnote: string;
};

type ProofImage = {
  src: string;
  alt: string;
  caption: string;
};

const caseStudies: CaseStudy[] = [
  {
    tag: "RESIDENTIAL PLOTS | GREATER NOIDA",
    title: "OM Enclave 5, Gated Plotting Project",
    stats: [
      { value: "₹66.3L", label: "Ad spend" },
      { value: "27,454", label: "Form leads" },
      { value: "~₹241", label: "Avg. cost per lead" },
    ],
    info: [
      {
        label: "Project",
        text: "Fully gated plotted community in Greater Noida with 100 to 250 sq yd plots at ₹37,999 per sq yd. Near Jewar International Airport, connected via Yamuna Expressway and Eastern Peripheral Expressway.",
      },
      {
        label: "Objective",
        text: "Generate plot enquiries on Meta, delivered to the sales team's sheet. Buyers: investors, end users and salaried professionals.",
      },
      {
        label: "What we ran",
        text: "Lead-form campaigns across 3 ad accounts, testing offers and creatives over time.",
      },
    ],
    highlight: "Best single campaign: 1,823 leads at ₹189 CPL on ₹3.45L spend.",
    footnote:
      "Leads are form submissions across 3 ad accounts and may include repeat enquiries from the same person. Source: Meta Ads Manager.",
  },
  {
    tag: "COMMERCIAL | NOIDA",
    title: "EON (Eye of Noida), Commercial Project",
    stats: [
      { value: "₹1.57L", label: "Ad spend" },
      { value: "234", label: "Total enquiries" },
      { value: "~₹670", label: "Avg. cost per enquiry" },
    ],
    info: [
      {
        label: "Project",
        text: "Offices from around ₹50L and commercial units from around ₹80L. Expressway connectivity, 3 metro stations nearby, close to DLF. Promoted with channel partner R.Realtors.",
      },
      {
        label: "Objective",
        text: "Get qualified leads from investors, rental-income seekers and business owners.",
      },
      {
        label: "What we ran",
        text: "Lead-form and messaging campaigns, tested across 14 campaigns.",
      },
    ],
    footnote:
      "234 enquiries = 97 form leads + 137 messaging conversations, counted separately. Source: Meta Ads Manager.",
  },
];

const omProofImages: ProofImage[] = [
  {
    src: "/images/om5-account-1.png",
    alt: "Meta Ads Manager campaign table for OM Enclave 5, account 1",
    caption: "Account 1",
  },
  {
    src: "/images/om5-account-2.png",
    alt: "Meta Ads Manager campaign table for OM Enclave 5, account 2",
    caption: "Account 2",
  },
  {
    src: "/images/om5-account-3.png",
    alt: "Meta Ads Manager campaign table for OM Enclave 5, account 3",
    caption: "Account 3",
  },
];

const eonProofImages: ProofImage[] = [
  {
    src: "/images/eon-account.png",
    alt: "Meta Ads Manager campaign table for EON, R.Realtors ad account",
    caption: "R.Realtors ad account, 14 campaigns, Maximum range",
  },
];

export function CaseStudies() {
  return (
    <section id="case-studies" className="mx-auto max-w-[1280px] scroll-mt-20 px-6 py-[120px]">
      <Reveal>
        <SectionHeading title="Case Studies" className="max-w-2xl" />
        <p className="mt-6 max-w-xl text-base leading-[1.6] text-muted-foreground">
          Real numbers from Meta Ads Manager, recorded 27 to 29 Nov 2026.
        </p>
      </Reveal>
      <div className="mx-auto mt-20 grid max-w-[640px] grid-cols-1 gap-6 lg:max-w-none lg:grid-cols-2 lg:gap-8">
        {caseStudies.map((study, index) => (
          <Reveal key={study.title} delay={index * 90} className="h-full">
            <CaseStudyCard
              study={study}
              proofImages={index === 0 ? omProofImages : eonProofImages}
            />
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <PrimaryButton className="min-h-12 w-full sm:w-auto" />
      </div>
    </section>
  );
}

function CaseStudyCard({ study, proofImages }: { study: CaseStudy; proofImages: ProofImage[] }) {
  return (
    <article className="lift sheen-card flex h-full min-w-0 flex-col rounded-[20px] border border-border bg-card p-5 shadow-[var(--shadow-card)] lg:p-8">
      <p className="font-display text-xs font-extrabold tracking-[0.12em] text-gold uppercase">
        {study.tag}
      </p>
      <h3 className="mt-4 text-2xl tracking-[-0.025em]">{study.title}</h3>
      <dl className="mt-8 grid min-w-0 grid-cols-3 gap-3 border-y border-border py-5 sm:gap-4">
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
      <div className="mt-6 space-y-5 text-sm leading-[1.5] text-muted-foreground">
        {study.info.map((row) => (
          <div key={row.label} className="grid gap-1 lg:grid-cols-[96px_minmax(0,1fr)] lg:gap-4">
            <span className="font-display text-[11px] font-extrabold tracking-[0.12em] text-slate-400 uppercase">
              {row.label}
            </span>
            <span className="min-w-0">{row.text}</span>
          </div>
        ))}
      </div>
      {study.highlight && (
        <p className="mt-6 border-l-2 border-gold pl-4 text-sm leading-[1.5] text-foreground">
          {study.highlight}
        </p>
      )}
      <div className="mt-auto pt-6">
        <p className="text-sm leading-[1.5] text-muted-foreground italic">{study.footnote}</p>
        <ProofBlock isOmEnclave={study.title.startsWith("OM Enclave")} images={proofImages} />
        <span className="mt-5 inline-flex rounded-full border border-gold/50 bg-gold-soft px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-gold uppercase">
          Verified in Meta Ads Manager
        </span>
      </div>
    </article>
  );
}

function ProofBlock({ isOmEnclave, images }: { isOmEnclave: boolean; images: ProofImage[] }) {
  return (
    <div className="mt-6 border-t border-border pt-5">
      <p className="font-display text-[11px] font-extrabold tracking-[0.12em] text-slate-400 uppercase">
        {isOmEnclave ? "Meta Ads Manager screenshots" : "Meta Ads Manager screenshot"}
      </p>
      {isOmEnclave ? (
        <>
          <div className="mt-3 overflow-hidden rounded-lg border border-border">
            <table className="w-full table-fixed text-left text-[13px] leading-[1.4]">
              <thead className="bg-muted/40 text-[11px] tracking-[0.08em] text-muted-foreground uppercase">
                <tr>
                  <th className="w-[42%] px-2 py-2 font-medium sm:px-3">Account</th>
                  <th className="w-[29%] px-2 py-2 font-medium sm:px-3">Spend</th>
                  <th className="w-[29%] px-2 py-2 font-medium sm:px-3">Form leads</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-t border-border">
                  <td className="px-2 py-2 sm:px-3">Neocasa #1</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">₹11.95L</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">6,614</td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-2 py-2 sm:px-3">Neocasa #2</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">₹32.67L</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">12,750</td>
                </tr>
                <tr className="border-t border-border">
                  <td className="px-2 py-2 sm:px-3">Neocasa Ad 3</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">₹21.67L</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">8,090</td>
                </tr>
                <tr className="border-t border-border font-bold">
                  <td className="px-2 py-2 sm:px-3">Total</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">₹66.29L</td>
                  <td className="whitespace-nowrap px-2 py-2 text-gold sm:px-3">27,454</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-3 text-xs leading-[1.5] text-muted-foreground italic">
            Leads for #1 and #2 are the sum of campaign rows. Source: Meta Ads Manager, 27 to 29 Nov
            2026.
          </p>
        </>
      ) : null}
      <ProofGallery images={images} />
    </div>
  );
}

function ProofGallery({ images }: { images: ProofImage[] }) {
  const [activeImage, setActiveImage] = useState<ProofImage | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  return (
    <>
      <div className="mt-4 flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 lg:grid lg:grid-cols-3 lg:overflow-visible">
        {images.map((image) => (
          <figure key={image.src} className="min-w-[82%] snap-start lg:min-w-0">
            <button
              ref={(element) => {
                triggerRefs.current[image.src] = element;
              }}
              type="button"
              className="group block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-card"
              onClick={() => setActiveImage(image)}
              aria-label={`${image.caption}. Tap to enlarge`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading="lazy"
                className="aspect-[16/7] w-full rounded-lg border border-border object-cover object-left-top"
              />
              <figcaption className="mt-2 text-xs leading-[1.4] text-muted-foreground">
                {image.caption}
              </figcaption>
              <span className="mt-1 block text-[11px] text-slate-400">
                Tap to enlarge / Click to enlarge
              </span>
            </button>
          </figure>
        ))}
      </div>
      {activeImage && (
        <ProofViewer
          image={activeImage}
          onClose={() => {
            setActiveImage(null);
            window.setTimeout(() => triggerRefs.current[activeImage.src]?.focus(), 0);
          }}
        />
      )}
    </>
  );
}

function ProofViewer({ image, onClose }: { image: ProofImage; onClose: () => void }) {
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
      aria-label={image.alt}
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
        src={image.src}
        alt={image.alt}
        className="max-h-none max-w-none shrink-0 object-contain"
        onClick={(event) => event.stopPropagation()}
      />
    </div>
  );
}
