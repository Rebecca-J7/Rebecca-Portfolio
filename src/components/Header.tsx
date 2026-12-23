"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Terminal, X } from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";

const NAV_ITEMS = [
  { href: "/", label: "#home" },
  { href: "/about", label: "#about" },
  { href: "/experience", label: "#experience" },
  { href: "/techprojects", label: "#projects" },
];

const Header = () => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 z-50 h-14 w-full border-b border-border bg-bg/80 backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-6xl items-center justify-between px-6 md:px-12">
        <Link
          href="/"
          className="flex items-center gap-2 font-mono text-sm font-semibold text-accent transition-colors hover:text-text sm:text-lg"
        >
          <Terminal size={18} />
          Rebecca Jennings
        </Link>

        <div className="flex items-center gap-3 md:gap-8">
          <nav
            id="primary-navigation"
            className={`${
              menuOpen ? "flex" : "hidden"
            } absolute left-0 right-0 top-full flex-col gap-1 border-b border-border bg-bg/95 p-4 shadow-[0_16px_30px_-20px_rgb(var(--shadow-glow)/0.6)] backdrop-blur-md md:static md:flex md:flex-row md:gap-8 md:border-0 md:bg-transparent md:p-0 md:shadow-none md:backdrop-blur-none`}
          >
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
                  onClick={() => setMenuOpen(false)}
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

          <button
            type="button"
            aria-label={
              menuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-border bg-surface text-text transition-colors hover:border-accent-secondary hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent md:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>

          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
