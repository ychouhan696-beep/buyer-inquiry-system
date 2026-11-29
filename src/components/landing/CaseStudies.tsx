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
            <CaseStudyCard study={study} />
          </Reveal>
        ))}
      </div>
      <div className="mt-12 flex justify-center">
        <PrimaryButton className="min-h-12 w-full sm:w-auto" />
      </div>
    </section>
  );
}

function CaseStudyCard({ study }: { study: CaseStudy }) {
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
        <span className="mt-5 inline-flex rounded-full border border-gold/50 bg-gold-soft px-3 py-1 text-[11px] font-medium tracking-[0.08em] text-gold uppercase">
          Verified in Meta Ads Manager
        </span>
      </div>
    </article>
  );
}
