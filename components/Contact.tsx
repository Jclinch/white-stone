"use client";

import { motion } from "framer-motion";
import { Mail, MapPin } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="bg-[#f7f9fd] px-5 py-20 sm:py-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true, amount: 0.35 }}
        className="mx-auto max-w-4xl text-center"
      >
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#2f6df6]">
          Contact Us
        </p>
        <h2 className="mx-auto mt-3 max-w-[340px] text-[24px] font-medium leading-[1.12] text-black sm:max-w-2xl sm:text-[38px]">
          Let’s Build the Future of Payments Together.
        </h2>
        <p className="mx-auto mt-6 max-w-2xl text-[12px] leading-6 text-[#5e6b7f] sm:text-[13px]">
          Partner with White Stone Corp to unlock secure, compliant, and
          innovative money movement.
        </p>

        <a
          href="mailto:compliance@whitestonecorp.xyz"
          className="mx-auto mt-9 flex h-10 w-10 items-center justify-center rounded-md border border-[#7fa5ff] bg-[#2f6df6] text-white shadow-[0_8px_20px_rgba(47,109,246,0.25)] transition hover:bg-[#255bd0]"
          aria-label="Email White Stone Corp"
        >
          <Mail size={18} />
        </a>
        <p className="mt-8 text-[14px] font-medium text-[#07182d]">
          compliance@whitestonecorp.xyz
        </p>
        <p className="mt-8 flex items-start justify-center gap-2 text-[12px] leading-5 text-[#5e6b7f]">
          <MapPin size={13} className="mt-0.5 shrink-0 text-[#2f6df6]" />
          <span>Registered Office: 1001 S Main St, Suite 500, Kalispell, MT 59901</span>
        </p>
      </motion.div>
    </section>
  );
}
