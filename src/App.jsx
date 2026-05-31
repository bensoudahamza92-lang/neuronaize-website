import {
  ArrowRight,
  BarChart3,
  Bot,
  BrainCircuit,
  Building2,
  CheckCircle2,
  ChevronDown,
  CircleDollarSign,
  DatabaseZap,
  Factory,
  HeartPulse,
  LineChart,
  Linkedin,
  Network,
  Radar,
  ShieldCheck,
  ShoppingBag,
  Target,
  Zap,
} from 'lucide-react';
import { motion } from 'framer-motion';

const navItems = ['Solutions', 'Industries', 'Use Cases', 'Process', 'Founders', 'FAQ'];

const trustSignals = [
  'Built for regulated environments',
  'From strategy to implementation',
  'Clear business cases and roadmaps',
  'Secure, static website experience',
];

const heroMetrics = [
  { value: '6+', label: 'core solution areas' },
  { value: '3', label: 'phases from idea to scale' },
  { value: '24/7', label: 'operational decision support' },
];

const discoveryMailto = 'mailto:hamza.bensouda@neuronaize.com?subject=Discovery%20Call%20with%20NeuronAize';

const solutions = [
  {
    title: 'AI & Machine Learning',
    description: 'Models designed around measurable business decisions, not experiments without an owner.',
    icon: BrainCircuit,
  },
  {
    title: 'Predictive Analytics',
    description: 'Forecast demand, risk, behavior, and performance so teams can plan with more confidence.',
    icon: LineChart,
  },
  {
    title: 'Recommendation Systems',
    description: 'Personalized offers, products, and next actions based on the data you already hold.',
    icon: Target,
  },
  {
    title: 'Data Strategy & Engineering',
    description: 'Reliable data foundations, pipelines, and governance that make advanced analytics practical.',
    icon: DatabaseZap,
  },
  {
    title: 'Intelligent Automation',
    description: 'Automation for high-volume workflows where speed, consistency, and control matter.',
    icon: Bot,
  },
  {
    title: 'Customer Intelligence',
    description: 'Segments, churn signals, lifetime value, and behavior patterns translated into action.',
    icon: Radar,
  },
];

const industries = [
  { name: 'Financial Services', icon: CircleDollarSign },
  { name: 'Insurance', icon: ShieldCheck },
  { name: 'Retail & E-commerce', icon: ShoppingBag },
  { name: 'Healthcare', icon: HeartPulse },
  { name: 'Telecommunications', icon: Network },
  { name: 'Data-intensive businesses', icon: Factory },
];

const useCases = [
  'Product recommendations',
  'Customer segmentation',
  'Forecasting',
  'Risk scoring',
  'Process automation',
  'Decision support',
];

const process = [
  {
    step: '01',
    title: 'Discover',
    description: 'We identify the decisions, data, risks, and use cases where AI can create real value.',
  },
  {
    step: '02',
    title: 'Build',
    description: 'We design and implement focused solutions using your data, systems, and operating constraints.',
  },
  {
    step: '03',
    title: 'Scale',
    description: 'We help move from pilot to production with governance, monitoring, and adoption support.',
  },
];

const differentiators = [
  'Business value comes before model selection.',
  'Strategy, engineering, and implementation stay connected.',
  'Every initiative has a clear roadmap, owner, and success measure.',
  'Solutions are designed to fit your stack and governance model.',
];

const founders = [
  {
    name: 'Hamza Bensouda',
    linkedin: 'https://www.linkedin.com/in/hamzabensouda/',
  },
  {
    name: 'Dr. Ahmed Tahiri Jouti',
    linkedin: 'https://www.linkedin.com/in/dr-ahmed-tahiri-jouti-06bb4b50/',
  },
];

