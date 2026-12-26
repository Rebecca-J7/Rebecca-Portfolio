"use client";
import React, { useEffect, useState } from "react";
import { ArrowUpRight, ExternalLink, Github, ImageIcon } from "lucide-react";

type Project = {
  name: string;
  file: string;
  ext: string;
  extColor: string;
  bullets: string[];
  image1?: string;
  image2?: string;
  tags: string[];
  repo?: string;
  live?: string;
  devpost?: string;
  design?: string;
};

// Order here is the display/key order — same convention as the experience cards,
// which are ordered by array position rather than any label matching.
const PROJECTS: Project[] = [
  {
    name: "SmellyCodeDetector",
    file: "smellycodedetector.ts",
    ext: "C++",
    extColor: "text-blue-300 bg-blue-500/10",
    bullets: [
      "Implementing the RedundantCodeChecker and DeadCodeChecker classes, catching unused variables, redundant boolean logic, unreachable code, and unused functions via call-graph analysis.",
      "Improved detection accuracy by extending dead-code analysis to handle pointer and virtual/polymorphic dispatch through points-to analysis, reducing false negatives in call-graph-based unused function detection.",
      "Resolved a cross-platform architecture challenge by redesigning the parser from regex to the tree-sitter AST library, enabling a shared parsing pipeline reused by all 7+ detector classes on the team.",
      "Enhanced tool usability by implementing an auto-fix feature that lets users apply automatic code corrections to 3 of 4 redundancy checks directly from detected warnings.",
    ],
    image1: "/SmellyCode1.png",
    image2: "/SmellyCode2.png",
    tags: ["C++", "Tree-Sitter AST Library", "Call-Graph Analysis"],
    repo: "https://github.com/UCR-CS-179K-Summer-2026/project4",
    live: "https://ucr-cs-179k-summer-2026.github.io/project4/",
  },
  {
    name: "Study Space",
    file: "studyspace.py",
    ext: "PY",
    extColor: "text-yellow-300 bg-yellow-500/10",
    bullets: [
      "Full-stack web app that uses generative AI to assess VARK learning styles and deliver personalized study recommendations.",
      "Built a 3-tier architecture: FastAPI backend (Railway) + Next.js frontend (Vercel), connected via a custom proxy route.",
      "Integrated Google Gemini through the Google Agent Platform, implementing Tool Use and Reflection agentic patterns for adaptive follow-up questioning.",
      "Designed a confidence-threshold system (40%) that triggers elaboration prompts on vague quiz responses for more accurate results.",
      "Drove development with TDD, reaching 40 passing tests across storage, recommendation, engine, and interface layers.",
    ],
    image1: "/StudySpace1.png",
    image2: "/StudySpace2.png",
    tags: [
      "Python",
      "FastAPI",
      "TypeScript",
      "Railway API",
      "Next.js",
      "Google Gemini",
      "Google Agent Platform",
      "Google Sheets API",
      "pytest",
    ],
    repo: "https://github.com/Rebecca-J7/Study-Space",
    live: "https://study-space-teal.vercel.app/",
  },
  {
    name: "Luna Grid",
    file: "lunagrid.tsx",
    ext: "TSX",
    extColor: "text-purple-300 bg-purple-500/10",
    bullets: [
      "Co-built a full-stack IoT platform that gives live visibility into pad and tampon stock across public restroom cabinets.",
      "Built an interactive live map (Next.js 13, React Leaflet) with color-coded markers showing real-time stock per cabinet.",
      "Connected ESP32-CAM hardware to a Supabase backend so captured cabinet images translate into live product counts on the map's API.",
      "Trained an Edge Impulse computer vision model (30–50+ labeled images across pad, tampon, and empty classes) for on-device classification with 85.7% accuracy.",
    ],
    image1: "/LunaGrid1.jpg",
    image2: "/LunaGrid2.png",
    tags: [
      "React",
      "Tailwind",
      "Vercel",
      "Arduino",
      "ESP32-CAM",
      "Supabase",
      "Edge Impulse",
    ],
    repo: "https://github.com/Rebecca-J7/luna-grid",
    devpost: "https://devpost.com/software/luna-grid",
  },
  {
    name: "R'Accessible",
    file: "raccessible.vue",
    ext: "Vue",
    extColor: "text-green-300 bg-green-500/10",
    bullets: [
      "Developed a mobile-friendly web application that allows users to report and view accessibility barriers in public spaces within their location.",
      "Contributed to a map-based visualization feature that enables uploaded CSV data to display report locations and highlight accessibility problem areas.",
      "Implemented location capture functionality using the Browser Geolocation API, enabling users to submit reports tied to their current coordinates.",
    ],
    image1: "/RAccessible1.png",
    image2: "/RAccessible2.png",
    tags: [
      "Vue 3",
      "Vite",
      "HTML/CSS",
      "Browser Geolocation API",
      "Google Apps Script",
      "Google Sheets API",
    ],
    repo: "https://github.com/Rebecca-J7/R-Cane",
    devpost: "https://devpost.com/software/r-cane",
  },
  {
    name: "EcoSort",
    file: "ecosort.py",
    ext: "Python",
    extColor: "text-yellow-300 bg-yellow-500/10",
    bullets: [
      "Developed a computer vision–based waste sorting system to classify items as landfill, recycling, or compost for improved disposal accuracy in public spaces.",
      "Implemented real-time object identification using Python and PyTorch with webcam input and averaged predictions to improve classification reliability.",
      "Integrated software and hardware by transmitting classification results from Python to an Arduino, triggering servo-controlled bin openings and OLED user prompts.",
    ],
    image1: "/Ecosort1.jpg",
    image2: "/Ecosort2.jpg",
    tags: ["Python", "Numpy", "OpenCV", "TensorFlow", "Arduino"],
    repo: "https://github.com/Rebecca-J7/EcoSort",
    devpost: "https://devpost.com/software/ecosort-y7r8ig",
  },
  {
    name: "Microblog Website",
    file: "microblog.js",
    ext: "JavaScript",
    extColor: "text-yellow-300 bg-yellow-500/10",
    bullets: [
      "Developed a full-featured microblogging website enabling account creation, posting, following, user feeds, and profile management using Firebase for data storage and retrieval.",
      "Implemented collaborative folder features allowing users to save posts, invite others to contribute, and engage in shared discussions, enhancing content exchange and user interaction.",
      "Aligned project design with historical technology principles, incorporating reception, marketization, moderation, and preservation to emphasize thoughtful user engagement.",
    ],
    image1: "/Microblog1.png",
    image2: "/Microblog2.png",
    tags: ["JavaScript", "Firebase", "HTML/CSS"],
    repo: "https://github.com/Rebecca-J7/CS110-Project",
    live: "https://cs110-aa317.web.app/",
  },
  {
    name: "kwhatt.",
    file: "kwhatt.fima",
    ext: "Figma",
    extColor: "text-red-300 bg-red-500/10",
    bullets: [
      "Designed a mobile app to help first-time renters and young adults monitor home energy usage, visualizing ecological and financial impact through smart and conventional device integration.",
      "Implemented core features including room scanning with the camera, appliance usage tracking, weekly summaries, and an energy cost calculator to guide informed decision-making.",
      "Conducted user research and UI/UX design in Figma, creating wireframes, user personas, surveys, and user flows to optimize usability and enhance engagement.",
    ],
    image1: "/Kwhatt1.png",
    image2: "/Kwhatt2.png",
    tags: ["Figma"],
    devpost: "https://devpost.com/software/wattwise-name-tbd",
    design:
      "https://www.figma.com/design/GpOVNy7iu4H0IdcRHeB94d/kwhatt.---Team-Whale--Actually?node-id=2-4&t=ZmxazeiZeHQzhWkX-1",
  },
  {
    name: "Smooth Shot",
    file: "smoothshot.ino",
    ext: "Arduino",
    extColor: "text-cyan-300 bg-cyan-500/10",
    bullets: [
      "Developed a low-cost automated camera rig that performs programmable pans, tilts, and tracking shots using Arduino-controlled motors and a joystick interface.",
      "Designed and assembled the rig using 3D-printed and cardboard components to house the stepper motor, joystick, and LED matrix, which displays a countdown for filming synchronization.",
      "Implemented precise motion control and 360° rotation capabilities to enable repeatable camera movements for time-lapse, stop-motion, and cinematic recordings.",
    ],
    image1: "/SmoothShot1.jpg",
    image2: "/SmoothShot2.jpg",
    tags: ["Arduino", "C++"],
    repo: "https://github.com/Rebecca-J7/SmoothShot",
    devpost: "https://devpost.com/software/smoothshot",
  },
  {
    name: "Vitamin D-Ficiency Kit",
    file: "vitamin-d-ficiency-kit.ino",
    ext: "Arduino",
    extColor: "text-cyan-300 bg-cyan-500/10",
    bullets: [
      "Collaborated in a team of five to design a comprehensive “Vitamin D-ficiency Kit” featuring a pill dispenser, sunlight tracker, and educational website to promote healthy vitamin D habits.",
      "Engineered an Arduino-powered pill dispenser and sun tracker with LED feedback and motorized rotation, enabling users to monitor sunlight exposure and receive pill reminders.",
      "Developed an interactive website to educate users on vitamin D deficiency and available treatments, integrating credible health resources and clear UX design.",
    ],
    image1: "/Vitamin1.jpg",
    image2: "/Vitamin2.png",
    tags: ["Arduino", "C++", "TailwindCSS"],
    repo: "https://github.com/Rebecca-J7/Vitamin-D-Ficiency",
    devpost: "https://devpost.com/software/vitamin-d-ficiency",
  },
  {
    name: "Plant Bodyguard",
    file: "plant-bodyguard.ino",
    ext: "Arduino",
    extColor: "text-cyan-300 bg-cyan-500/10",
    bullets: [
      "Collaborated in a team of 4 to develop a “Plant Bodyguard” system using Arduino that monitors light, temperature, and motion to provide real-time feedback for optimal plant growth.",
      "Integrated sensors including a photoresistor, DHT11, HC-SR04, and a passive buzzer to measure environmental conditions and trigger visual or auditory alerts.",
      "Programmed and synchronized multiple sensor components in C++ to operate simultaneously, enhancing understanding of embedded systems and real-time data processing.",
    ],
    image1: "/Plant1.jpg",
    image2: "/Plant2.jpg",
    tags: ["Arduino"],
    repo: "https://github.com/Rebecca-J7/Rosehack-2025/tree/main",
    devpost: "https://devpost.com/software/rosehack-2025",
  },
  {
    name: "Playlist Organizer",
    file: "playlist-organizer.cpp",
    ext: "C++",
    extColor: "text-blue-300 bg-blue-500/10",
    bullets: [
      "Developed a terminal-based Playlist Organizer in C++ using Visual Studio, enabling users to create/delete accounts, search songs with filters, and manage playlists through CRUD operations.",
      "Improved software reliability by designing and implementing Google Tests and debugging with Valgrind, resulting in 100% resolution of all detected memory leaks.",
      "Planned and documented system architecture by creating Navigation and Class Diagrams, and Screen Layouts to clarify relationships between modules and improve development efficiency.",
    ],
    image1: "/Playlist1.png",
    image2: "/Playlist2.png",
    tags: ["C++"],
    repo: "https://github.com/cs100/final-project-the-kitchen",
  },
  {
    name: "UCR Taekwondo Club Website",
    file: "tkd-website.tsx",
    ext: "React",
    extColor: "text-blue-300 bg-blue-500/10",
    bullets: [
      "Collaborated with developers and team leads to design and implement the Taekwondo Club website, contributing responsive page sections, animations, and interactive components.",
      "Delivered 1–2 weekly tasks including embedding links, fixing code redundancy, and optimizing components for responsive design using Next.js and Tailwind CSS.",
      "Enhanced site functionality by implementing state-based scroll features, animating page elements, and reducing code redundancy through modular component design.",
    ],
    image1: "/TKD1.png",
    image2: "/TKD2.png",
    tags: ["React", "TypeScript", "TailwindCSS"],
    live: "https://tkd.ucrhighlanders.org/",
  },
  {
    name: "UCR 3D Club Web Design",
    file: "3d-club.figma",
    ext: "Figma",
    extColor: "text-red-300 bg-red-500/10",
    bullets: [
      "Collaborated with team leads and club members to design a responsive website template for desktop and mobile, ensuring alignment with club goals and usability standards.",
      "Applied UI/UX principles learned from ACM workshops to organize components, optimize navigation, and balance visual design elements for improved user experience.",
      "Iterated on design feedback from club leads to refine layouts, labeling, and component duplication, resulting in an efficient and cohesive website prototype.",
    ],
    image1: "/3D1.png",
    image2: "/3D2.png",
    tags: ["Figma"],
    design:
      "https://www.figma.com/design/M5lBBZmtmt9YTyDL8j5lZk/3D-Club-Website?node-id=0-1&t=5R5b1lc4Z6hBW3HQ-1",
  },
];

