import {
  BadgePercent,
  BellRing,
  CheckCircle2,
  Clock3,
  GitCompareArrows,
  Inbox,
  MonitorSmartphone,
  Sparkles,
  TriangleAlert,
} from "lucide-react";

import { HeroSection } from "@/components/ui/hero-section-9";

const painPoints = [
  {
    icon: Inbox,
    title: "Inbox overload",
    body: "Competitor newsletters pile up across folders and burner accounts until valuable campaigns disappear into noise.",
  },
  {
    icon: TriangleAlert,
    title: "Missed promotions",
    body: "Flash sales and discount spikes often land after the best response window has already passed.",
  },
  {
    icon: GitCompareArrows,
    title: "Hard to compare",
    body: "CTAs, timing, offer depth, and campaign cadence are difficult to compare from raw emails alone.",
  },
  {
    icon: Clock3,
    title: "Manual review",
    body: "Reading every campaign steals hours from planning, testing, and launching your own messaging.",
  },
];

const benefits = [
  {
    icon: MonitorSmartphone,
    title: "Monitor competitor newsletters",
    body: "Track the brands you care about and keep every campaign in one workflow instead of scattered inboxes.",
  },
  {
    icon: BellRing,
    title: "Get discount alerts",
    body: "See promotions quickly with the offer, CTA, and timing surfaced in a format your team can scan fast.",
  },
  {
    icon: Sparkles,
    title: "Receive AI summaries",
    body: "Turn campaign activity into practical weekly and monthly takeaways without writing the recap yourself.",
  },
];

const steps = [
  {
    title: "Add competitors",
    body: "Choose the brands, stores, or vertical leaders you want to watch.",
  },
  {
    title: "Campaigns are collected",
    body: "Recomio tracks newsletter activity and keeps the data organized as new campaigns arrive.",
  },
  {
    title: "AI extracts signal",
    body: "Discounts, CTAs, timing, content angles, and recurring patterns are summarized automatically.",
  },
  {
    title: "Your team gets the pulse",
    body: "Review alerts, weekly briefs, and monthly summaries with enough context to respond confidently.",
  },
];

const features = [
  "Competitor newsletter monitoring",
  "AI email extraction",
  "Offer and CTA detection",
  "Promotional alert emails",
  "Weekly competitive digests",
  "Monthly trend summaries",
];

const faqs = [
  {
    question: "Does Recomio automatically discover competitors?",
    answer:
      "Not in this flow. Your team picks which brands to monitor so the signal stays relevant and the setup remains predictable.",
  },
  {
    question: "Do customers need to connect their own inbox?",
    answer:
      "No. Recomio handles monitored collection workflows instead of requiring each customer to wire personal inbox access.",
  },
  {
    question: "What kind of campaigns can it analyze?",
    answer:
      "Promotional emails, launches, newsletters, discount pushes, content campaigns, and other recurring competitor email sends.",
  },
];

function SectionHeader({
  eyebrow,
  title,
  body,
  inverse = false,
}: {
  eyebrow?: string;
  title: string;
  body: string;
  inverse?: boolean;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow ? (
        <p
          className={`mb-3 text-sm font-semibold uppercase tracking-[0.18em] ${
            inverse ? "text-sky-200" : "text-sky-700"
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
      <p
        className={`mt-5 text-lg leading-8 ${
          inverse ? "text-slate-300" : "text-slate-600"
        }`}
      >
        {body}
      </p>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <HeroSection />

      <main className="bg-[#f7f8fb] text-slate-950">
        <section className="px-5 py-20 sm:px-6 lg:px-8" id="solution">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              body="Competitive email data matters, but manual collection and analysis breaks down as soon as volume increases."
              title="Why teams replace inbox monitoring with a dedicated workflow"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
              {painPoints.map(({ icon: Icon, title, body }) => (
                <article
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                  key={title}
                >
                  <Icon className="h-7 w-7 text-sky-700" />
                  <h3 className="mt-5 text-lg font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 sm:px-6 lg:px-8" id="features">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              body="Recomio collects competitor campaigns, detects what changed, and delivers a cleaner summary than raw inbox review."
              eyebrow="The workflow"
              title="Signal first, noise later"
            />
            <div className="mt-12 grid gap-6 lg:grid-cols-3">
              {benefits.map(({ icon: Icon, title, body }) => (
                <article
                  className="rounded-3xl border border-slate-200 bg-[#f7f8fb] p-7"
                  key={title}
                >
                  <div className="grid h-12 w-12 place-items-center rounded-2xl bg-sky-700 text-white">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-6 text-xl font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              body="The product flow is designed to stay simple for teams that need a weekly competitive pulse, not a heavyweight analytics suite."
              eyebrow="How it works"
              title="From monitored email to usable insight"
            />
            <div className="mt-12 grid gap-5 lg:grid-cols-4">
              {steps.map(({ title, body }, index) => (
                <article
                  className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
                  key={title}
                >
                  <p className="text-sm font-semibold text-sky-700">
                    0{index + 1}
                  </p>
                  <h3 className="mt-4 text-lg font-semibold text-slate-950">
                    {title}
                  </h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">
                    {body}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-slate-950 px-5 py-20 text-white sm:px-6 lg:px-8" id="pricing">
          <div className="mx-auto max-w-6xl">
            <SectionHeader
              body="Founding teams usually start with one lean workflow: monitor competitors, catch offers, and review one concise digest."
              eyebrow="What you get"
              inverse
              title="A focused feature set for fast-moving marketing teams"
            />
            <div className="mt-12 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {features.map((feature) => (
                <div
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                  key={feature}
                >
                  <CheckCircle2 className="h-5 w-5 flex-none text-emerald-300" />
                  <span className="text-sm text-slate-200">{feature}</span>
                </div>
              ))}
            </div>
            <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/5 p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.18em] text-sky-200">
                    Founding plan
                  </p>
                  <h3 className="mt-3 text-3xl font-semibold">$49/month</h3>
                  <p className="mt-3 max-w-2xl text-slate-300">
                    Built for eCommerce and growth teams that want a cleaner
                    answer to competitor email monitoring without an enterprise
                    rollout.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm text-slate-200">
                  <BadgePercent className="h-4 w-4 text-sky-200" />
                  Founding pricing while subscribed
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white px-5 py-20 sm:px-6 lg:px-8" id="faq">
          <div className="mx-auto max-w-4xl">
            <SectionHeader
              body="These are the main product assumptions behind the current landing page and hero integration."
              eyebrow="FAQ"
              title="Common questions"
            />
            <div className="mt-12 space-y-4">
              {faqs.map(({ question, answer }) => (
                <article
                  className="rounded-3xl border border-slate-200 bg-[#f7f8fb] p-6"
                  key={question}
                >
                  <h3 className="text-lg font-semibold text-slate-950">
                    {question}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {answer}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