const faqs = [
  {
    question: 'What does NeuronAize help companies build?',
    answer:
      'NeuronAize helps companies build practical Data & AI solutions such as predictive models, recommendation engines, risk scoring, customer intelligence, data platforms, and automation workflows.',
  },
  {
    question: 'Do we need a mature data platform before starting?',
    answer:
      'No. We can start by assessing your data maturity, selecting realistic use cases, and defining the foundation needed before investing in larger AI programs.',
  },
  {
    question: 'Which industries do you support?',
    answer:
      'We work with banks, insurers, retailers, healthcare organizations, telecom operators, and data-intensive companies where better decisions can improve growth, risk, service, or efficiency.',
  },
  {
    question: 'Is this website connected to a backend?',
    answer: 'No. This landing page is fully static and can be deployed on any modern static hosting platform.',
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const staggerGroup = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div
      className="mx-auto mb-14 max-w-3xl text-center sm:mb-16"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      variants={fadeUp}
      transition={{ duration: 0.58, ease: 'easeOut' }}
    >
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">{eyebrow}</p>
      <h2 className="gradient-text text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">{title}</h2>
      {description ? <p className="mt-5 text-base leading-8 text-slate-300 sm:text-lg">{description}</p> : null}
    </motion.div>
  );
}

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-ink text-slate-100">
      <Navbar />
      <Hero />
      <TrustIndicators />
      <WhatWeDo />
      <Industries />
      <UseCases />
      <Process />
      <WhyNeuronAize />
      <Founders />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  );
}

