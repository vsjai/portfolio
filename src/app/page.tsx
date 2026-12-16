import type { Metadata } from "next";
import Image from "next/image";
import profileImg from "../../public/profile.jpg";

export const metadata: Metadata = {
  title: "Vaibhav Jaigade — Flutter Developer (Android & iOS)",
  description:
    "Flutter Developer with 4.5 years of experience building production mobile apps for fintech, real-time trading platforms, and AI-powered products.",
};

interface SkillGroup {
  category: string;
  accent: string;
  glow: string;
  items: string[];
}

interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  current?: boolean;
  highlights: string[];
}

interface ProjectItem {
  title: string;
  context: string;
  description: string;
  metric?: string;
  accent: string;
  stack: string[];
}

const STATS = [
  {
    label: "Experience",
    value: "4.5+ Yrs",
    gradient: "from-emerald-400 to-cyan-400",
  },
  {
    label: "Production Apps",
    value: "10+ Shipped",
    gradient: "from-cyan-400 to-sky-400",
  },
  {
    label: "Trading Scale",
    value: "100K+ Users",
    gradient: "from-violet-400 to-emerald-400",
  },
];

const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Mobile",
    accent: "from-emerald-500/20 via-emerald-500/5 to-transparent",
    glow: "hover:border-emerald-500/40",
    items: [
      "Flutter",
      "Dart",
      "MVVM",
      "Clean Architecture",
      "GetIt",
      "CustomPainter",
      "Responsive UI",
      "Localization",
    ],
  },
  {
    category: "State Management",
    accent: "from-cyan-500/20 via-cyan-500/5 to-transparent",
    glow: "hover:border-cyan-500/40",
    items: ["BLoC", "Riverpod", "GetX", "Provider"],
  },
  {
    category: "Networking & Data",
    accent: "from-sky-500/20 via-sky-500/5 to-transparent",
    glow: "hover:border-sky-500/40",
    items: [
      "REST APIs",
      "WebSockets",
      "Raw Socket Streams",
      "Dio",
      "Retrofit",
      "Hive",
      "SQLite / Drift",
      "Secure Storage",
      "Freezed",
    ],
  },
  {
    category: "Firebase",
    accent: "from-amber-500/20 via-amber-500/5 to-transparent",
    glow: "hover:border-amber-500/40",
    items: [
      "Authentication",
      "Firestore",
      "Realtime Database",
      "FCM",
      "Analytics",
      "Crashlytics",
      "Remote Config",
      "App Distribution",
    ],
  },
  {
    category: "Release & DevOps",
    accent: "from-violet-500/20 via-violet-500/5 to-transparent",
    glow: "hover:border-violet-500/40",
    items: [
      "Play Store",
      "App Store",
      "TestFlight",
      "Code Signing",
      "Build Flavors",
      "Git",
      "GitHub",
    ],
  },
  {
    category: "Testing",
    accent: "from-teal-500/20 via-teal-500/5 to-transparent",
    glow: "hover:border-teal-500/40",
    items: [
      "Unit Testing",
      "Widget Testing",
      "Integration Testing",
      "Mockito",
      "Mocktail",
    ],
  },
  {
    category: "Backend & AI",
    accent: "from-indigo-500/20 via-indigo-500/5 to-transparent",
    glow: "hover:border-indigo-500/40",
    items: ["FastAPI", "Node.js", "Gemini API"],
  },
  {
    category: "Web & Monetization",
    accent: "from-rose-500/20 via-rose-500/5 to-transparent",
    glow: "hover:border-rose-500/40",
    items: [
      "React.js",
      "Next.js",
      "WordPress / WooCommerce",
      "AdMob",
      "RevenueCat",
      "In-App Purchases",
    ],
  },
];