// A representative (not exhaustive) keyboard layout — project labels fill from the top row downward.
const KEY_ROW = ["Q", "W", "E", "R", "T", "Y", "U", "I", "O", "P"];
const KEY_ROW_2 = ["A", "S", "D", "F", "G", "H", "J", "K", "L"];
const KEY_ROW_3 = ["Z", "X", "C", "V", "B", "N", "M"];

const KEYBOARD_LAYOUT = [
  ...KEY_ROW.map((key, index) => ({ key, project: PROJECTS[index] ?? null })),
  ...KEY_ROW_2.map((key, index) => ({
    key,
    project: PROJECTS[KEY_ROW.length + index] ?? null,
  })),
  ...KEY_ROW_3.map((key, index) => ({
    key,
    project: PROJECTS[KEY_ROW.length + KEY_ROW_2.length + index] ?? null,
  })),
];

function Key({
  label,
  projectName,
  active,
  interactive,
  onClick,
}: {
  label: string;
  projectName?: string;
  active: boolean;
  interactive: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      disabled={!interactive}
      onClick={onClick}
      aria-pressed={interactive ? active : undefined}
      aria-label={
        projectName
          ? `Select ${projectName}, shortcut ${label}`
          : `Unused keyboard key ${label}`
      }
      title={projectName ?? label}
      className={`flex h-[60px] min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-lg border px-1 py-1 text-center transition-all duration-200 ${
        active
          ? "scale-[0.97] border-accent bg-accent text-bg shadow-[0_0_18px_2px_rgb(var(--shadow-accent)/0.5)]"
          : interactive
            ? "cursor-pointer border-border bg-surface-hover text-accent shadow-[inset_0_-3px_0_rgb(var(--border))] hover:-translate-y-0.5 hover:border-accent-secondary hover:bg-surface hover:shadow-[0_0_14px_rgb(var(--shadow-glow)/0.25)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
            : "cursor-default border-border/60 bg-surface-sunken text-text-disabled opacity-50"
      }`}
    >
      <span className="font-mono text-xs font-bold leading-none">{label}</span>
      {projectName && (
        <span
          className={`w-full truncate font-mono text-[7px] leading-tight sm:text-[8px] ${
            active ? "text-bg/75" : "text-text-subtle"
          }`}
        >
          {projectName}
        </span>
      )}
    </button>
  );
}

