const painPoints = [
  {
    icon: "inbox",
    title: "Inbox overload",
    body: "Competitor newsletters quickly turn into scattered folders, filters, and forgotten accounts.",
  },
  {
    icon: "alert",
    title: "Missed promotions",
    body: "Discounts and flash sales can pass before your team sees them or understands the pattern.",
  },
  {
    icon: "compare",
    title: "No structured comparison",
    body: "Campaign type, CTA, discount level, and send timing are hard to compare from raw emails.",
  },
  {
    icon: "clock",
    title: "Manual review time",
    body: "Reading every campaign drains hours that should be spent planning your next move.",
  },
];

const benefits = [
  {
    icon: "monitor",
    title: "Monitor competitor newsletters",
    body: "Add the brands or websites you care about. Recomio keeps the collection workflow organized after setup.",
  },
  {
    icon: "tag",
    title: "Get discount alerts",
    body: "When a competitor sends a promotion, your team gets a focused alert with the discount, CTA, and summary.",
  },
  {
    icon: "spark",
    title: "Receive AI summaries",
    body: "Weekly and monthly reports translate campaign activity into practical marketing intelligence.",
  },
];

const steps = [
  {
    title: "Add competitors",
    body: "Submit the brands or websites you want to monitor.",
  },
  {
    title: "Recomio starts monitoring",
    body: "Your competitors' newsletters are collected through monitored inboxes.",
  },
  {
    title: "AI analyzes every email",
    body: "Recomio extracts campaign type, discounts, CTAs, key messages, and summaries.",
  },
  {
    title: "Receive insights",
    body: "Get discount alerts, weekly summaries, and monthly reports delivered to your inbox.",
  },
];

const features = [
  "Competitor newsletter monitoring",
  "AI email extraction",
  "Discount detection",
  "Promotional alert emails",
  "Weekly AI competitive summaries",
  "Monthly global insights",
  "Competitor-specific observations",
  "Simple customer dashboard",
  "Report history",
  "Admin review and quality control",
  "Mollie subscription billing",
  "Resend-powered email delivery",
];

const audiences = [
  "eCommerce brands",
  "Marketing teams",
  "Growth teams",
  "Founders validating a new market",
  "Agencies managing competitor research",
];

const faqs = [
  {
    question: "Does Recomio automatically find competitors?",
    answer:
      "Not in the MVP. Customers add the competitors they want to monitor so the workflow stays focused and reliable.",
  },
  {
    question: "Do I need to connect my own email inbox?",
    answer:
      "No. Recomio uses monitored inboxes to collect competitor newsletters.",
  },
  {
    question: "Can I add or remove competitors?",
    answer:
      "Yes. Customers can manage their competitor list from their account dashboard.",
  },
  {
    question: "What kind of emails does Recomio analyze?",
    answer:
      "Newsletters, promotional campaigns, launches, discount emails, content campaigns, and other competitor marketing emails.",
  },
  {
    question: "Are the AI insights always perfect?",
    answer:
      "The MVP focuses on practical, useful summaries. Admin review and corrections can be used to improve quality.",
  },
  {
    question: "Is this built for large enterprise analytics?",
    answer:
      "No. Recomio is focused on simple, useful, email-based competitive intelligence for fast-moving teams.",
  },
];

const campaignRows = [
  ["Nike", "12 emails", "3 discounts", "+18% activity"],
  ["Adidas", "16 emails", "2 discounts", "Launch-heavy"],
  ["Gymshark", "14 emails", "3 discounts", "Urgency-led"],
];

const iconPaths: Record<string, string[]> = {
  inbox: [
    "M4 6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 17.5v-11Z",
    "M4 13h4l2 3h4l2-3h4",
  ],
  alert: [
    "M12 4 3.5 19h17L12 4Z",
    "M12 9v4",
    "M12 16h.01",
  ],
  compare: [
    "M6 5v14",
    "M18 5v14",
    "M6 8h8",
    "M10 16h8",
  ],
  clock: [
    "M12 20a8 8 0 1 0 0-16 8 8 0 0 0 0 16Z",
    "M12 8v4l3 2",
  ],
  monitor: [
    "M4 5.5A2.5 2.5 0 0 1 6.5 3h11A2.5 2.5 0 0 1 20 5.5v8A2.5 2.5 0 0 1 17.5 16h-11A2.5 2.5 0 0 1 4 13.5v-8Z",
    "M9 21h6",
    "M12 16v5",
  ],
  tag: [
    "M4 11.5V5h6.5L20 14.5 14.5 20 4 9.5Z",
    "M8 8h.01",
  ],
  spark: [
    "M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z",
    "M5 17l.8 2.2L8 20l-2.2.8L5 23l-.8-2.2L2 20l2.2-.8L5 17Z",
  ],
  check: ["M5 12.5 9.2 17 19 7"],
};

