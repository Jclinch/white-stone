"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const aboutItems = [
  {
    title: "U.S. regulatory obligations (AML, KYC, BSA)",
    img: "/images/compliance.jpg",
  },
  {
    title: "Corporate treasury and settlement needs",
    img: "/images/treasury.jpg",
  },
  {
    title: "MSB-Bank partnerships, including FBO accounts",
    img: "/images/fbo.jpg",
  },
  {
    title: "Integration of crypto-to-fiat settlement layers",
    img: "/images/crypto.avif",
  },
];

export default function About() {
  return (
    <section id="about" className="bg-[#f7f9fd] px-5 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.35 }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#2f6df6]">
            About Us
          </p>
          <h2 className="mx-auto mt-3 max-w-[340px] text-[24px] font-medium leading-[1.08] text-black sm:max-w-3xl sm:text-[38px]">
            Trusted Infrastructure for Global Payments
          </h2>
          <p className="mx-auto mt-6 max-w-[690px] text-[12px] leading-6 text-[#405066] sm:text-[13px]">
            White Stone Corp is a U.S.-registered Money Services Business (MSB),
            founded in Montana and registered with FinCEN (Financial Crimes
            Enforcement Network). We specialize in cross-border payments,
            digital asset settlements, and B2B treasury solutions. Partnering
            with banks, fintechs, and corporates, we deliver
            regulatory-compliant FBO (For Benefit Of) account structures,
            fiat–crypto payment rails, and global payout capabilities. Our core
            expertise lies in building compliant payment infrastructure that
            supports seamless, secure, and scalable financial operations.
          </p>
        </motion.div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {aboutItems.map((item, index) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: index * 0.06 }}
              viewport={{ once: true, amount: 0.25 }}
              className="border border-[#e0e6ef] bg-white px-6 pb-7 pt-4 text-center"
            >
              <div className="mx-auto mb-5 flex h-7 w-7 items-center justify-center rounded-md bg-[#e9f0ff]">
                <span className="h-2 w-2 rounded-full bg-[#2f6df6]" />
              </div>
              <div className="relative h-24 w-full overflow-hidden bg-[#dfe6f1]">
                <Image
                  src={item.img}
                  alt={item.title}
                  fill
                  sizes="(min-width: 1024px) 260px, (min-width: 640px) 45vw, 90vw"
                  className="object-cover"
                />
              </div>
              <h3 className="mx-auto mt-5 max-w-[220px] text-[15px] font-medium leading-5 text-black">
                {item.title}
              </h3>
            </motion.article>
          ))}
        </div>

        <p className="mx-auto mt-10 max-w-xl text-center text-[11px] leading-5 text-[#5e6b7f]">
          Our leadership team brings decades of fintech and compliance
          expertise, ensuring operational excellence and regulatory confidence.
        </p>
      </div>
    </section>
  );
}
