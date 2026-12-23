import React from "react";
import SkillFiles from "@/components/SkillFiles";

type EditorWindowProps = {
  filename: string;
  children: React.ReactNode;
};

function EditorWindow({ filename, children }: EditorWindowProps) {
  return (
    <div className="overflow-hidden rounded-lg border border-border bg-surface/80 backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-accent-secondary hover:shadow-[0_8px_30px_-8px_rgb(var(--shadow-glow)/0.33)]">
      <div className="flex items-center gap-1.5 border-b border-border px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#E2857A]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#E5C77A]/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#8FE3C0]/70" />
        <span className="ml-3 font-mono text-xs text-text-subtle">
          {filename}
        </span>
      </div>
      <div className="p-5 text-[15px] leading-relaxed text-text-muted">
        {children}
      </div>
    </div>
  );
}

export default function AboutPage() {
  return (
    <div className="relative flex flex-col items-center font-sans text-text">
      <main className="relative z-10 max-w-3xl px-8 py-16 md:px-16">
        <h1 className="mb-10 text-4xl font-semibold text-text">// About</h1>

        <div className="mb-16 space-y-5">
          <EditorWindow filename="intro.md">
            Welcome to my portfolio! This was my first personal project, and I
            have continued to develop and build in various domains. I aim to
            highlight my experience, skills, and the projects, along with my
            passion to foster a social impact with technology.
          </EditorWindow>

          <EditorWindow filename="what-i-do.ts">
            <ul className="space-y-2">
              <li>
                <span className="mr-2 font-mono text-text-subtle">//</span>
                Building prototype devices with
                <strong className="font-medium text-text">
                  {" "}
                  multi-purpose functions{" "}
                </strong>{" "}
                that are{" "}
                <strong className="font-medium text-text">
                  cost-effective
                </strong>{" "}
                and{" "}
                <strong className="font-medium text-text">
                  address real-life issues.
                </strong>
              </li>
              <li>
                <span className="mr-2 font-mono text-text-subtle">//</span>
                Developing{" "}
                <strong className="font-medium text-text">
                  productive and meaningful user interfaces (UI)
                </strong>{" "}
                that{" "}
                <strong className="font-medium text-text">
                  foster an engaging user experience (UX).
                </strong>
              </li>
              <li>
                <span className="mr-2 font-mono text-text-subtle">//</span>
                Learning and navigating skills in{" "}
                <strong className="font-medium text-text">
                  software engineering and fullstack development.
                </strong>
              </li>
              <li>
                <span className="mr-2 font-mono text-text-subtle">//</span>
                Advocating for{" "}
                <strong className="font-medium text-text">
                  ethics in technology
                </strong>{" "}
                and tailoring projects to{" "}
                <strong className="font-medium text-text">
                  social impact.
                </strong>
              </li>
              <li>
                <span className="mr-2 font-mono text-text-subtle">//</span>
                Exploring
                <strong className="font-medium text-text">
                  {" "}
                  emerging tech
                </strong>{" "}
                and observing how it impacts
                <strong className="font-medium text-text">
                  {" "}
                  user interaction.
                </strong>{" "}
              </li>
              <li>
                <span className="mr-2 font-mono text-text-subtle">//</span>
                Leading in roles through multiple organizations to{" "}
                <strong className="font-medium text-text">
                  facilitate, promote, advise and complete tasks
                </strong>{" "}
                that foster{" "}
                <strong className="font-medium text-text">
                  academic, professional, and personal development
                </strong>{" "}
                in engineering.
              </li>
            </ul>
          </EditorWindow>
        </div>

        <SkillFiles />
      </main>
    </div>
  );
}
