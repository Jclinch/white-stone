"use client";

import { useState } from "react";
import PolicyModal, { type PolicyId } from "./PolicyModal";

export default function Footer() {
  const links: { label: string; policy: PolicyId }[] = [
    { label: "Privacy Policy", policy: "privacy" },
    { label: "Terms of Service", policy: "terms" },
    { label: "AML Policy", policy: "aml" },
    { label: "Cookie Policy", policy: "cookies" },
    { label: "Legal Disclaimer", policy: "disclaimer" },
  ];
  const [modalOpen, setModalOpen] = useState(false);
  const [activePolicy, setActivePolicy] = useState<PolicyId>("privacy");

  const openPolicy = (policy: PolicyId) => {
    setActivePolicy(policy);
    setModalOpen(true);
  };

  return (
    <>
      <footer className="bg-[#08182c] px-5 py-8 text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="h-[60px] w-[60px] shrink-0 bg-[url('/WS-logo.png')] bg-no-repeat mix-blend-screen"
                style={{
                  backgroundPosition: "50% 32%",
                  backgroundSize: "255px 255px",
                }}
              />
              <span className="text-[13px] font-bold">Whitestone Corp</span>
            </div>
            <p className="mt-3 max-w-[250px] text-[10px] leading-4 text-[#9aa8bb]">
              Building the infrastructure for compliant global payments.
            </p>
          </div>

          <div className="flex flex-col gap-5 md:items-end">
            <nav
              aria-label="Legal policies"
              className="flex flex-wrap gap-x-8 gap-y-2 text-[9px] text-[#9aa8bb]"
            >
              {links.map((link) => (
                <button
                  key={link.policy}
                  type="button"
                  onClick={() => openPolicy(link.policy)}
                  className="cursor-pointer text-left transition hover:text-white focus:outline-none focus:ring-2 focus:ring-[#5ca0ff] focus:ring-offset-2 focus:ring-offset-[#08182c]"
                >
                  {link.label}
                </button>
              ))}
            </nav>
            <p className="text-[9px] text-[#8a98ab]">
              © 2026 Whitestone Corp. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <PolicyModal
        open={modalOpen}
        activePolicy={activePolicy}
        onSelectPolicy={setActivePolicy}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
