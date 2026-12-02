"use client";
import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Terminal } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "#home" },
  { href: "/about", label: "#about" },
  { href: "/experience", label: "#experience" },
  { href: "/techprojects", label: "#projects" },
];

const Header = () => {
  const pathname = usePathname();

  return (
    <header className="fixed top-0 z-50 h-14 w-full border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-lg font-semibold text-accent transition-colors hover:text-text"
        >
          <Terminal size={18} />
          Rebecca Jennings
        </Link>

        <div className="flex items-center gap-8">
          <nav className="flex flex-row gap-8">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`group relative font-mono text-sm transition-colors ${
                    isActive
                      ? "text-text"
                      : "text-text-secondary hover:text-text"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute -bottom-1 left-0 h-px bg-accent transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