function Navbar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/72 backdrop-blur-2xl">
      <nav className="section-shell flex h-20 items-center justify-between">
        <a href="#top" className="flex items-center gap-3" aria-label="NeuronAize home">
          <span className="rounded-lg border border-white/15 bg-white px-3 py-2 shadow-glow">
            <img src="/neuronaize-logo.png" alt="NeuronAize" className="h-7 w-auto max-w-[170px] object-contain sm:h-8 sm:max-w-[190px]" />
          </span>
        </a>
        <div className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] p-1 lg:flex">
          {navItems.map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase().replaceAll(' ', '-')}`}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white"
            >
              {item}
            </a>
          ))}
        </div>
        <a
          href={discoveryMailto}
          className="hidden items-center gap-2 rounded-lg border border-blue-300/30 bg-blue-400/10 px-4 py-2.5 text-sm font-semibold text-blue-100 shadow-[0_0_28px_rgba(59,130,246,0.16)] transition hover:border-blue-200/60 hover:bg-blue-400/20 sm:inline-flex"
        >
          Book a Call
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen pt-20">
      <div className="absolute inset-0">
        <img
          src="/neuronaize-hero.png"
          alt="Abstract AI data platform visualization with neural network arcs and analytics streams"
          className="h-full w-full object-cover opacity-72"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/84 to-ink/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/18 to-ink/44" />
        <div className="soft-grid absolute inset-0 opacity-45" />
        <div className="data-beam data-beam-one" />
        <div className="data-beam data-beam-two" />
      </div>

      <div className="section-shell relative flex min-h-[calc(100vh-5rem)] items-center py-20 sm:py-24">
        <motion.div initial="hidden" animate="visible" variants={staggerGroup} className="max-w-5xl">
          <motion.div
            variants={fadeUp}
            transition={{ duration: 0.62, ease: 'easeOut' }}
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-blue-300/20 bg-white/[0.07] px-4 py-2 text-sm text-blue-100 shadow-[0_0_34px_rgba(37,99,235,0.18)] backdrop-blur-xl"
          >
            <Zap className="h-4 w-4 text-blue-300" aria-hidden="true" />
            Data & AI solutions for measurable business outcomes
          </motion.div>
          <motion.h1
            variants={fadeUp}
            transition={{ duration: 0.68, ease: 'easeOut' }}
            className="gradient-text max-w-5xl text-5xl font-semibold leading-[1.03] sm:text-6xl lg:text-7xl"
          >
            AI Solutions Built Around Your Data
          </motion.h1>
          <motion.p variants={fadeUp} transition={{ duration: 0.68, ease: 'easeOut' }} className="mt-7 max-w-2xl text-lg leading-8 text-slate-200 sm:text-xl">
            NeuronAize helps banks, insurers, innovation teams, and data-intensive companies turn data into better decisions, stronger operations, and new sources of growth.
          </motion.p>
          <motion.div variants={fadeUp} transition={{ duration: 0.68, ease: 'easeOut' }} className="mt-10 flex flex-col gap-4 sm:flex-row">
            <a
              href={discoveryMailto}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 via-cyan-400 to-violet-500 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5 hover:shadow-[0_0_52px_rgba(99,102,241,0.36)]"
            >
              Book a Discovery Call
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" aria-hidden="true" />
            </a>
            <a
              href="#solutions"
              className="inline-flex items-center justify-center gap-2 rounded-lg border border-white/15 bg-white/[0.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:-translate-y-0.5 hover:border-white/30 hover:bg-white/10"
            >
              Explore Solutions
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </a>
          </motion.div>
          <motion.div variants={fadeUp} transition={{ duration: 0.68, ease: 'easeOut' }} className="mt-12 grid max-w-2xl grid-cols-3 gap-3">
            {heroMetrics.map((metric) => (
              <div key={metric.label} className="rounded-xl border border-white/10 bg-white/[0.045] p-4 backdrop-blur-xl">
                <p className="text-2xl font-semibold text-white sm:text-3xl">{metric.value}</p>
                <p className="mt-1 text-xs leading-5 text-slate-400 sm:text-sm">{metric.label}</p>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function TrustIndicators() {
  return (
    <section className="border-y border-white/10 bg-white/[0.025] py-8">
      <motion.div className="section-shell grid gap-4 sm:grid-cols-2 lg:grid-cols-4" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerGroup}>
        {trustSignals.map((signal) => (
          <motion.div key={signal} variants={fadeUp} className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.035] px-4 py-3 text-sm text-slate-300 backdrop-blur-xl">
            <CheckCircle2 className="h-5 w-5 shrink-0 text-blue-300" aria-hidden="true" />
            {signal}
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function WhatWeDo() {
  return (
    <section id="solutions" className="relative py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="What we do"
          title="Practical Data & AI solutions for high-value decisions"
          description="We help leadership teams choose, build, and scale AI initiatives that improve revenue, risk, operations, and customer experience."
        />
        <motion.div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.15 }} variants={staggerGroup}>
          {solutions.map(({ title, description, icon: Icon }) => (
            <motion.article key={title} className="premium-card group rounded-2xl p-6" variants={fadeUp} transition={{ duration: 0.5, ease: 'easeOut' }}>
              <div className="mb-6 grid h-12 w-12 place-items-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-blue-200 transition group-hover:border-blue-200/40 group-hover:bg-blue-400/15">
                <Icon className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-semibold text-white">{title}</h3>
              <p className="mt-3 leading-7 text-slate-300">{description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Industries() {
  return (
    <section id="industries" className="section-band py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Industries"
          title="Designed for organizations where decisions carry weight"
          description="Our work is suited to regulated, competitive, and data-rich sectors where clarity, governance, and measurable value matter."
        />
        <motion.div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.18 }} variants={staggerGroup}>
          {industries.map(({ name, icon: Icon }) => (
            <motion.div key={name} variants={fadeUp} className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-ink/60 p-5 backdrop-blur-xl transition hover:border-violet-300/30 hover:bg-white/[0.055]">
              <div className="grid h-11 w-11 place-items-center rounded-xl border border-violet-300/20 bg-violet-400/10 text-violet-200 transition group-hover:bg-violet-400/15">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </div>
              <h3 className="font-semibold text-white">{name}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function UseCases() {
  return (
    <section id="use-cases" className="py-24 sm:py-32">
      <div className="section-shell grid gap-12 lg:grid-cols-[0.82fr_1fr] lg:items-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={fadeUp} transition={{ duration: 0.58 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">Use cases</p>
          <h2 className="gradient-text text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Use cases with a clear business case</h2>
          <p className="mt-5 text-lg leading-8 text-slate-300">
            We focus on initiatives that can be explained, measured, and adopted by the teams responsible for outcomes.
          </p>
        </motion.div>
        <motion.div className="grid gap-4 sm:grid-cols-2" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerGroup}>
          {useCases.map((item) => (
            <motion.div key={item} variants={fadeUp} className="premium-card rounded-2xl p-5">
              <BarChart3 className="mb-6 h-6 w-6 text-blue-300" aria-hidden="true" />
              <h3 className="font-semibold text-white">{item}</h3>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section id="process" className="section-band py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading
          eyebrow="Process"
          title="A disciplined path from opportunity to production"
          description="We reduce uncertainty early, build with business context, and support adoption beyond the first pilot."
        />
        <motion.div className="grid gap-5 lg:grid-cols-3" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerGroup}>
          {process.map((item) => (
            <motion.article key={item.title} variants={fadeUp} className="premium-card rounded-2xl p-7">
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-blue-300/20 bg-blue-400/10 text-sm font-semibold text-blue-200">{item.step}</span>
              <h3 className="mt-6 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{item.description}</p>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyNeuronAize() {
  return (
    <section className="py-24 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1fr] lg:items-center">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={fadeUp} transition={{ duration: 0.58 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-violet-300">Why NeuronAize</p>
          <h2 className="gradient-text text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">A senior partner for Data & AI execution</h2>
        </motion.div>
        <motion.div className="grid gap-4" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerGroup}>
          {differentiators.map((item) => (
            <motion.div key={item} variants={fadeUp} className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-violet-200" aria-hidden="true" />
              <p className="leading-7 text-slate-200">{item}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function Founders() {
  return (
    <section id="founders" className="section-band py-24 sm:py-32">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.82fr_1fr] lg:items-start">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.35 }} variants={fadeUp} transition={{ duration: 0.58 }}>
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-blue-300">The Founders</p>
          <h2 className="gradient-text text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Built at the intersection of finance and AI</h2>
        </motion.div>

        <motion.div className="grid gap-6" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} variants={staggerGroup}>
          <motion.div variants={fadeUp} className="premium-card rounded-2xl p-6 sm:p-8">
            <p className="text-lg leading-8 text-slate-200">
              NeuronAize was founded by two professionals with deep roots in financial services. Their experience in the sector gives them a clear view of the challenges facing banks, insurers, and institutions that depend on data to serve customers and manage risk.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              After building significant expertise in artificial intelligence, the founders created NeuronAize to connect these two worlds: finance and applied AI. The company’s first vision centered on an AI-driven recommender system for financial institutions, designed to improve both business decisions and end-customer experiences.
            </p>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Today, NeuronAize represents a broader journey toward smarter, more personalized, and more effective financial services powered by Data & AI.
            </p>
          </motion.div>

          <motion.div variants={fadeUp} className="grid gap-4 sm:grid-cols-2">
            {founders.map((founder) => (
              <a
                key={founder.name}
                href={founder.linkedin}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.045] p-5 backdrop-blur-xl transition hover:border-blue-300/30 hover:bg-white/[0.07]"
              >
                <div>
                  <p className="font-semibold text-white">{founder.name}</p>
                  <p className="mt-1 text-sm text-slate-400">LinkedIn profile</p>
                </div>
                <span className="grid h-11 w-11 place-items-center rounded-xl border border-blue-300/20 bg-blue-400/10 text-blue-200 transition group-hover:bg-blue-400/15">
                  <Linkedin className="h-5 w-5" aria-hidden="true" />
                </span>
              </a>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

function FAQ() {
  return (
    <section id="faq" className="section-band py-24 sm:py-32">
      <div className="section-shell">
        <SectionHeading eyebrow="FAQ" title="Questions before the first conversation" />
        <div className="mx-auto grid max-w-4xl gap-4">
          {faqs.map((faq) => (
            <details key={faq.question} className="group rounded-2xl border border-white/10 bg-ink/70 p-5 backdrop-blur-xl transition open:border-blue-300/25">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-left font-semibold text-white">
                {faq.question}
                <ChevronDown className="h-5 w-5 shrink-0 text-blue-300 transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="mt-4 leading-7 text-slate-300">{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA() {
  return (
    <section id="contact" className="py-24 sm:py-32">
      <div className="section-shell">
        <motion.div
          className="premium-card relative overflow-hidden rounded-2xl p-8 sm:p-12 lg:p-16"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.58 }}
        >
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-300/70 to-transparent" />
          <div className="relative max-w-3xl">
            <Building2 className="mb-6 h-10 w-10 text-blue-200" aria-hidden="true" />
            <h2 className="gradient-text text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">Ready to define your next Data & AI opportunity?</h2>
            <p className="mt-5 text-lg leading-8 text-slate-200">
              Start with a focused discussion on your priorities, available data, and the use cases most likely to create measurable value.
            </p>
            <a
              href={discoveryMailto}
              className="mt-8 inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-3.5 text-sm font-semibold text-ink transition hover:-translate-y-0.5 hover:bg-blue-50"
            >
              Book a Discovery Call
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="section-shell flex flex-col gap-5 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-lg border border-white/10 bg-white px-3 py-2">
            <img src="/neuronaize-logo.png" alt="NeuronAize" className="h-7 w-auto max-w-[170px] object-contain" />
          </span>
        </div>
        <p>Data & AI solutions for measurable business decisions.</p>
        <p>&copy; 2026 NeuronAize. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default App;