function Icon({ name, className = "" }: { name: string; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      {iconPaths[name].map((path) => (
        <path d={path} key={path} />
      ))}
    </svg>
  );
}

function SectionHeader({
  eyebrow,
  title,
  body,
  inverse = false,
}: {
  eyebrow?: string;
  title: string;
  body?: string;
  inverse?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.16em] ${
            inverse ? "text-indigo-300" : "text-indigo-600"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`text-3xl font-semibold tracking-tight sm:text-4xl ${
          inverse ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>
      {body ? (
        <p
          className={`mt-5 text-lg leading-8 ${
            inverse ? "text-slate-300" : "text-slate-600"
          }`}
        >
          {body}
        </p>
      ) : null}
    </div>
  );
}

function PrimaryCta({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="inline-flex min-h-12 items-center justify-center rounded-full bg-slate-950 px-6 text-sm font-semibold text-white shadow-[0_14px_30px_rgba(15,23,42,0.18)] transition hover:-translate-y-0.5 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2"
      href="#pricing"
    >
      {children}
    </a>
  );
}

function SecondaryCta({ children }: { children: React.ReactNode }) {
  return (
    <a
      className="inline-flex min-h-12 items-center justify-center rounded-full border border-slate-200 bg-white px-6 text-sm font-semibold text-slate-800 shadow-sm transition hover:-translate-y-0.5 hover:border-slate-300 hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-slate-400 focus:ring-offset-2"
      href="#how-it-works"
    >
      {children}
    </a>
  );
}

function HeroPreview() {
  return (
    <div className="relative mx-auto w-full max-w-xl">
      <div className="absolute -inset-4 rounded-[2rem] bg-indigo-100/60 blur-3xl" />
      <div className="relative overflow-hidden rounded-[1.75rem] border border-slate-200 bg-white shadow-[0_24px_80px_rgba(15,23,42,0.16)]">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <div>
            <p className="text-sm font-semibold text-slate-950">
              Weekly Competitive Summary
            </p>
            <p className="mt-1 text-xs text-slate-500">April 22 - April 28</p>
          </div>
          <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            Ready
          </span>
        </div>

        <div className="grid grid-cols-2 gap-px bg-slate-100 sm:grid-cols-4">
          {[
            ["42", "emails monitored"],
            ["8", "discounts detected"],
            ["5", "launch campaigns"],
            ["3", "content campaigns"],
          ].map(([value, label]) => (
            <div className="bg-white p-4" key={label}>
              <p className="text-2xl font-semibold text-slate-950">{value}</p>
              <p className="mt-1 text-xs leading-5 text-slate-500">{label}</p>
            </div>
          ))}
        </div>

        <div className="space-y-3 p-5">
          {campaignRows.map(([brand, emails, discounts, trend]) => (
            <div
              className="grid grid-cols-[1fr_auto] gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4 sm:grid-cols-[1.1fr_0.8fr_0.8fr_1fr]"
              key={brand}
            >
              <p className="text-sm font-semibold text-slate-950">{brand}</p>
              <p className="text-sm text-slate-600">{emails}</p>
              <p className="text-sm text-slate-600">{discounts}</p>
              <p className="col-span-2 text-sm font-medium text-indigo-700 sm:col-span-1">
                {trend}
              </p>
            </div>
          ))}
        </div>

        <div className="border-t border-slate-100 bg-indigo-50/60 p-5">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-700">
            AI summary
          </p>
          <p className="mt-2 text-sm leading-6 text-slate-700">
            Competitors increased discount activity this week, with most
            campaigns focused on urgency and limited-time offers.
          </p>
        </div>
      </div>
    </div>
  );
}

function PreviewCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-[0_16px_50px_rgba(15,23,42,0.07)]">
      <div className="mb-5 flex items-center justify-between border-b border-slate-100 pb-4">
        <h3 className="text-lg font-semibold text-slate-950">{title}</h3>
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-500" />
      </div>
      {children}
    </article>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
      <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
        {label}
      </p>
      <p className="mt-2 text-xl font-semibold text-slate-950">{value}</p>
    </div>
  );
}

function PricingCard({
  name,
  price,
  cta,
  highlighted = false,
  items,
}: {
  name: string;
  price: string;
  cta: string;
  highlighted?: boolean;
  items: string[];
}) {
  return (
    <article
      className={`rounded-3xl border p-7 shadow-[0_18px_60px_rgba(15,23,42,0.08)] ${
        highlighted
          ? "border-slate-950 bg-slate-950 text-white"
          : "border-slate-200 bg-white text-slate-950"
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-xl font-semibold">{name}</h3>
          <p
            className={`mt-2 text-sm ${
              highlighted ? "text-slate-300" : "text-slate-500"
            }`}
          >
            Founding pricing: 50% off while subscribed
          </p>
        </div>
        {highlighted ? (
          <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-slate-950">
            Popular
          </span>
        ) : null}
      </div>
      <p className="mt-8 text-4xl font-semibold tracking-tight">
        {price}
        <span
          className={`text-base font-medium ${
            highlighted ? "text-slate-300" : "text-slate-500"
          }`}
        >
          /month
        </span>
      </p>
      <ul className="mt-7 space-y-4">
        {items.map((item) => (
          <li className="flex gap-3 text-sm leading-6" key={item}>
            <Icon
              className={`mt-1 h-4 w-4 flex-none ${
                highlighted ? "text-emerald-300" : "text-emerald-600"
              }`}
              name="check"
            />
            <span className={highlighted ? "text-slate-200" : "text-slate-600"}>
              {item}
            </span>
          </li>
        ))}
      </ul>
      <a
        className={`mt-8 inline-flex min-h-12 w-full items-center justify-center rounded-full px-5 text-sm font-semibold transition focus:outline-none focus:ring-2 focus:ring-offset-2 ${
          highlighted
            ? "bg-white text-slate-950 hover:bg-slate-100 focus:ring-white focus:ring-offset-slate-950"
            : "bg-slate-950 text-white hover:bg-slate-800 focus:ring-slate-950"
        }`}
        href="#"
      >
        {cta}
      </a>
    </article>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f7f8fb] text-slate-950">
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-[#f7f8fb]/85 backdrop-blur-xl">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-6 lg:px-8"
        >
          <a className="flex items-center gap-3" href="#">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-slate-950 text-sm font-bold text-white">
              R
            </span>
            <span className="text-lg font-semibold tracking-tight">
              Recomio
            </span>
          </a>
          <div className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a className="transition hover:text-slate-950" href="#how-it-works">
              How it works
            </a>
            <a className="transition hover:text-slate-950" href="#features">
              Features
            </a>
            <a className="transition hover:text-slate-950" href="#pricing">
              Pricing
            </a>
            <a className="transition hover:text-slate-950" href="#faq">
              FAQ
            </a>
          </div>
          <a
            className="inline-flex min-h-10 items-center justify-center rounded-full bg-slate-950 px-4 text-sm font-semibold text-white transition hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-slate-950 focus:ring-offset-2"
            href="#pricing"
          >
            Start monitoring
          </a>
        </nav>
      </header>

      <section className="relative overflow-hidden border-b border-slate-200/70">
        <div className="absolute inset-x-0 top-0 h-64 bg-[radial-gradient(circle_at_50%_0%,rgba(79,70,229,0.16),transparent_55%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-20 sm:px-6 sm:py-24 lg:grid-cols-[1fr_0.92fr] lg:px-8 lg:py-28">
          <div>
            <p className="mb-5 inline-flex rounded-full border border-indigo-200 bg-white px-4 py-2 text-sm font-semibold text-indigo-700 shadow-sm">
              AI-powered competitor email intelligence
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold tracking-tight text-slate-950 sm:text-6xl lg:text-7xl">
              Know what your competitors are emailing before your next campaign.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl sm:leading-9">
              Recomio tracks competitor newsletters, detects promotions, and
              sends you weekly AI summaries, discount alerts, and monthly
              insights without manually checking inboxes.
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <PrimaryCta>Start monitoring competitors</PrimaryCta>
              <SecondaryCta>See how it works</SecondaryCta>
            </div>
            <p className="mt-5 max-w-xl text-sm leading-6 text-slate-500">
              Built for marketers, eCommerce teams, and growth teams who want
              faster competitive insights.
            </p>
          </div>
          <HeroPreview />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 lg:px-8" id="problem">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            body="Marketers often subscribe to competitor newsletters, but the process becomes messy: too many inboxes, missed campaigns, inconsistent summaries, slow alerts, and insights spread across individual emails."
            title="Competitor newsletters are valuable. Manually tracking them is not."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {painPoints.map((point) => (
              <article
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                key={point.title}
              >
                <Icon
                  className="h-7 w-7 text-indigo-600"
                  name={point.icon}
                />
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {point.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {point.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            body="Recomio collects competitor emails, analyzes them with AI, and delivers simple insights through alerts, weekly summaries, and monthly reports."
            eyebrow="The solution"
            title="Recomio turns competitor emails into clear marketing intelligence."
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {benefits.map((benefit) => (
              <article
                className="rounded-3xl border border-slate-200 bg-[#f7f8fb] p-7"
                key={benefit.title}
              >
                <div className="grid h-12 w-12 place-items-center rounded-2xl bg-indigo-600 text-white">
                  <Icon className="h-6 w-6" name={benefit.icon} />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-slate-950">
                  {benefit.title}
                </h3>
                <p className="mt-3 leading-7 text-slate-600">{benefit.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 lg:px-8" id="how-it-works">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="How Recomio works" />
          <div className="mt-12 grid gap-5 lg:grid-cols-4">
            {steps.map((step, index) => (
              <article
                className="relative rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                key={step.title}
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-slate-950 text-sm font-semibold text-white">
                  {index + 1}
                </span>
                <h3 className="mt-6 text-lg font-semibold text-slate-950">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {step.body}
                </p>
              </article>
            ))}
          </div>
          <p className="mx-auto mt-8 max-w-3xl rounded-2xl border border-indigo-100 bg-indigo-50 px-5 py-4 text-center text-sm leading-6 text-indigo-900">
            For the MVP, competitor setup can be handled manually to keep the
            workflow simple and reliable.
          </p>
        </div>
      </section>

      <section className="bg-slate-950 px-5 py-20 text-white sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader
            body="Alerts, summaries, and insights are focused on the campaign details your team can act on."
            inverse
            title="Everything you need to understand competitor email activity"
          />
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            <PreviewCard title="Discount Alert">
              <div className="space-y-4 text-sm text-slate-600">
                <div className="rounded-2xl bg-rose-50 px-4 py-3 font-semibold text-rose-700">
                  Discount detected
                </div>
                <Metric label="Competitor" value="Brand A" />
                <Metric label="Subject" value="48-hour sale: 25% off" />
                <div className="grid grid-cols-2 gap-3">
                  <Metric label="Discount" value="25%" />
                  <Metric label="CTA" value="Shop now" />
                </div>
                <p className="rounded-2xl bg-slate-50 p-4 leading-6">
                  Brand A is using urgency and a limited-time discount to drive
                  conversions.
                </p>
              </div>
            </PreviewCard>

            <PreviewCard title="Weekly Summary">
              <div className="grid grid-cols-2 gap-3">
                <Metric label="Total emails" value="27" />
                <Metric label="Discounts" value="6" />
                <Metric label="Launch campaigns" value="4" />
                <Metric label="Content campaigns" value="9" />
              </div>
              <p className="mt-4 rounded-2xl bg-indigo-50 p-4 text-sm leading-6 text-indigo-900">
                Discount activity increased compared to last week, especially
                among fashion and lifestyle brands.
              </p>
            </PreviewCard>

            <PreviewCard title="Monthly Insights">
              <div className="space-y-3">
                <Metric label="Most active competitor" value="Brand B" />
                <Metric label="Average email frequency" value="3.4 / week" />
                <div className="rounded-2xl border border-slate-100 bg-slate-50 p-4">
                  <p className="text-xs font-medium uppercase tracking-[0.12em] text-slate-500">
                    Campaign type breakdown
                  </p>
                  <div className="mt-4 space-y-3">
                    {[
                      ["Discount", "42%"],
                      ["Launch", "28%"],
                      ["Content", "30%"],
                    ].map(([label, width]) => (
                      <div key={label}>
                        <div className="mb-1 flex justify-between text-xs text-slate-500">
                          <span>{label}</span>
                          <span>{width}</span>
                        </div>
                        <div className="h-2 rounded-full bg-slate-200">
                          <div
                            className="h-2 rounded-full bg-indigo-600"
                            style={{ width }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="rounded-2xl bg-emerald-50 p-4 text-sm leading-6 text-emerald-900">
                  Brand B shifted from product launches to discount-led
                  campaigns during the last two weeks.
                </p>
              </div>
            </PreviewCard>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8" id="features">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Built around the insights marketers actually need" />
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <div
                className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-[#f7f8fb] px-4 py-4"
                key={feature}
              >
                <Icon className="h-5 w-5 flex-none text-emerald-600" name="check" />
                <span className="text-sm font-medium text-slate-700">
                  {feature}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="For teams that want to move faster than their competitors" />
          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-5">
            {audiences.map((audience) => (
              <article
                className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                key={audience}
              >
                <div className="mb-6 h-1.5 w-12 rounded-full bg-indigo-600" />
                <h3 className="text-lg font-semibold leading-7 text-slate-950">
                  {audience}
                </h3>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8" id="pricing">
        <div className="mx-auto max-w-5xl">
          <SectionHeader title="Simple pricing for early users" />
          <div className="mt-12 grid gap-6 lg:grid-cols-2">
            <PricingCard
              cta="Start with Starter"
              items={[
                "Up to 10 newsletters monitored",
                "Weekly summaries",
                "Discount alerts",
                "Basic analytics",
                "Global monthly trends",
              ]}
              name="Starter"
              price="€29"
            />
            <PricingCard
              cta="Start with Growth"
              highlighted
              items={[
                "Up to 20 newsletters monitored",
                "Weekly summaries",
                "Discount alerts",
                "Basic analytics",
                "Global monthly trends",
                "Monthly competitor-specific observations",
              ]}
              name="Growth"
              price="€59"
            />
          </div>
          <p className="mt-6 text-center text-sm text-slate-500">
            Founding pricing stays locked while your subscription remains active.
          </p>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeader title="Manual tracking vs Recomio" />
          <div className="mt-12 overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="grid bg-slate-950 text-white md:grid-cols-2">
              <div className="border-b border-white/10 p-5 font-semibold md:border-b-0 md:border-r">
                Manual tracking
              </div>
              <div className="p-5 font-semibold">Recomio</div>
            </div>
            <div className="grid md:grid-cols-2">
              <ul className="divide-y divide-slate-100 border-b border-slate-100 md:border-b-0 md:border-r">
                {[
                  "Subscribe manually",
                  "Check multiple inboxes",
                  "Miss campaigns",
                  "Manually read every email",
                  "No structured reporting",
                  "No instant discount alerts",
                ].map((item) => (
                  <li className="px-5 py-4 text-sm text-slate-600" key={item}>
                    {item}
                  </li>
                ))}
              </ul>
              <ul className="divide-y divide-slate-100">
                {[
                  "Competitors organized in one place",
                  "Emails collected automatically after setup",
                  "AI extracts key details",
                  "Alerts for discounts",
                  "Weekly summaries",
                  "Monthly insights",
                ].map((item) => (
                  <li
                    className="flex items-center gap-3 px-5 py-4 text-sm font-medium text-slate-700"
                    key={item}
                  >
                    <Icon className="h-4 w-4 text-emerald-600" name="check" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-5 py-20 sm:px-6 lg:px-8" id="faq">
        <div className="mx-auto max-w-4xl">
          <SectionHeader title="FAQ" />
          <div className="mt-12 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-[#f7f8fb]">
            {faqs.map((faq) => (
              <details className="group p-6" key={faq.question}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-left text-base font-semibold text-slate-950">
                  {faq.question}
                  <span className="grid h-7 w-7 flex-none place-items-center rounded-full border border-slate-300 text-slate-500 transition group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-4 max-w-3xl text-sm leading-6 text-slate-600">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 py-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl rounded-[2rem] bg-slate-950 px-6 py-16 text-center text-white shadow-[0_24px_80px_rgba(15,23,42,0.22)] sm:px-12">
          <h2 className="text-4xl font-semibold tracking-tight sm:text-5xl">
            Stop manually checking competitor newsletters.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-slate-300">
            Let Recomio monitor, analyze, and summarize competitor email
            activity for you.
          </p>
          <div className="mt-9">
            <a
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold text-slate-950 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-slate-950"
              href="#pricing"
            >
              Start monitoring competitors
            </a>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 px-5 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-semibold text-slate-950">Recomio</p>
          <p>Competitor email intelligence for practical marketing teams.</p>
        </div>
      </footer>
    </main>
  );
}
