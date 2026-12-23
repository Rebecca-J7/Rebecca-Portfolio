import React from "react";
import { Paperclip, Mail, Linkedin, Github, FileText } from "lucide-react";

function ProfileFolder() {
  return (
    <div className="relative mb-12 mt-8 w-full max-w-xl md:mb-28 md:mt-16">
      {/* folder tab */}
      <div className="absolute -top-11 left-8 rounded-t-md border border-b-0 border-border bg-surface px-5 py-3">
        <span className="font-mono text-sm text-accent">profile.folder</span>
      </div>

      <div className="flex flex-col gap-6 rounded-lg border border-border bg-surface/80 p-5 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary hover:shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.33)] sm:flex-row sm:p-8">
        <div className="relative mx-auto flex h-64 w-48 shrink-0 items-center justify-center rounded border border-border bg-surface-sunken sm:mx-0 sm:h-72 sm:w-52">
          <Paperclip
            className="absolute -left-3 -top-3 -rotate-180 text-accent"
            size={32}
          />
          <img
            src="/ProfessionalPhoto.jpg"
            alt="Profile Picture"
            className="h-full w-full rounded object-cover"
          />
        </div>

        <p className="text-[15px] leading-relaxed text-text-muted">
          Computer Science undergraduate with a passion for software engineering
          and full-stack development. I enjoy building projects across web
          development, AI and machine learning, hardware, and technology for
          social impact.
          <br />
          <br />
          Driven by curiosity and continuous learning, I aspire to create
          innovative solutions that bridge the gap between ethics and
          technology, contributing to a safer and more accessible digital world.
        </p>
      </div>
    </div>
  );
}

function ContactWindow() {
  const links = [
    {
      icon: Mail,
      label: "rjennings0007@gmail.com",
      href: "mailto:rjennings0007@gmail.com",
    },
    {
      icon: Linkedin,
      label: "in/rebecca-jennings",
      href: "https://www.linkedin.com/in/rebecca-jennings-246a652a1/",
    },
    {
      icon: Github,
      label: "@Rebecca-J7",
      href: "https://github.com/Rebecca-J7/",
    },
    { icon: FileText, label: "Resume", href: "/Rebecca-Jennings-Resume.pdf" },
  ];

  return (
    <div className="mb-16 mt-0 w-full max-w-sm shrink-0 overflow-hidden rounded-lg border border-border bg-surface/80 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary hover:shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.33)] md:mb-20 md:mt-28 md:w-72">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E2857A]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5C77A]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8FE3C0]/70" />
        <span className="ml-3 font-mono text-xs text-accent">contact.ts</span>
      </div>

      <div className="space-y-1 p-3">
        {links.map((l) => (
          <a
            key={l.label}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-3 rounded-md px-2 py-2 text-sm text-text-muted transition-colors hover:bg-accent/10 hover:text-accent"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-accent/15 text-accent transition-colors group-hover:bg-accent/25">
              <l.icon size={16} />
            </span>
            {l.label}
          </a>
        ))}
      </div>
    </div>
  );
}

export default function ProfileSection() {
  return (
    <div className="mt-16 flex w-full flex-col items-center justify-center gap-8 px-6 md:flex-row md:items-start md:gap-10">
      <ProfileFolder />
      <ContactWindow />
    </div>
  );
}
