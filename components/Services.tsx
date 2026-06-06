"use client";

import { motion } from "framer-motion";
import { CircleCheck } from "lucide-react";

const services = [
  {
    title: "MSB-Bank Partnership Enablement",
    desc: [
      "FBO account setup and management",
      "Corporate onboarding & due diligence support",
      "Compliance reporting and oversight",
    ],
  },
  {
    title: "Cross-Border Payment Solutions",
    desc: [
      "International wire transfers",
      "Local payout networks in key regions",
      "FX conversion with competitive rates",
    ],
  },
  {
    title: "Crypto Settlement Layer",
    desc: [
      "Convert crypto-to-fiat securely",
      "On/Off-ramp solutions for corporates",
      "Treasury crypto settlement and reconciliation",
    ],
  },
  {
    title: "Compliance & Risk Management",
    desc: [
      "KYC/AML/BSA compliance frameworks",
      "Transaction monitoring and reporting",
      "Licensing advisory and ongoing governance",
    ],
  },
];

export default function Services() {
  return (
    <section id="services" className="bg-[#edf3ff] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl text-center">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#2f6df6]">
          Services
        </p>
        <h2 className="mx-auto mt-3 max-w-[340px] text-[24px] font-medium leading-[1.12] text-black sm:max-w-4xl sm:text-[38px]">
          End-to-End Solutions for Banks, Fintechs & Enterprises.
        </h2>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              viewport={{ once: true, amount: 0.25 }}
              className="min-h-[235px] border border-[#dce5f3] bg-white p-6 text-left"
            >
              <h3 className="text-[14px] font-medium leading-5 text-black">
                {service.title}
              </h3>
              <ul className="mt-6 space-y-4">
                {service.desc.map((point) => (
                  <li
                    key={point}
                    className="flex gap-3 text-[11px] leading-5 text-[#4a596d]"
                  >
                    <CircleCheck
                      size={13}
                      strokeWidth={1.9}
                      className="mt-0.5 shrink-0 text-[#2f6df6]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
