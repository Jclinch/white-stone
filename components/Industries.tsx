"use client";

import { motion } from "framer-motion";
import { Banknote, Bitcoin, Building2, Landmark } from "lucide-react";

const industries = [
  {
    name: "Fintechs",
    icon: Landmark,
    desc: "Seamless integration of money movement & compliance.",
  },
  {
    name: "Enterprises",
    icon: Building2,
    desc: "Corporate treasury, global payroll, and cross-border vendor payments.",
  },
  {
    name: "Banks & Correspondent Institutions",
    icon: Banknote,
    desc: "Partnering on MSB FBO accounts.",
  },
  {
    name: "Crypto Businesses",
    icon: Bitcoin,
    desc: "Fiat settlement, regulatory onboarding, and MSB licensing support.",
  },
];

export default function Industries() {
  return (
    <section id="industries" className="bg-[#f7f9fd] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#2f6df6]">
          Industries
        </p>
        <h2 className="mx-auto mt-3 max-w-[340px] text-[24px] font-medium leading-[1.12] text-black sm:max-w-4xl sm:text-[38px]">
          Custom Solutions for Regulated Ecosystems
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <motion.article
                key={industry.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                viewport={{ once: true, amount: 0.25 }}
                className="flex min-h-[170px] flex-col items-center border border-[#e0e6ef] bg-white px-6 py-8 text-center"
              >
                <div className="mb-6 flex h-9 w-9 items-center justify-center rounded-md bg-[#eef3ff] text-[#2f6df6]">
                  <Icon size={18} strokeWidth={1.7} />
                </div>
                <h3 className="text-[16px] font-medium leading-5 text-black">
                  {industry.name}
                </h3>
                <p className="mt-3 max-w-[220px] text-[11px] leading-5 text-[#5e6b7f]">
                  {industry.desc}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
