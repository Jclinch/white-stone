"use client";

import { motion } from "framer-motion";

const compliancePoints = [
  "AML/KYC Standards under the Bank Secrecy Act (BSA)",
  "OFAC Sanctions Screening",
  "Transaction Monitoring & SAR Filing",
  "State-Level Money Transmitter Licensing (as applicable)",
  "FBO Account Structuring & Reporting in line with U.S. banking expectations",
];

export default function Compliance() {
  return (
    <section id="compliance" className="bg-[#0b1c32] px-5 py-20 text-white sm:py-24">
      <div className="mx-auto max-w-6xl text-center">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#5ca0ff]">
          Compliance
        </p>
        <h2 className="mx-auto mt-3 max-w-[340px] text-[24px] font-semibold leading-[1.12] text-white sm:max-w-4xl sm:text-[38px]">
          Transparency. Security. Regulatory Confidence.
        </h2>
        <p className="mx-auto mt-6 max-w-3xl text-[12px] leading-6 text-[#d7e1ef] sm:text-[13px]">
          As a FinCEN-registered MSB, White Stone Corp ensures compliance with
          U.S. regulatory frameworks and banking expectations. Our
          compliance-first approach guarantees that banks, regulators, and
          clients trust our infrastructure.
        </p>

        <div className="mx-auto mt-12 flex max-w-5xl flex-wrap justify-center gap-4">
          {compliancePoints.map((point, index) => (
            <motion.article
              key={point}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: index * 0.05 }}
              viewport={{ once: true, amount: 0.25 }}
              className={`flex min-h-20 items-center justify-center border border-[#1e3551] bg-[#10243c] px-7 py-5 ${
                index === 4 ? "w-full max-w-[670px]" : "w-full sm:w-[300px]"
              }`}
            >
              <p className="text-center text-[14px] font-semibold leading-5 text-white">
                {point}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