const EXPERIENCES: ExperienceItem[] = [
  {
    role: "Software Engineer (Flutter Developer)",
    company: "Ticker Data Limited",
    period: "Aug 2024 – Present",
    current: true,
    highlights: [
      "Build and maintain large-scale Flutter trading applications using MVVM with BLoC; migrated a legacy codebase to improve scalability and maintainability.",
      "Rebuilt the Option Chain screen using Flutter slivers and targeted rebuilds, eliminating lag under live data to render multiple ticks per second with zero janky frames.",
      "Architected high-volume real-time data handling over raw socket streams, powering Market Eye, Universal Search, Online Bulk Deals, Watchlist, and Quick Basket for 100k+ users.",
      "Manage multiple app flavors in a single codebase with environment-specific builds and separate client deployments.",
      "Own end-to-end releases on Google Play and the Apple App Store: build configuration, code signing, TestFlight, staged rollouts, and production releases.",
    ],
  },
  {
    role: "Junior Flutter Developer",
    company: "Saisanket Pvt Ltd",
    period: "Apr 2023 – Jul 2024",
    highlights: [
      "Delivered Flutter apps in a team using GetX and Riverpod with MVVM architecture.",
      "Connected live market data sockets from Zerodha and Kotak to handle real-time trading events.",
      "Built apps with Bluetooth serial device support and created backend APIs in Node.js.",
    ],
  },
  {
    role: "Flutter Developer",
    company: "Sea Water Sports",
    period: "Jun 2022 – Apr 2023",
    highlights: [
      "Built, deployed, and maintained Flutter apps on Google Play using Provider and Riverpod.",
      "Collaborated with UI/UX designers and backend developers to connect RESTful APIs with MVVM architecture.",
      "Integrated payment gateways for seamless transactions and conducted code reviews and testing sessions.",
    ],
  },
];

const PROJECTS: ProjectItem[] = [
  {
    title: "Trigr — Trading Application",
    context: "Ticker Data Limited",
    metric: "100K+ Users",
    accent: "from-emerald-500/20 via-cyan-500/10 to-transparent",
    description:
      "Migrated the legacy trading codebase to MVVM (BLoC), enhanced Market Eye, Universal Search, Online Bulk Deals, Watchlist, and Quick Basket, and streamed high-volume market data over raw sockets across multiple app flavors.",
    stack: ["Flutter", "BLoC", "MVVM", "Socket Streams"],
  },
  {
    title: "Scriptora — AI Script Writing App",
    context: "Personal Project · Google Play",
    metric: "100+ Downloads",
    accent: "from-violet-500/20 via-fuchsia-500/10 to-transparent",
    description:
      "End-to-end AI script writing app with a FastAPI backend, Gemini API generation, Firebase Auth & Cloud Firestore history, multi-language localization, Microsoft text-to-speech, and PDF/image export.",
    stack: ["Flutter", "FastAPI", "Gemini API", "Firebase"],
  },
  {
    title: "Apna Khachrod — Local Business, News & Jobs",
    context: "Freelance · Google Play",
    metric: "10K+ Downloads · 4.3★",
    accent: "from-cyan-500/20 via-sky-500/10 to-transparent",
    description:
      "Maintained a feature-first Riverpod codebase for a live community app (216 reviews), eliminating redundant API calls, shipping enhancements, and managing Play Store releases.",
    stack: ["Flutter", "Riverpod", "Firebase"],
  },
  {
    title: "USPL — Algo Trading App",
    context: "Fintech",
    accent: "from-teal-500/20 via-emerald-500/10 to-transparent",
    description:
      "Integrated Zerodha Kite Connect APIs end to end for authentication, order placement, modification, and cancellation, paired with live portfolio, holdings, and positions over WebSocket market ticks.",
    stack: ["Flutter", "Zerodha Kite Connect", "WebSockets", "REST APIs"],
  },
  {
    title: "Sarkari Suvidha — Document Services App",
    context: "Utility",
    accent: "from-amber-500/20 via-orange-500/10 to-transparent",
    description:
      "Built a mobile app for applying and updating government documents including PAN card, Aadhaar, and food licence via official service APIs with Razorpay in-app fee payments.",
    stack: ["Flutter", "Razorpay", "REST APIs"],
  },
  {
    title: "Water Monitoring System (WMS)",
    context: "Saisanket Pvt Ltd",
    metric: "0% Defect Leakage",
    accent: "from-sky-500/20 via-indigo-500/10 to-transparent",
    description:
      "Developed Process Monitoring and System Monitoring modules for water system operations, mapping ASP.NET Core Web API telemetry into structured, actionable operator screens.",
    stack: ["Flutter", "ASP.NET Core Web API"],
  },
  {
    title: "LoRa Tester & Bluetooth Console App",
    context: "IoT / Hardware",
    accent: "from-indigo-500/20 via-violet-500/10 to-transparent",
    description:
      "Built a BLE-connected diagnostic console that handles scanning, pairing, runtime permissions, and command transmission to display live LoRa device responses and readings.",
    stack: ["Flutter", "BLE", "LoRa"],
  },
  {
    title: "VENUS Safety — E-commerce Website",
    context: "Web",
    accent: "from-rose-500/20 via-amber-500/10 to-transparent",
    description:
      "Built a WooCommerce store for industrial safety products featuring variable product attributes and variations, catalog browsing, cart, checkout, and payment workflows.",
    stack: ["WordPress", "WooCommerce", "PHP"],
  },
];

