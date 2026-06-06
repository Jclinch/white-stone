"use client";

import { ArrowLeftRight, WalletCards } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[817px] items-center justify-center overflow-hidden px-5 pt-[67px] text-white sm:min-h-[487px] lg:min-h-screen"
    >
      <Image
        src="/hero.jpg"
        alt="Global payments map"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[58%_50%] sm:object-center"
      />
      <div className="absolute inset-0 bg-[#07182d]/55 sm:bg-[#07182d]/42" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(12,34,58,0.08),rgba(7,24,45,0.42)_68%,rgba(7,24,45,0.82))]" />

      <div className="absolute left-[9.7%] top-[23.2%] z-10 w-[178px] rounded-xl border border-white/10 bg-[#10243c]/58 p-4 shadow-2xl backdrop-blur-md sm:left-[10.8%] sm:top-[15.5%] sm:w-[132px] sm:rounded-md sm:p-3 lg:w-[158px]">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#1c3f71]/70 text-[#76a8ff] sm:h-7 sm:w-7 sm:rounded-md">
            <ArrowLeftRight size={15} />
          </span>
          <span className="text-[11px] font-bold uppercase text-[#8ea2ba] sm:text-[7px]">
            X-Border Settlement
          </span>
        </div>
        <p className="mt-2 pl-12 text-[13px] font-extrabold text-white sm:mt-1 sm:pl-10 sm:text-[9px]">
          USD → BTC
        </p>
      </div>

      <div className="absolute bottom-[15.7%] right-6 z-10 w-[151px] rounded-xl border border-white/10 bg-[#10243c]/54 p-5 shadow-2xl backdrop-blur-md sm:bottom-[21.8%] sm:right-[10.9%] sm:w-[100px] sm:rounded-md sm:p-3 lg:w-[118px]">
        <div className="flex items-center justify-between gap-2">
          <WalletCards size={22} className="text-[#75a8ff] sm:h-3.5 sm:w-3.5" />
          <span className="bg-[#1d4378]/70 px-3 py-1 text-[9px] font-bold uppercase text-[#b6c8df] sm:px-2 sm:text-[6px]">
            Secure
          </span>
        </div>
        <p className="mt-5 text-[11px] font-medium text-[#8fa0b6] sm:mt-3 sm:text-[7px]">
          Treasury Balance
        </p>
        <p className="mt-1 whitespace-nowrap text-[16px] font-extrabold text-[#aeb9c8] sm:text-[10px] lg:text-[12px]">
          $4,281,000.00
        </p>
      </div>

      <div className="relative z-10 mx-auto hidden w-full max-w-4xl text-center sm:block">
        <h1 className="mx-auto max-w-[760px] text-[36px] font-extrabold leading-[0.98] tracking-normal text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.45)] lg:text-[42px]">
          Powering the Future of Global Payments and Embedded Finance
        </h1>
        <p className="mt-7 text-[10px] font-semibold text-white">
          Secure. Compliant. Future-Ready.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="inline-flex h-8 min-w-28 items-center justify-center border border-[#7fa5ff] bg-[#2f6df6] px-5 text-[10px] font-bold text-white transition hover:bg-[#255bd0]"
          >
            Get Started
          </a>
          <a
            href="#services"
            className="inline-flex h-8 min-w-28 items-center justify-center border border-white bg-[#06172a]/30 px-5 text-[10px] font-bold text-white transition hover:bg-white hover:text-[#0b1c32]"
          >
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
}
