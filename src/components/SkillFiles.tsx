"use client";

import Image from "next/image";
import { MousePointer2, X } from "lucide-react";
import { useEffect, useState } from "react";

type Skill = {
  name: string;
  badge: string;
  color: string;
  application: string;
  logoSrc?: string;
};

const skillGroups: { name: string; skills: Skill[] }[] = [
  {
    name: "LANGUAGES",
    skills: [
      {
        name: "C++",
        badge: "C++",
        color: "#8FA8E8",
        application:
          "Built static-analysis detectors for redundant and dead code, including call-graph analysis and automatic fixes. Also used C++ for playlist management and Arduino sensor projects.",
      },
      {
        name: "JavaScript",
        badge: "JS",
        color: "#E5C77A",
        application:
          "Used JavaScript and TypeScript to add interactive behavior, connect interfaces to APIs, and build reusable features across web projects.",
      },
      {
        name: "HTML",
        badge: "5",
        color: "#E2857A",
        application:
          "Structured page content and controls for responsive sites, including the Vue-based R'Accessible application.",
      },
      {
        name: "CSS",
        badge: "3",
        color: "#8FA8E8",
        application:
          "Styled page layouts, components, and interactive states to create clear, responsive user experiences.",
      },
      {
        name: "Python",
        badge: "PY",
        color: "#E5C77A",
        application:
          "Built the FastAPI backend for Study Space, supporting study recommendations, data storage, and tested API behavior.",
      },
    ],
  },
  {
    name: "FRAMEWORKS",
    skills: [
      {
        name: "React",
        badge: "R",
        color: "#7DD3E8",
        application:
          "Created reusable components and stateful interfaces for interactive portfolio and club website features.",
      },
      {
        name: "Next.js",
        badge: "N",
        color: "#C9C5D9",
        application:
          "Built portfolio and full-stack applications using page routing, frontend features, and API routes.",
      },
      {
        name: "Vue.js",
        badge: "V",
        color: "#8FE3C0",
        application:
          "Contributed to R'Accessible, including map-based views for visualizing accessibility reports and barriers.",
      },
      {
        name: "Tailwind CSS",
        badge: "~",
        color: "#7DD3E8",
        application:
          "Applied utility classes to build responsive layouts and consistent styling across portfolio and project interfaces.",
      },
    ],
  },
  {
    name: "OTHER",
    skills: [
      {
        name: "Gemini API",
        badge: "G",
        color: "#B8A6FF",
        application:
          "Integrated Gemini to generate newsletter infographics from prompts and power adaptive follow-up questions in Study Space.",
      },
      {
        name: "GCP",
        badge: "☁",
        color: "#8FA8E8",
        application:
          "Used Google Agent Platform to support Gemini-powered adaptive questioning in the Study Space application.",
      },
      {
        name: "Figma",
        badge: "F",
        color: "#E2857A",
        application:
          "Designed wireframes, user flows, and prototypes for apps and club websites, and created design tutorials for future team members.",
      },
    ],
  },
];

export default function SkillFiles() {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);

  useEffect(() => {
    if (!selectedSkill) return;

    const previousOverflow = document.body.style.overflow;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedSkill(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedSkill]);

  return (
    <section>
      <h2 className="mb-1 text-4xl font-semibold">
        // Skills &amp; Tech Stack
      </h2>
      <p className="mb-8 mt-8 flex items-center gap-1.5 font-mono text-xs text-text-subtle">
        <MousePointer2 size={13} aria-hidden="true" />
        Click a file to see skill applications.
      </p>

      {skillGroups.map((group) => (
        <div key={group.name} className="mb-8 last:mb-0">
          <p className="mb-3 font-mono text-xs tracking-widest text-text-subtle">
            {group.name}
          </p>
          <div className="flex flex-wrap gap-3">
            {group.skills.map((skill, index) => (
              <button
                key={skill.name}
                type="button"
                onClick={() => setSelectedSkill(skill)}
                aria-haspopup="dialog"
                aria-label={`Learn how ${skill.name} is applied`}
                style={{ animationDelay: `${(index % 4) * -0.8}s` }}
                className="skill-file-card group relative flex h-[132px] w-[104px] flex-col items-center rounded-b-md rounded-tl-md border border-border bg-surface/90 px-2 pb-3 pt-3 text-left backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary hover:shadow-[0_8px_24px_-8px_rgb(var(--shadow-glow)/0.33)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <span
                  aria-hidden="true"
                  className="absolute -top-1 left-2 h-1.5 w-8 rounded-t-sm bg-accent-secondary/70"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-0 w-0 border-b-[16px] border-l-[16px] border-b-surface border-l-border"
                />
                <span className="mb-2 w-full border-b border-border/70 pb-1 text-center font-mono text-[10px] leading-tight text-text-secondary">
                  {skill.name}
                </span>
                {skill.logoSrc ? (
                  <Image
                    src={skill.logoSrc}
                    alt=""
                    width={40}
                    height={40}
                    className="mt-auto h-10 w-10 object-contain"
                  />
                ) : (
                  <span
                    className="mt-auto flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-medium"
                    style={{
                      backgroundColor: `${skill.color}22`,
                      color: skill.color,
                    }}
                  >
                    {skill.badge}
                  </span>
                )}
                <MousePointer2
                  size={14}
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-2 right-2 text-accent opacity-0 transition-all duration-200 group-hover:-translate-y-0.5 group-hover:opacity-100 group-focus-visible:opacity-100"
                />
              </button>
            ))}
          </div>
        </div>
      ))}

      {selectedSkill && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedSkill(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-dialog-title"
            aria-describedby="skill-dialog-description"
            className="w-full max-w-md overflow-hidden rounded-lg border border-accent-secondary bg-surface shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.5)]"
          >
            <div className="flex items-center justify-between border-b border-border px-4 py-3">
              <span className="font-mono text-xs text-text-subtle">
                {selectedSkill.name.toLowerCase().replaceAll(" ", "-")}.skill
              </span>
              <button
                type="button"
                onClick={() => setSelectedSkill(null)}
                aria-label="Close skill details"
                className="rounded p-1 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
              >
                <X size={18} />
              </button>
            </div>
            <div className="flex items-center gap-4 p-6">
              {selectedSkill.logoSrc ? (
                <Image
                  src={selectedSkill.logoSrc}
                  alt=""
                  width={48}
                  height={48}
                  className="h-12 w-12 object-contain"
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-sm font-medium"
                  style={{
                    backgroundColor: `${selectedSkill.color}22`,
                    color: selectedSkill.color,
                  }}
                >
                  {selectedSkill.badge}
                </span>
              )}
              <div>
                <h3
                  id="skill-dialog-title"
                  className="text-xl font-semibold text-text"
                >
                  {selectedSkill.name}
                </h3>
                <p className="font-mono text-xs text-text-subtle">
                  how it&apos;s applied
                </p>
              </div>
            </div>
            <p
              id="skill-dialog-description"
              className="px-6 pb-6 text-sm leading-relaxed text-text-muted"
            >
              {selectedSkill.application}
            </p>
          </section>
        </div>
      )}
    </section>
  );
}