export default function Home() {
  return (
    <div className="relative min-h-screen overflow-x-clip bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Ambient Animated Background Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      >
        <div className="animate-float-slow absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-emerald-500/15 via-cyan-500/10 to-violet-500/15 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[320px] w-[420px] rounded-full bg-gradient-to-tl from-emerald-500/10 via-sky-500/5 to-transparent blur-3xl" />
      </div>

      {/* Sticky Header */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/75 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 sm:py-4">
          <a
            href="#hero"
            className="font-mono text-sm font-semibold tracking-tight text-zinc-100 transition-colors hover:text-emerald-400"
          >
            vaibhav<span className="text-emerald-400">.dev</span>
          </a>

          <div className="flex items-center gap-3 text-xs text-zinc-400 sm:gap-6 sm:text-sm">
            <a
              href="#skills"
              className="transition-colors hover:text-zinc-100"
            >
              Skills
            </a>
            <a
              href="#experience"
              className="transition-colors hover:text-zinc-100"
            >
              Experience
            </a>
            <a
              href="#projects"
              className="transition-colors hover:text-zinc-100"
            >
              Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-emerald-500/30 bg-gradient-to-r from-emerald-500/15 to-cyan-500/15 px-3.5 py-1.5 font-medium text-emerald-300 transition-all hover:border-emerald-400/60 hover:from-emerald-500/25 hover:to-cyan-500/25"
            >
              Contact
            </a>
          </div>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-5 sm:px-6">
        {/* Hero Section — Centered on mobile, split layout on desktop */}
        <section
          id="hero"
          className="animate-fade-up border-b border-zinc-800/70 py-14 sm:py-20 lg:py-24"
        >
          <div className="flex flex-col-reverse items-center gap-10 text-center md:flex-row md:items-center md:justify-between md:gap-14 md:text-left">
            <div className="flex flex-1 flex-col items-center md:items-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/80 px-3.5 py-1.5 text-xs font-medium text-zinc-300 shadow-sm">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Flutter Developer · Android &amp; iOS · Mumbai
              </div>

              <h1 className="mt-6 bg-gradient-to-r from-zinc-50 via-emerald-200 to-cyan-300 bg-clip-text text-4xl font-bold tracking-tight text-transparent animate-gradient-x sm:text-5xl lg:text-6xl">
                Vaibhav Jaigade
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base lg:text-lg">
                Software Engineer with{" "}
                <span className="font-medium text-zinc-200">
                  4.5 years of experience
                </span>{" "}
                building production mobile apps for fintech and share-market
                platforms. Specialized in{" "}
                <span className="font-medium text-zinc-200">
                  real-time WebSockets &amp; raw socket streams
                </span>
                , <span className="font-medium text-zinc-200">BLoC / MVVM</span>
                , Firebase, and end-to-end releases on Google Play and the Apple
                App Store—alongside Gemini AI, Next.js, and React.js.
              </p>

              {/* Key Metrics Tiles */}
              <div className="mt-8 grid w-full max-w-md grid-cols-3 gap-3 sm:max-w-lg sm:gap-4">
                {STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="group relative overflow-hidden rounded-xl border border-zinc-800/80 bg-zinc-900/50 p-3.5 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 sm:p-4"
                  >
                    <div
                      className={`bg-gradient-to-r ${stat.gradient} bg-clip-text font-mono text-base font-bold text-transparent sm:text-xl`}
                    >
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[11px] text-zinc-400 sm:text-xs">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:justify-start">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-emerald-500 to-cyan-500 px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-lg shadow-emerald-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-emerald-500/35"
                >
                  Get in Touch
                </a>
                <a
                  href="#projects"
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-200 transition-all duration-300 hover:-translate-y-0.5 hover:border-zinc-700 hover:bg-zinc-900"
                >
                  View Projects
                </a>
                <a
                  href="https://www.linkedin.com/in/vaibhav-jaigade-68691420b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/70 px-5 py-2.5 text-sm font-medium text-zinc-300 transition-all duration-300 hover:-translate-y-0.5 hover:border-cyan-500/40 hover:text-zinc-100"
                >
                  LinkedIn ↗
                </a>
              </div>
            </div>

            {/* Profile Photo with Animated Gradient Halo */}
            <div className="relative shrink-0">
              <div
                aria-hidden="true"
                className="animate-float-slow absolute -inset-2 rounded-3xl bg-gradient-to-tr from-emerald-500/35 via-cyan-500/25 to-violet-500/30 blur-lg"
              />
              <div className="relative h-48 w-40 overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl ring-1 ring-emerald-500/20 sm:h-64 sm:w-52 lg:h-80 lg:w-64">
                <Image
                  src={profileImg}
                  alt="Vaibhav Jaigade"
                  fill
                  priority
                  sizes="(max-width: 640px) 160px, (max-width: 1024px) 208px, 256px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section
          id="skills"
          className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20"
        >
          <div className="mb-10 text-center md:text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Technical Stack
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Skills &amp; Technologies
            </h2>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div
                key={group.category}
                className={`group relative overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-5 transition-all duration-300 hover:-translate-y-1 ${group.glow}`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${group.accent} opacity-40 transition-opacity duration-300 group-hover:opacity-100`}
                />
                <div className="relative">
                  <h3 className="text-center text-sm font-semibold text-zinc-100 md:text-left">
                    {group.category}
                  </h3>
                  <div className="mt-3.5 flex flex-wrap justify-center gap-2 md:justify-start">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-md border border-zinc-800/90 bg-zinc-950/80 px-2.5 py-1 text-xs text-zinc-300 transition-colors group-hover:border-zinc-700"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Experience Section */}
        <section
          id="experience"
          className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20"
        >
          <div className="mb-10 text-center md:text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Career
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Work Experience
            </h2>
          </div>

          <div className="space-y-6 border-l border-zinc-800 pl-5 sm:pl-8">
            {EXPERIENCES.map((exp) => (
              <article
                key={`${exp.company}-${exp.period}`}
                className="group relative rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-zinc-900/70 via-zinc-900/40 to-zinc-950 p-5 transition-all duration-300 hover:border-emerald-500/35 sm:p-6"
              >
                <span
                  aria-hidden="true"
                  className={`absolute -left-[27px] top-6 h-3 w-3 rounded-full border-2 border-zinc-950 sm:-left-[39px] ${
                    exp.current
                      ? "bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.8)]"
                      : "bg-zinc-600"
                  }`}
                />
                <div className="flex flex-col justify-between gap-1.5 sm:flex-row sm:items-baseline">
                  <div>
                    <h3 className="text-base font-semibold text-zinc-100 sm:text-lg">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-emerald-400">
                      {exp.company}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-full border border-zinc-800 bg-zinc-950/70 px-3 py-0.5 font-mono text-xs text-zinc-400">
                    {exp.period}
                  </span>
                </div>

                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-zinc-400">
                  {exp.highlights.map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Education & Certification */}
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-emerald-500/10 via-zinc-900/50 to-zinc-950 p-5 text-center transition-colors hover:border-emerald-500/30 md:text-left">
              <p className="font-mono text-xs uppercase tracking-wider text-emerald-400">
                Education
              </p>
              <p className="mt-2 text-sm font-semibold text-zinc-100">
                B.Sc. in Information Technology
              </p>
              <p className="mt-1 text-xs text-zinc-400">
                Mumbai University · 2022 · GPA: 8.8 / 10.0
              </p>
            </div>
            <div className="rounded-2xl border border-zinc-800/80 bg-gradient-to-br from-cyan-500/10 via-zinc-900/50 to-zinc-950 p-5 text-center transition-colors hover:border-cyan-500/30 md:text-left">
              <p className="font-mono text-xs uppercase tracking-wider text-cyan-400">
                Certification
              </p>
              <p className="mt-2 text-sm font-semibold text-zinc-100">
                Flutter &amp; Dart — The Complete Guide
              </p>
              <p className="mt-1 text-xs text-zinc-400">Udemy · Dec 2022</p>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section
          id="projects"
          className="scroll-mt-20 border-b border-zinc-800/70 py-16 sm:py-20"
        >
          <div className="mb-10 text-center md:text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Selected Work
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Projects
            </h2>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {PROJECTS.map((project) => (
              <article
                key={project.title}
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-800/80 bg-zinc-900/40 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-zinc-700"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${project.accent} opacity-45 transition-opacity duration-300 group-hover:opacity-100`}
                />

                <div className="relative">
                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-between">
                    <span className="font-mono text-xs text-zinc-400">
                      {project.context}
                    </span>
                    {project.metric && (
                      <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-emerald-300">
                        {project.metric}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-center text-lg font-semibold text-zinc-100 md:text-left">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-center text-sm leading-relaxed text-zinc-400 md:text-left">
                    {project.description}
                  </p>
                </div>

                <div className="relative mt-5 flex flex-wrap justify-center gap-2 md:justify-start">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-zinc-800 bg-zinc-950/90 px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800/80 bg-gradient-to-br from-emerald-500/10 via-zinc-900/80 to-cyan-500/10 p-7 text-center sm:p-12 md:text-left">
            <p className="font-mono text-xs uppercase tracking-widest text-emerald-400">
              Contact
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-50 sm:text-3xl">
              Let&apos;s build something reliable.
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base md:mx-0">
              Open to mobile engineering opportunities, fintech &amp; real-time
              Flutter architecture, and freelance product builds. Based in
              Mumbai, India.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <a
                href="mailto:vaibhavjaigade121@gmail.com"
                className="group rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50"
              >
                <div className="font-mono text-xs text-zinc-500 transition-colors group-hover:text-emerald-400">
                  Email
                </div>
                <div className="mt-1 truncate text-sm font-medium text-zinc-100">
                  vaibhavjaigade121@gmail.com
                </div>
              </a>

              <a
                href="tel:+919702501263"
                className="group rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-cyan-500/50"
              >
                <div className="font-mono text-xs text-zinc-500 transition-colors group-hover:text-cyan-400">
                  Phone
                </div>
                <div className="mt-1 text-sm font-medium text-zinc-100">
                  +91 9702501263
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/vaibhav-jaigade-68691420b"
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-2xl border border-zinc-800/90 bg-zinc-950/70 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/50"
              >
                <div className="font-mono text-xs text-zinc-500 transition-colors group-hover:text-violet-400">
                  LinkedIn
                </div>
                <div className="mt-1 truncate text-sm font-medium text-zinc-100">
                  vaibhav-jaigade-68691420b ↗
                </div>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-zinc-800/80 py-8 text-center text-xs text-zinc-500">
        © 2026 Vaibhav Jaigade · Built with Next.js &amp; Tailwind CSS
      </footer>
    </div>
  );
}
