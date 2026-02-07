import { motion } from 'framer-motion';

const navLinks = [
  { id: 'home', label: 'Home' },
  { id: 'solve', label: 'What I Solve' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' }
];

const projectData = [
  {
    title: 'Revenue Pulse Reporting Hub',
    problem: 'Weekly performance insights were trapped in spreadsheets and manual exports.',
    solution: 'Built an automated Power BI + Python pipeline that refreshes datasets, reconciles KPIs, and alerts teams within minutes.',
    impact: 'Cut reporting time by 85% and aligned revenue decisions across sales and finance.',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  },
  {
    title: 'Media Spend Optimization Engine',
    problem: 'Campaign performance was reactive and fragmented across channels.',
    solution: 'Designed a Python-driven optimization model with scenario simulations and a React interface for planners.',
    impact: 'Improved ROI by 18% and created a repeatable decision-support workflow.',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  },
  {
    title: 'Executive Forecasting Command Center',
    problem: 'Leadership lacked a single, trusted view of forward-looking performance.',
    solution: 'Modeled driver-based forecasts in Power BI with automated Power Query pipelines and alerting logic.',
    impact: 'Enabled faster pivots with proactive insight delivery for stakeholders.',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4'
  }
];

const solveCards = [
  {
    title: 'Manual Reporting Bottlenecks',
    description: 'I replace repetitive spreadsheet workflows with automated data pipelines, KPI models, and scheduled delivery.'
  },
  {
    title: 'Fragmented Decision Signals',
    description: 'I unify data sources into a single decision-support layer so teams act on one trusted narrative.'
  },
  {
    title: 'Optimization Without Clarity',
    description: 'I build optimization tools that expose tradeoffs, scenarios, and measurable impact in real time.'
  }
];

const skillGroups = [
  {
    title: 'Automation & Data Operations',
    items: ['Power Query automation', 'Python scheduling + orchestration', 'Excel-based workflow replacement', 'Data quality validation']
  },
  {
    title: 'Decision Intelligence',
    items: ['Advanced DAX modeling', 'Driver-based forecasting', 'Scenario planning', 'KPI governance']
  },
  {
    title: 'Productized Analytics',
    items: ['React analytical interfaces', 'Embedded reporting UX', 'Interactive storytelling', 'Stakeholder enablement']
  }
];

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15
    }
  }
};

const SectionHeading = ({ eyebrow, title, subtitle }) => (
  <div className="mb-10 max-w-2xl">
    <p className="text-sm uppercase tracking-[0.3em] text-accent/70">{eyebrow}</p>
    <h2 className="mt-3 text-3xl font-semibold text-white md:text-4xl">{title}</h2>
    <p className="mt-4 text-base text-slate-200/80 md:text-lg">{subtitle}</p>
  </div>
);