export default function ProjectsPage() {
  const [active, setActive] = useState(PROJECTS[0]);
  const [selectedImage, setSelectedImage] = useState(0);
  const [hoveredImage, setHoveredImage] = useState<string | null>(null);

  const activeImages = [active.image1, active.image2].filter(
    (image): image is string => Boolean(image),
  );
  const displayedImage = activeImages[selectedImage] ?? activeImages[0];
  const activeIndex = PROJECTS.findIndex(
    (project) => project.name === active.name,
  );

  const selectProject = (project: Project) => {
    setActive(project);
    setSelectedImage(0);
  };

  useEffect(() => {
    const handleProjectShortcut = (event: KeyboardEvent) => {
      if (
        event.altKey ||
        event.ctrlKey ||
        event.metaKey ||
        event.target instanceof HTMLInputElement ||
        event.target instanceof HTMLTextAreaElement ||
        (event.target instanceof HTMLElement && event.target.isContentEditable)
      ) {
        return;
      }

      const selectedKey = KEYBOARD_LAYOUT.find(
        ({ key, project }) =>
          project && key.toLowerCase() === event.key.toLowerCase(),
      );

      if (selectedKey?.project) {
        selectProject(selectedKey.project);
      }
    };

    window.addEventListener("keydown", handleProjectShortcut);
    return () => window.removeEventListener("keydown", handleProjectShortcut);
  }, []);

  return (
    <div className="mx-auto max-w-6xl px-6 py-16 md:px-12">
      <h1 className="mb-5 text-4xl font-semibold text-text">// Projects</h1>
      <p className="mb-8 hidden font-mono text-sm text-text-secondary md:block">
        Select a project key or press its letter to explore the project.
      </p>

      {/* ── LAPTOP (desktop / tablet) ── */}
      <div className="hidden flex-col items-center md:flex">
        {/* screen */}
        <div className="w-full max-w-5xl rounded-t-2xl border-[6px] border-b-0 border-border bg-surface-sunken p-3">
          <div className="overflow-hidden rounded-lg border border-border bg-surface">
            <div className="flex flex-wrap items-center gap-1.5 border-b border-border bg-surface-deep px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E2857A]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E5C77A]/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#8FE3C0]/70" />
              <span className="ml-3 font-mono text-xs text-text-subtle">
                projects / {active.file}
              </span>
              <span className="ml-auto rounded-full border border-border px-2 py-0.5 font-mono text-[10px] text-text-subtle">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(PROJECTS.length).padStart(2, "0")}
              </span>
            </div>

            <div
              key={active.name}
              className="grid animate-[fadeIn_0.3s_ease] gap-6 p-5 lg:grid-cols-[1.05fr_0.95fr] lg:p-7"
            >
              <div className="flex min-w-0 flex-col">
                <div className="mb-4">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-subtle">
                    Selected project
                  </p>
                  <div className="flex flex-wrap items-center gap-3">
                    <h2 className="text-2xl font-semibold leading-tight text-text lg:text-3xl">
                      {active.name}
                    </h2>
                    <span
                      className={`border-current/20 rounded border px-2 py-1 font-mono text-[11px] ${active.extColor}`}
                    >
                      {active.ext}
                    </span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-text-muted">
                    {active.bullets[0]}
                  </p>
                </div>

                <div className="mb-4 rounded-lg border border-border bg-surface-deep/70 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <h3 className="font-mono text-[11px] uppercase tracking-widest text-text-subtle">
                      Project highlights
                    </h3>
                    <span className="font-mono text-[10px] text-text-faint">
                      {String(active.bullets.length).padStart(2, "0")}
                    </span>
                  </div>
                  <ul className="space-y-2.5">
                    {active.bullets.slice(1).map((bullet) => (
                      <li
                        key={bullet}
                        className="flex gap-2.5 text-[13px] leading-relaxed text-text-muted"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto">
                  <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-text-subtle">
                    Built with
                  </p>
                  <div className="mb-4 flex flex-wrap gap-1.5">
                    {active.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-border bg-surface-hover px-2 py-1 font-mono text-[10px] text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {active.repo && (
                      <a
                        href={active.repo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-secondary hover:bg-surface-hover hover:text-accent"
                      >
                        <Github size={14} /> Source
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                    {active.devpost && (
                      <a
                        href={active.devpost}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-secondary hover:bg-surface-hover hover:text-accent"
                      >
                        <ExternalLink size={14} /> Devpost
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                    {active.live && (
                      <a
                        href={active.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-secondary hover:bg-surface-hover hover:text-accent"
                      >
                        <ExternalLink size={14} /> Live demo
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                    {active.design && (
                      <a
                        href={active.design}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-border px-3 py-2 font-mono text-xs text-text-secondary transition-colors hover:border-accent-secondary hover:bg-surface-hover hover:text-accent"
                      >
                        <ExternalLink size={14} /> Design
                        <ArrowUpRight size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex min-w-0 flex-col">
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="font-mono text-[10px] uppercase tracking-widest text-text-subtle">
                    Project preview
                  </h3>
                  <span className="font-mono text-[10px] text-text-faint">
                    {activeImages.length
                      ? `${String(selectedImage + 1).padStart(2, "0")} / ${String(activeImages.length).padStart(2, "0")}`
                      : "No preview"}
                  </span>
                </div>
                <div className="relative w-full overflow-hidden rounded-lg border border-border bg-surface-sunken p-2">
                  {displayedImage ? (
                    <img
                      key={displayedImage}
                      src={displayedImage}
                      alt={`${active.name} preview ${selectedImage + 1}`}
                      onPointerEnter={(event) => {
                        if (event.pointerType === "mouse") {
                          setHoveredImage(displayedImage);
                        }
                      }}
                      onPointerLeave={() => setHoveredImage(null)}
                      className="mx-auto block h-auto max-h-[560px] w-full rounded object-contain"
                    />
                  ) : (
                    <div className="flex min-h-56 flex-col items-center justify-center gap-2 text-text-disabled">
                      <ImageIcon size={28} />
                      <span className="font-mono text-xs">
                        Preview unavailable
                      </span>
                    </div>
                  )}
                  <span className="pointer-events-none absolute bottom-3 right-3 rounded bg-bg/80 px-2 py-1 font-mono text-[9px] text-text-subtle">
                    {active.file}
                  </span>
                </div>
                {activeImages.length > 1 && (
                  <div className="mt-3 flex gap-2">
                    {activeImages.map((image, index) => (
                      <button
                        key={image}
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        aria-label={`Show preview ${index + 1} of ${active.name}`}
                        aria-pressed={selectedImage === index}
                        className={`relative h-14 w-20 overflow-hidden rounded-md border transition-all ${
                          selectedImage === index
                            ? "border-accent shadow-[0_0_12px_rgb(var(--shadow-glow)/0.35)]"
                            : "border-border opacity-60 hover:border-accent-secondary hover:opacity-100"
                        }`}
                      >
                        <img
                          src={image}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                    <p className="self-center pl-1 font-mono text-[10px] text-text-faint">
                      Select a preview
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* hinge */}
        <div className="h-2 w-full max-w-4xl rounded-b-sm bg-border" />

        {/* keyboard base */}
        <div className="-mt-px w-full max-w-5xl rounded-b-2xl border border-t-0 border-border bg-surface-deep px-3 py-5 sm:px-8 sm:py-6">
          <div className="mx-auto flex max-w-3xl flex-col gap-1.5">
            <div className="flex justify-center gap-1 sm:gap-1.5">
              {KEYBOARD_LAYOUT.slice(0, KEY_ROW.length).map(
                ({ key, project }) => (
                  <Key
                    key={key}
                    label={key}
                    projectName={project?.name}
                    interactive={!!project}
                    active={!!project && active.name === project.name}
                    onClick={project ? () => selectProject(project) : undefined}
                  />
                ),
              )}
            </div>
            <div className="flex justify-center gap-1 sm:gap-1.5">
              {KEYBOARD_LAYOUT.slice(
                KEY_ROW.length,
                KEY_ROW.length + KEY_ROW_2.length,
              ).map(({ key, project }) => (
                <Key
                  key={key}
                  label={key}
                  projectName={project?.name}
                  interactive={!!project}
                  active={!!project && active.name === project.name}
                  onClick={project ? () => selectProject(project) : undefined}
                />
              ))}
            </div>
            <div className="flex justify-center gap-1 sm:gap-1.5">
              {KEYBOARD_LAYOUT.slice(KEY_ROW.length + KEY_ROW_2.length).map(
                ({ key, project }) => (
                  <Key
                    key={key}
                    label={key}
                    projectName={project?.name}
                    interactive={!!project}
                    active={!!project && active.name === project.name}
                    onClick={project ? () => selectProject(project) : undefined}
                  />
                ),
              )}
            </div>
          </div>
          <p className="mt-4 text-center font-mono text-[10px] text-text-faint">
            {PROJECTS.length} projects mapped to highlighted keys
          </p>
        </div>
      </div>

      {/* ── MOBILE FALLBACK ── */}
      <div className="md:hidden">
        <div className="mb-6 flex gap-2 overflow-x-auto pb-1">
          {PROJECTS.map((project) => {
            const projectKey = KEYBOARD_LAYOUT.find(
              (entry) => entry.project?.name === project.name,
            )?.key;
            return (
              <button
                key={project.name}
                onClick={() => selectProject(project)}
                aria-pressed={active.name === project.name}
                aria-label={`Select ${project.name}, shortcut ${projectKey}`}
                className={`flex max-w-[190px] shrink-0 items-center gap-2 rounded-lg border px-3 py-2 font-mono text-xs transition-all ${
                  active.name === project.name
                    ? "border-accent bg-accent text-bg"
                    : "border-border bg-surface-hover text-text-secondary hover:border-accent-secondary hover:text-text"
                }`}
              >
                <span className="font-bold">{projectKey}</span>
                <span className="truncate">{project.name}</span>
              </button>
            );
          })}
        </div>

        <div
          key={active.name}
          className="animate-[fadeIn_0.3s_ease] overflow-hidden rounded-lg border border-border bg-surface"
        >
          <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E2857A]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E5C77A]/70" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#8FE3C0]/70" />
            <span className="ml-3 font-mono text-xs text-text-subtle">
              {active.file}
            </span>
            <span className="ml-auto font-mono text-[10px] text-text-faint">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(PROJECTS.length).padStart(2, "0")}
            </span>
          </div>
          <div className="p-5">
            <h2 className="mb-2 text-xl font-semibold text-text">
              {active.name}
            </h2>
            <span
              className={`border-current/20 mb-3 inline-block rounded border px-2 py-1 font-mono text-[10px] ${active.extColor}`}
            >
              {active.ext}
            </span>
            <p className="mb-4 text-sm leading-relaxed text-text-muted">
              {active.bullets[0]}
            </p>
            <ul className="mb-4 space-y-2 text-[15px] leading-relaxed text-text-muted">
              {active.bullets.slice(1).map((bullet) => (
                <li key={bullet} className="flex gap-2">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
            <div className="mb-4 flex flex-wrap gap-1.5">
              {active.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-border bg-surface-hover px-2 py-1 font-mono text-[10px] text-text-subtle"
                >
                  {tag}
                </span>
              ))}
            </div>
            {displayedImage && (
              <div className="mb-3 overflow-hidden rounded-md border border-border bg-surface-sunken p-2">
                <img
                  src={displayedImage}
                  alt={`${active.name} preview ${selectedImage + 1}`}
                  onPointerEnter={(event) => {
                    if (event.pointerType === "mouse") {
                      setHoveredImage(displayedImage);
                    }
                  }}
                  onPointerLeave={() => setHoveredImage(null)}
                  className="mx-auto block h-auto max-h-[560px] w-full object-contain"
                />
              </div>
            )}
            {activeImages.length > 1 && (
              <div className="mb-4 flex gap-2">
                {activeImages.map((image, index) => (
                  <button
                    key={image}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    aria-label={`Show preview ${index + 1} of ${active.name}`}
                    aria-pressed={selectedImage === index}
                    className={`h-12 w-16 overflow-hidden rounded border ${
                      selectedImage === index
                        ? "border-accent"
                        : "border-border opacity-60"
                    }`}
                  >
                    <img
                      src={image}
                      alt=""
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
            <div className="flex gap-4">
              {active.repo && (
                <a
                  href={active.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-sm text-text-muted"
                >
                  <Github size={13} /> repo
                </a>
              )}
              {active.live && (
                <a
                  href={active.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-sm text-text-muted"
                >
                  <ExternalLink size={13} /> live
                </a>
              )}
              {active.devpost && (
                <a
                  href={active.devpost}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-sm text-text-muted"
                >
                  <ExternalLink size={13} /> devpost
                </a>
              )}
              {active.design && (
                <a
                  href={active.design}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 font-mono text-sm text-text-muted"
                >
                  <ExternalLink size={13} /> design
                </a>
              )}
            </div>
          </div>
        </div>
      </div>

      {hoveredImage && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[100] flex animate-[fadeIn_0.2s_ease] items-center justify-center bg-black/70 p-4 backdrop-blur-sm sm:p-6"
        >
          <div className="flex h-[90vh] w-[92vw] max-w-[1100px] items-center justify-center rounded-xl border border-border bg-surface-sunken/95 p-3 shadow-2xl">
            <img
              src={hoveredImage}
              alt=""
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
      `}</style>
    </div>
  );
}
