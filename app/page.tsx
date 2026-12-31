import Animations from "./animations";
import WalkingAvatar from "./walking-avatar";

const projects = [
  {
    tag: "AI Agents · TypeScript",
    title: "Mastra App",
    body: "A reference implementation of an AI agent built with the Mastra framework — agent setup, state tracking, and a GitHub-analysis tool — created to anchor my technical writing on agent architecture. Containerised with Docker and configured through environment variables.",
    stack: ["TypeScript", "Mastra", "Docker", "REST APIs"],
    href: "https://mastra-app-sigma.vercel.app", live: true,
  },
  {
    tag: "AI Product · TypeScript",
    title: "Study Buddy",
    body: "An AI-powered learning companion that helps users study smarter: personalised quizzes, topic explanations, flashcards, and progress tracking in a component-driven React interface.",
    stack: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
    href: "https://study-buddy-tan-delta.vercel.app", live: true,
  },
  {
    tag: "Web App · TypeScript",
    title: "Dentist App",
    body: "A modern web application for a dental practice, built with a reusable component system and strict code-quality tooling (Biome). My most recent shipped interface work.",
    stack: ["TypeScript", "React", "Next.js", "Biome"],
    href: "https://dentistapp-roan.vercel.app", live: true,
  },
  {
    tag: "Full-Stack · CRUD",
    title: "Productiviti",
    body: "A full-stack product-sharing platform with complete CRUD functionality across a separate frontend and backend, wired together through a REST API.",
    stack: ["JavaScript", "React", "Node.js", "REST APIs"],
    href: "https://productiviti-nine.vercel.app", live: true,
  },
  {
    tag: "Next.js · Auth",
    title: "UC Pitchify",
    body: "A pitch-creation and sharing app built on the Next.js App Router with authentication and a reusable component UI.",
    stack: ["TypeScript", "Next.js", "Auth", "Tailwind CSS"],
    href: "https://uc-pitchify.vercel.app", live: true,
  },
];

const expertise = [
  {
    title: "LLM Evaluation",
    body: "Rubric-driven auditing of frontier model outputs — the work I did under contract for Handshake AI and Outlier throughout 2026.",
    items: [
      "Code-generation evaluation (React / JavaScript / TypeScript)",
      "Side-by-side (SXS) model comparison with evidence-based justifications",
      "Adversarial safety testing and refusal-quality assessment",
      "Rubric design, calibration, and inter-rater reliability (Krippendorff's Alpha)",
    ],
  },
  {
    title: "Frontend Engineering",
    body: "Responsive, customer-facing interfaces — including fintech checkout flows and transaction dashboards at SpoutPay.",
    items: [
      "TypeScript, React, Next.js, Tailwind CSS",
      "REST API integration and debugging with backend and QA teams",
      "Reusable component systems and UI edge-case testing",
      "Git-based workflows and production deployment",
    ],
  },
  {
    title: "Technical Writing",
    body: "Developer documentation that turns complex systems into reproducible, step-by-step engineering workflows.",
    items: [
      "AI agent architecture guides (Mastra framework)",
      "Server-component implementation guides (TanStack Start)",
      "Verified, publication-ready tutorials with working code",
      "SOPs, configuration documentation, and incident logs",
    ],
  },
];