export default function App() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-navy/90 backdrop-blur">
        <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div className="text-lg font-semibold text-white">Apex Automation</div>
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="text-sm font-medium text-slate-200/80 transition hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <a
              href="https://linkedin.com/in/placeholder"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-200 transition hover:border-accent hover:text-accent"
              aria-label="LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14zm-9.5 7H7v8h2.5v-8zm-1.25-4a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3zM18 13.5c0-2.21-1.29-3.5-3.14-3.5-1.45 0-2.1.8-2.46 1.36V10H10v8h2.5v-4.18c0-1.1.2-2.18 1.56-2.18 1.34 0 1.38 1.25 1.38 2.25V18H18v-4.5z" />
              </svg>
            </a>
            <a
              href="mailto:hello@apexautomation.io"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-200 transition hover:border-accent hover:text-accent"
              aria-label="Email"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="currentColor"
                className="h-4 w-4"
              >
                <path d="M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm8 7 8-5H4l8 5zm-8 7h16V9l-8 5-8-5v10z" />
              </svg>
            </a>
          </div>
        </nav>
      </header>

      <main>
        <section id="home" className="relative overflow-hidden px-6 pb-24 pt-20 md:pb-32 md:pt-28">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-12">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="grid gap-10 md:grid-cols-[1.2fr_0.8fr]"
            >
              <motion.div variants={fadeInUp} className="space-y-6">
                <p className="inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                  Automation & Analytics Architect
                </p>
                <h1 className="text-4xl font-semibold leading-tight text-white md:text-5xl">
                  Solving complex business problems with data-driven automation and intelligent systems.
                </h1>
                <p className="text-lg text-slate-200/80">
                  I partner with analytics and media leaders to replace manual, error-prone workflows with scalable systems
                  that surface the right decisions faster. From advanced Power BI modeling to Python optimization engines and
                  React-based analytical interfaces, I build operational clarity that executives can trust.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href="#projects"
                    className="rounded-full bg-accent px-6 py-3 text-sm font-semibold text-navy transition hover:shadow-glow"
                  >
                    Explore Projects
                  </a>
                  <a
                    href="#contact"
                    className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white transition hover:border-accent hover:text-accent"
                  >
                    Schedule a Consultation
                  </a>
                </div>
              </motion.div>
              <motion.div variants={fadeInUp} className="space-y-6">
                <div className="rounded-3xl border border-white/10 bg-slatepanel/80 p-6 shadow-xl">
                  <p className="text-sm font-semibold text-accent/80">Executive Lens</p>
                  <h3 className="mt-4 text-2xl font-semibold text-white">Automation that compounds value.</h3>
                  <p className="mt-3 text-sm text-slate-200/80">
                    My focus is not just dashboards or websites. It is building the operational engines behind them—systems that
                    unify data, automate reporting, and deliver decision-grade insights at scale.
                  </p>
                  <ul className="mt-6 space-y-3 text-sm text-slate-200/80">
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                      Analytics + media domain expertise
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                      Automated reporting and forecasting pipelines
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                      Decision-support tooling designed for executive clarity
                    </li>
                  </ul>
                </div>
                <div className="rounded-3xl border border-white/10 bg-slatepanel/60 p-6">
                  <p className="text-sm text-slate-200/80">Trusted stack</p>
                  <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
                    <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                      <p className="font-semibold text-white">Power BI + DAX</p>
                      <p className="text-slate-200/70">Executive-grade modeling</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                      <p className="font-semibold text-white">Python Automation</p>
                      <p className="text-slate-200/70">Optimization & ML</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                      <p className="font-semibold text-white">Power Query</p>
                      <p className="text-slate-200/70">Data transformation</p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                      <p className="font-semibold text-white">React Interfaces</p>
                      <p className="text-slate-200/70">Interactive analytics</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        <section id="solve" className="bg-slatepanel/40 px-6 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="What I Solve"
              title="The operational problems that keep teams stuck."
              subtitle="I focus on eliminating repetitive manual work, aligning decisions, and building automation that scales."
            />
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-100px' }}
              className="grid gap-6 md:grid-cols-3"
            >
              {solveCards.map((item) => (
                <motion.div
                  key={item.title}
                  variants={fadeInUp}
                  whileHover={{ y: -6 }}
                  transition={{ type: 'spring', stiffness: 120 }}
                  className="rounded-3xl border border-white/10 bg-slatepanel p-6 shadow-lg"
                >
                  <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                  <p className="mt-3 text-sm text-slate-200/80">{item.description}</p>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="projects" className="px-6 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="Projects"
              title="Systems that turn analytics into action."
              subtitle="Each engagement pairs business context with automation, modeling, and a clear executive view."
            />
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-120px' }}
              className="grid gap-8 lg:grid-cols-3"
            >
              {projectData.map((project) => (
                <motion.div
                  key={project.title}
                  variants={fadeInUp}
                  whileHover={{ y: -8 }}
                  transition={{ type: 'spring', stiffness: 120 }}
                  className="flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-slatepanel shadow-xl"
                >
                  <div className="relative h-44 overflow-hidden">
                    <video
                      className="h-full w-full object-cover"
                      src={project.video}
                      autoPlay
                      muted
                      loop
                      playsInline
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent" />
                  </div>
                  <div className="flex flex-1 flex-col gap-4 p-6">
                    <h3 className="text-lg font-semibold text-white">{project.title}</h3>
                    <div className="space-y-3 text-sm text-slate-200/80">
                      <p>
                        <span className="font-semibold text-white">Problem:</span> {project.problem}
                      </p>
                      <p>
                        <span className="font-semibold text-white">Solution:</span> {project.solution}
                      </p>
                      <p>
                        <span className="font-semibold text-white">Impact:</span> {project.impact}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="skills" className="bg-slatepanel/50 px-6 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="Capabilities"
              title="Skills structured around outcomes."
              subtitle="These are the core capabilities that help teams move from manual work to automated intelligence."
            />
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-120px' }}
              className="grid gap-6 md:grid-cols-3"
            >
              {skillGroups.map((group) => (
                <motion.div
                  key={group.title}
                  variants={fadeInUp}
                  className="rounded-3xl border border-white/10 bg-slatepanel p-6"
                >
                  <h3 className="text-lg font-semibold text-white">{group.title}</h3>
                  <ul className="mt-4 space-y-2 text-sm text-slate-200/80">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-accent"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        <section id="about" className="px-6 py-20">
          <div className="mx-auto grid w-full max-w-6xl gap-10 md:grid-cols-[1.1fr_0.9fr]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-120px' }}
              variants={staggerContainer}
              className="space-y-6"
            >
              <motion.div variants={fadeInUp}>
                <SectionHeading
                  eyebrow="About"
                  title="A calm, analytical approach to complex business systems."
                  subtitle="I work as a partner to leadership teams—translating business goals into automated systems that are reliable, explainable, and trusted."
                />
              </motion.div>
              <motion.p variants={fadeInUp} className="text-sm text-slate-200/80">
                My process starts by mapping how decisions are made today, identifying friction points, and aligning on the metrics
                that matter. From there, I design data models, automation workflows, and decision-support tooling that quietly run
                in the background, giving teams the confidence to move faster with fewer errors.
              </motion.p>
              <motion.p variants={fadeInUp} className="text-sm text-slate-200/80">
                Clients trust me because I combine analytics depth with operational pragmatism. I care about adoption, governance,
                and long-term scale—not just the deliverable. The result is a system that feels intentional, stable, and ready for
                executive scrutiny.
              </motion.p>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-120px' }}
              variants={fadeInUp}
              className="rounded-3xl border border-white/10 bg-slatepanel p-8 shadow-lg"
            >
              <h3 className="text-xl font-semibold text-white">Why teams bring me in</h3>
              <div className="mt-6 space-y-4 text-sm text-slate-200/80">
                <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                  <p className="font-semibold text-white">Operational empathy</p>
                  <p className="mt-2 text-slate-200/70">I understand the daily realities of analysts, planners, and executives.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                  <p className="font-semibold text-white">Automation-first mindset</p>
                  <p className="mt-2 text-slate-200/70">I prioritize systems that scale, repeat, and reduce manual touchpoints.</p>
                </div>
                <div className="rounded-2xl border border-white/10 bg-navy/60 p-4">
                  <p className="font-semibold text-white">Decision clarity</p>
                  <p className="mt-2 text-slate-200/70">Every deliverable is designed to move leadership decisions forward.</p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="contact" className="bg-slatepanel/60 px-6 py-20">
          <div className="mx-auto w-full max-w-6xl">
            <SectionHeading
              eyebrow="Contact"
              title="Let’s design your next automation initiative."
              subtitle="Share your current challenges and I’ll outline a pragmatic path to a scalable, data-driven system."
            />
            <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-3xl border border-white/10 bg-slatepanel p-8">
                <h3 className="text-xl font-semibold text-white">Start the conversation</h3>
                <p className="mt-3 text-sm text-slate-200/80">
                  Email or connect on LinkedIn to discuss your automation roadmap. Placeholder details are below and can be replaced
                  with your real contact information.
                </p>
                <div className="mt-6 space-y-4 text-sm text-slate-200/80">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-accent/70">Email</p>
                    <p className="mt-2 text-white">hello@apexautomation.io</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-accent/70">LinkedIn</p>
                    <p className="mt-2 text-white">linkedin.com/in/placeholder</p>
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-accent/70">Location</p>
                    <p className="mt-2 text-white">New York · Remote-first</p>
                  </div>
                </div>
              </div>
              <div className="rounded-3xl border border-white/10 bg-navy/80 p-8">
                <h3 className="text-xl font-semibold text-white">What to expect</h3>
                <ul className="mt-6 space-y-4 text-sm text-slate-200/80">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                    Discovery session to understand your decision workflows and pain points.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                    Opportunity map outlining automation, analytics, and optimization quick wins.
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-accent"></span>
                    Roadmap and delivery plan aligned to executive metrics.
                  </li>
                </ul>
                <a
                  href="mailto:hello@apexautomation.io"
                  className="mt-8 inline-flex items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-navy transition hover:shadow-glow"
                >
                  Book a strategy call
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 text-sm text-slate-200/70 md:flex-row md:items-center md:justify-between">
          <p>© 2024 Apex Automation. All rights reserved.</p>
          <p>Built for analytics leaders who demand clarity.</p>
        </div>
      </footer>
    </div>
  );
}
