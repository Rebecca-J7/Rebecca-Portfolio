"use client";
import React, { useState } from "react";
import { RotateCcw } from "lucide-react";

type Experience = {
  filename: string;
  position: string;
  company: string;
  role: string;
  dates: string;
  impact: string;
  bullets: string[];
};

const EXPERIENCES: Experience[] = [
  {
    filename: "efg1.txt",
    position: "Steward",
    company: "Engineers For Good",
    role: "Steward",
    dates: "September 2026 - Present",
    impact:
      "Helping students turn first contributions into meaningful project work.",
    bullets: [
      "Welcome students interested in contributing to high-impact technical projects.",
      "Onboard volunteers on setup, workflows, tech stack, pull requests, and testing.",
      "Delegate weekly tasks based on volunteer skills and interests.",
    ],
  },
  {
    filename: "efg2.txt",
    position: "Software Engineer Volunteer",
    company: "Engineers For Good",
    role: "Software Engineer Volunteer",
    dates: "August 2025 - Present",
    impact: "Automated infographic creation with Gemini-powered tooling.",
    bullets: [
      "Evaluated AI platforms for automated infographic generation.",
      "Built a Gemini-powered service to generate infographics from prompts and integrated it into Newsletters.",
      "Validated generated content for reliable reuse across services.",
    ],
  },
  {
    filename: "efg3.txt",
    position: "Software Engineer Intern",
    company: "Engineers For Good",
    role: "Software Engineer Intern",
    dates: "June 2026 - September 2026",
    impact:
      "Built reusable API and authentication foundations for a full-stack platform.",
    bullets: [
      "Standardized frontend API requests with a reusable HTTP client, reducing duplicate logic.",
      "Implemented secure sign-in with Firebase Admin, JWTs, and session cookies.",
      "Built an organization-scoped prompt library with CRUD tools and type filtering.",
    ],
  },
  {
    filename: "bcoe.txt",
    position: "Peer Academic Advisor",
    company: "UCR BCOE",
    role: "Peer Academic Advisor",
    dates: "January 2025 - Present",
    impact: "Connecting students to advising and academic success resources.",
    bullets: [
      "Resolve inquiries as a first point of contact for students and campus visitors.",
      "Manage drop-in check-ins, assess advising needs, and connect students with resources.",
      "Guide students on course registration and success resources; keep materials current.",
    ],
  },
  {
    filename: "winc1.txt",
    position: "Vice President",
    company: "WINC",
    role: "Vice President",
    dates: "March 2026 - Present",
    impact: "Coordinating 10+ events and cross-functional Rosehack planning.",
    bullets: [
      "Coordinate 10+ board meetings and events, delegating work across the team.",
      "Oversee Rosehack planning with marketing, engineering, and operations teams.",
      "Manage club operations and outreach for school and industry partnerships.",
    ],
  },
  {
    filename: "swe1.txt",
    position: "Technical Development Co-Chair",
    company: "SWE @ UCR",
    role: "Technical Development Co-Chair",
    dates: "March 2026 - Present",
    impact:
      "Expanding technical opportunities through workshops and project mentorship.",
    bullets: [
      "Maintain SWE website pages, forms, events, and newsletters.",
      "Lead BeeHive project check-ins and support teams in making progress.",
      "Plan 2–3 introductory workshops each quarter and connect members with technical opportunities.",
    ],
  },
  {
    filename: "winc2.txt",
    position: "Operations",
    company: "WINC @ UCR",
    role: "Operations",
    dates: "March 2025 - March 2026",
    impact:
      "Supported 10+ events per quarter and grew outreach to 200+ contacts.",
    bullets: [
      "Streamlined logistics for 10+ events per quarter.",
      "Managed a 30+ event calendar, shared files, and club communications.",
      "Launched weekly newsletters, grew outreach to 200+ contacts, and hosted a wellbeing workshop for 15+ attendees.",
    ],
  },
  {
    filename: "swe2.txt",
    position: "Webmaster",
    company: "SWE @ UCR",
    role: "Webmaster",
    dates: "April 2025 - March 2026",
    impact:
      "Revived SWE's website and improved its usability and accessibility.",
    bullets: [
      "Revived SWE's website with a maintenance guide and usability-focused redesign.",
      "Supported delivery of 10+ marketing events.",
      "Coordinated with chairs and committees to track progress and incorporate feedback.",
    ],
  },
  {
    filename: "acm1.txt",
    position: "VP of Marketing",
    company: "ACM @ UCR",
    role: "VP of Marketing",
    dates: "March 2025 - March 2026",
    impact:
      "Boosted event visibility with coordinated social campaigns and content.",
    bullets: [
      "Created flyers and multimedia posts promoting ACM events and initiatives.",
      "Introduced a quarterly social calendar to improve visibility and participation.",
      "Prepared transition guides and Figma tutorials for incoming marketing members.",
    ],
  },
  {
    filename: "acm2.txt",
    position: "Web Developer & Designer",
    company: "ACM @ UCR",
    role: "Web Developer & Designer",
    dates: "September 2024 - March 2025",
    impact: "Built websites for 3 UCR clubs and streamlined reusable UI.",
    bullets: [
      "Designed and built websites for 3 UCR clubs.",
      "Delivered 1–2 weekly tasks using Figma, Next.js, and Tailwind CSS.",
      "Improved navigation and interactions with reusable components, scroll features, and animations.",
    ],
  },
];