const experience = [
  {
    when: "Jun — Sep 2026",
    role: "Code Generation & Multimodal LLM Evaluator",
    org: "Handshake AI · Remote contract",
    body: "Audited frontier LLM outputs across code, text, image, and video against strict technical rubrics. Ran side-by-side model comparisons with evidence-based justifications covering code validity, structural logic, and factual accuracy, resolving edge cases through statistical consensus protocols.",
  },
  {
    when: "Jan — May 2026",
    role: "AI Safety & Evaluation Specialist",
    org: "Outlier · Remote contract",
    body: "Engineered adversarial prompts to stress-test LLM refusal quality and failure modes across comparative evaluation frameworks, sustaining high-volume technical evaluation while consistently exceeding QA quality thresholds.",
  },
  {
    when: "2026",
    role: "Technical Writer — AI Agents & Web Frameworks",
    org: "Independent contractor · Remote",
    body: "Authored developer tutorials and architecture guides for the Mastra AI agent framework and TanStack Start, verifying code accuracy and deployment clarity across production-style examples.",
  },
  {
    when: "Oct 2025 — Present",
    role: "ICT Support Engineer, Security & Network Infrastructure",
    org: "Bourdillon Hotel · Abuja",
    body: "Tier-two systems and network support for enterprise security and ICT infrastructure — systematic triage of logic and connectivity faults, root-cause isolation on network hardware, and structured incident documentation.",
  },
  {
    when: "Mar — Jul 2025",
    role: "Frontend Developer",
    org: "SpoutPay · Remote",
    body: "Built and maintained customer-facing fintech interfaces in JavaScript — checkout flows, transaction dashboards, and account screens with reusable components, real-time payment status views, and REST API debugging alongside backend and QA teams.",
  },
  {
    when: "Nov 2023 — Oct 2024",
    role: "IT Support Officer (NYSC)",
    org: "Securities and Exchange Commission · Abuja",
    body: "Frontline IT and systems administration for 100+ enterprise staff: user access, workstation configuration, onboarding, and daily hardware, software, and network ticket resolution.",
  },
];

