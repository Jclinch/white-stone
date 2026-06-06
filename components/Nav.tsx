"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Nav() {
  const links = ["About", "Services", "Industries", "Compliance", "Contact"];
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed inset-x-0 top-0 z-50 border-b border-[#aeb6c3] bg-[#c7cdd8]">
      <div className="relative mx-auto flex h-[67px] max-w-7xl items-center justify-between px-5 sm:px-6 lg:px-8">
        <a href="#hero" className="flex min-w-0 max-w-[calc(100%-56px)] items-center gap-3">
          <span
            aria-hidden="true"
            className="h-[42px] w-[42px] shrink-0 bg-[url('/WS-logo.png')] bg-no-repeat mix-blend-multiply sm:h-[60px] sm:w-[60px]"
            style={{
              backgroundPosition: "50% 32%",
              backgroundSize: "255px 255px",
            }}
          />
          <span className="min-w-0 truncate text-[24px] font-bold text-black sm:text-[20px]">
            Whitestone Corp
          </span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          <div className="flex items-center gap-9 text-[10px] font-medium text-[#26384d]">
            {links.map((link, index) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className={`transition hover:text-[#2f6df6] ${
                  index === 0 ? "text-[#2f6df6]" : ""
                }`}
              >
                {link}
              </a>
            ))}
          </div>
          <a
            href="#contact"
            className="inline-flex h-6 items-center justify-center bg-black px-4 text-[10px] font-bold text-white transition hover:bg-[#0b1c32]"
          >
            Get Started
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          className="absolute right-5 top-1/2 inline-flex h-10 w-10 shrink-0 -translate-y-1/2 items-center justify-center text-black md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="overflow-hidden border-t border-[#aeb6c3] bg-[#c7cdd8] md:hidden"
          >
            <div className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-3">
              {links.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setMenuOpen(false)}
                  className="py-2 text-sm font-semibold text-[#07182d]"
                >
                  {link}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="mt-2 inline-flex h-9 w-fit items-center justify-center bg-black px-4 text-xs font-bold text-white"
              >
                Get Started
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