function WindowChrome({ filename }: { filename: string }) {
  return (
    <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
      <span className="h-2.5 w-2.5 rounded-full bg-[#E2857A]/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#E5C77A]/70" />
      <span className="h-2.5 w-2.5 rounded-full bg-[#8FE3C0]/70" />
      <span className="ml-3 font-mono text-xs text-text-subtle">
        {filename}
      </span>
    </div>
  );
}

function ExperienceFlipCard({ exp }: { exp: Experience }) {
  const [flipped, setFlipped] = useState(false);

  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-label={`${exp.position} at ${exp.company}, click to ${flipped ? "show summary" : "show details"}`}
      className="group h-[280px] w-full text-left [perspective:1200px]"
    >
      <div
        className={`relative h-full w-full transition-transform duration-500 [transform-style:preserve-3d] ${
          flipped ? "[transform:rotateY(180deg)]" : ""
        }`}
      >
        {/* FRONT */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-lg border border-border bg-surface/80 backdrop-blur transition-all duration-300 [backface-visibility:hidden] group-hover:border-accent-secondary group-hover:shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.33)]">
          <WindowChrome filename={exp.filename} />
          <div className="flex flex-1 flex-col items-center justify-center gap-2 p-6 text-center">
            <h3 className="text-lg font-semibold text-text">{exp.position}</h3>
            <p className="font-mono text-sm text-text-secondary">
              @ {exp.company}
            </p>
            <p className="max-w-[15rem] border-l-2 border-accent pl-3 text-left text-sm font-medium leading-snug text-accent">
              {exp.impact}
            </p>
            <p className="font-mono text-xs italic text-text-subtle">
              {exp.dates}
            </p>
            <span className="mt-4 flex items-center gap-1.5 font-mono text-[11px] text-text-faint group-hover:text-text-subtle">
              <RotateCcw size={11} />
              click to view details
            </span>
          </div>
        </div>

        {/* BACK */}
        <div className="absolute inset-0 flex flex-col overflow-hidden rounded-lg border border-accent-secondary bg-surface/95 shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.33)] backdrop-blur [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <WindowChrome filename={exp.filename} />
          <div className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {exp.bullets.map((b, i) => (
                <li
                  key={i}
                  className="flex gap-2 text-[13px] leading-relaxed text-text-muted"
                >
                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </button>
  );
}

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-6xl py-16">
      <div className="px-6 md:px-12">
        <h1 className="mb-1 text-4xl font-semibold text-text">
          // Leadership &amp; Experience
        </h1>
        <p className="mb-8 font-mono text-[11px] text-text-faint md:hidden">
          swipe to see more →
        </p>
        <p className="hidden md:mb-10 md:block" />
      </div>

      <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 md:grid md:grid-cols-3 md:gap-6 md:overflow-visible md:px-12 md:pb-0">
        {EXPERIENCES.map((exp) => (
          <div
            key={exp.filename}
            className="w-[85%] max-w-xs shrink-0 snap-center md:w-auto md:max-w-none md:shrink"
          >
            <ExperienceFlipCard exp={exp} />
          </div>
        ))}
      </div>
    </div>
  );
}