export default function Home() {
  return (
    <>
      <Animations />
      <header className="nav">
        <div className="wrap nav-inner">
          <a className="brand" href="#top">
            Unoamaka<span>.</span>
          </a>
          <nav className="nav-links" aria-label="Primary">
            <a href="#work">Work</a>
            <a href="#expertise">Expertise</a>
            <a href="#experience">Experience</a>
            <a href="#about">About</a>
            <a className="nav-cta" href="#contact">
              Get in touch
            </a>
          </nav>
        </div>
      </header>

      <main id="top" className="wrap">
        <div className="hero">
          <div className="orb orb-a" aria-hidden="true" />
          <div className="orb orb-b" aria-hidden="true" />
          <div className="hero-inner">
          <div className="hero-grid">
          <div className="hero-copy">
          <p className="badge">
            <span className="dot" aria-hidden="true" />
            Available for remote expert work · Abuja, Nigeria (WAT)
          </p>
          <h1>
            <span className="line-mask"><span className="line-inner">I evaluate AI models</span></span>
            <span className="line-mask"><span className="line-inner">and build the <span className="grad">interfaces</span></span></span>
            <span className="line-mask"><span className="line-inner">people use.</span></span>
          </h1>
          <p className="role">
            Unoamaka Charles Asielue — Frontend Engineer &amp; LLM Code Evaluator
          </p>
          <p className="pitch">
            In 2026 I spent nine months under contract auditing frontier LLM outputs for{" "}
            <strong>Handshake AI</strong> and stress-testing model safety for{" "}
            <strong>Outlier</strong> — while writing developer documentation for AI agent
            frameworks and building React/TypeScript products. I bring an engineer&apos;s eye to
            evaluation, and an evaluator&apos;s rigour to engineering.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="#work">
              See selected work
            </a>
            <a className="btn btn-ghost" href="https://github.com/UnoAlphaa">
              GitHub ↗
            </a>
            <a className="btn btn-ghost" href="https://www.linkedin.com/in/unoamaka-charles-dev">
              LinkedIn ↗
            </a>
          </div>
          </div>
          <WalkingAvatar />
          </div>

          <div className="proof-strip" aria-label="Highlights">
            <div>
              <strong>Handshake AI</strong>
              Code &amp; multimodal LLM evaluation, 2026
            </div>
            <div>
              <strong>Outlier</strong>
              AI safety &amp; adversarial evaluation, 2026
            </div>
            <div>
              <strong>B.Tech Computer Science</strong>
              Federal University of Technology, Minna
            </div>
            <div>
              <strong>Mercor Academy</strong>
              Mastering Model Mechanics · Introduction to AI Agents
            </div>
          </div>
          </div>
        </div>

        <section id="work" aria-labelledby="work-heading">
          <div className="giant-word" aria-hidden="true"><span>EVALUATE · BUILD · EVALUATE · BUILD</span></div>
          <p className="kicker">Selected work</p>
          <h2 id="work-heading">Projects that prove the pitch</h2>
          <p className="lede">
            Five builds, each tied to a claim on this page: AI agents, AI products, modern
            TypeScript interfaces, full-stack CRUD, and authenticated Next.js apps. Source code
            for all of them is public.
          </p>
          <div className="grid">
            {projects.map((p) => (
              <article className="card" key={p.title}>
                <span className="tag">{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.body}</p>
                <div className="stack">
                  {p.stack.map((s) => (
                    <span className="chip" key={s}>
                      {s}
                    </span>
                  ))}
                </div>
                <a className="more" href={p.href}>
                  {p.live ? "View live site →" : "View on GitHub →"}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section id="expertise" aria-labelledby="expertise-heading">
          <p className="kicker">Expertise</p>
          <h2 id="expertise-heading">Three lanes, one standard of proof</h2>
          <p className="lede">
            Evaluation, engineering, and documentation reinforce each other: I know how models
            fail because I build with them, and I write clearly about both.
          </p>
          <div className="exp-grid">
            {expertise.map((e) => (
              <article className="exp" key={e.title}>
                <h3>{e.title}</h3>
                <p>{e.body}</p>
                <ul>
                  {e.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" aria-labelledby="experience-heading">
          <p className="kicker">Experience</p>
          <h2 id="experience-heading">Where I&apos;ve done the work</h2>
          <p className="lede">
            From frontline IT support for 100+ staff to evaluating frontier AI systems — a
            through-line of diagnosing complex systems and explaining them clearly.
          </p>
          <div className="timeline">
            <div className="timeline-line" aria-hidden="true" />
            {experience.map((j) => (
              <article className="job" key={j.role}>
                <span className="when">{j.when}</span>
                <h3>{j.role}</h3>
                <p className="org">{j.org}</p>
                <p>{j.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="about" aria-labelledby="about-heading">
          <p className="kicker">About</p>
          <h2 id="about-heading">Engineer, evaluator, explainer</h2>
          <p>
            I&apos;m a <strong>frontend software engineer and technical documentation
            specialist</strong> based in Abuja, with a B.Tech in Computer Science from the Federal
            University of Technology, Minna. My recent work sits at the intersection of building
            software and judging it: evaluating code generation and model safety for AI labs,
            shipping fintech interfaces, and documenting AI agent frameworks so other developers
            can build with them.
          </p>
          <p>
            That combination is deliberate. Evaluation taught me to read code the way a rubric
            does — validity first, then logic, then clarity. Engineering taught me what those
            judgements cost in production. Writing forces both into the open, where they can be
            checked. I work remotely across time zones with strong WAT / GMT / EST overlap, in
            English, Nigerian Pidgin, Yoruba, and conversational Hausa.
          </p>
        </section>

        <div className="contact" id="contact">
          <h2>Let&apos;s build — or evaluate — something</h2>
          <p>
            I&apos;m open to remote expert projects in LLM evaluation, frontend engineering, and
            developer documentation. The fastest way to reach me is email.
          </p>
          <div className="btn-row">
            <a className="btn btn-primary" href="mailto:asieluecharlie@gmail.com">
              asieluecharlie@gmail.com
            </a>
            <a className="btn btn-ghost" href="https://github.com/UnoAlphaa">
              GitHub ↗
            </a>
            <a className="btn btn-ghost" href="https://www.linkedin.com/in/unoamaka-charles-dev">
              LinkedIn ↗
            </a>
          </div>
        </div>
      </main>

      <footer>
        <div className="wrap footer-inner">
          <span>© {new Date().getFullYear()} Unoamaka Charles Asielue · Abuja, Nigeria</span>
          <span>
            Built with Next.js, React, TypeScript &amp; Tailwind CSS ·{" "}
            <a href="https://github.com/UnoAlphaa/portfolio-page">Source</a>
          </span>
        </div>
      </footer>
    </>
  );
}
