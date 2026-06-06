"use client";

import { X } from "lucide-react";
import { useEffect, useMemo, useRef } from "react";

export type PolicyId = "privacy" | "terms" | "aml" | "cookies" | "disclaimer";

type PolicySection = {
  heading: string;
  body?: string;
  items?: string[];
};

type Policy = {
  id: PolicyId;
  label: string;
  kicker: string;
  title: string;
  intro: string;
  sections: PolicySection[];
};

const contactEmail = "compliance@whitestonecorp.xyz";
const registeredOffice =
  "1001 S Main St, Suite 500, Kalispell, MT 59901";
const lastUpdated = "June 6, 2026";

const policies: Policy[] = [
  {
    id: "privacy",
    label: "Privacy Policy",
    kicker: "Privacy",
    title: "Privacy Policy",
    intro:
      "This Privacy Policy explains how Whitestone Corp collects, uses, shares, protects, and retains information in connection with our website, onboarding, compliance review, payment infrastructure, treasury, settlement, and related business services.",
    sections: [
      {
        heading: "Information We Collect",
        items: [
          "Business contact information, including names, company names, titles, email addresses, phone numbers, and business addresses.",
          "KYC, onboarding, and compliance information, including identity documents, beneficial ownership information, tax or registration details, sanctions screening information, and risk review materials.",
          "Transaction and service information, including payment instructions, settlement details, FBO account-related information, counterparties, fiat and digital asset settlement records, and service communications.",
          "Website and device information, including IP address, browser type, pages viewed, referring pages, approximate location, timestamps, and cookie or similar technology data.",
        ],
      },
      {
        heading: "How We Use Information",
        items: [
          "To evaluate, onboard, verify, and support clients, counterparties, vendors, and business partners.",
          "To provide cross-border payment, settlement, treasury, compliance, and related services.",
          "To maintain AML, KYC, BSA, OFAC sanctions screening, fraud prevention, transaction monitoring, reporting, and recordkeeping controls.",
          "To communicate about services, respond to inquiries, improve website performance, secure our systems, and enforce our agreements.",
        ],
      },
      {
        heading: "How We Share Information",
        body:
          "Whitestone Corp may share information with banking partners, payment processors, fintech partners, compliance vendors, professional advisers, technology providers, regulators, law enforcement, courts, or other parties when required or appropriate for services, legal obligations, security, due diligence, audits, or enforcement.",
      },
      {
        heading: "Retention and Security",
        body:
          "We retain information for as long as needed to provide services, satisfy legal and compliance obligations, resolve disputes, maintain business records, and enforce agreements. We use administrative, technical, and organizational safeguards designed to protect personal and business information, but no system can be guaranteed to be completely secure.",
      },
      {
        heading: "Your Choices",
        body:
          "You may contact us to request access, correction, deletion, or restriction of information where applicable law provides those rights. Some information may be retained where required for AML, regulatory, security, audit, tax, dispute, or business recordkeeping purposes.",
      },
      {
        heading: "Minors and International Processing",
        body:
          "Our website and services are intended for business users and are not directed to children. Information may be processed in the United States and other jurisdictions where we, our vendors, or our partners operate.",
      },
      {
        heading: "Contact",
        body:
          `Questions about this Privacy Policy may be sent to ${contactEmail}. Registered Office: ${registeredOffice}.`,
      },
    ],
  },
  {
    id: "terms",
    label: "Terms of Service",
    kicker: "Terms",
    title: "Terms of Service",
    intro:
      "These Terms of Service govern access to and use of the Whitestone Corp website and any discussions, materials, onboarding workflows, or service information made available through it. By using the website, you agree to these Terms.",
    sections: [
      {
        heading: "Business Use and Eligibility",
        body:
          "The website is intended for business users, financial institutions, fintechs, corporates, crypto businesses, and other prospective commercial partners. Services are subject to due diligence, compliance review, partner approval, contractual documentation, and applicable law.",
      },
      {
        heading: "Acceptable Use",
        items: [
          "Do not use the website or services for unlawful, fraudulent, deceptive, abusive, sanctioned, or prohibited activity.",
          "Do not attempt to bypass security, interfere with the website, misuse content, scrape data without permission, or misrepresent your identity, authority, business, or transaction purpose.",
          "Do not submit information that is false, incomplete, misleading, or provided without authorization.",
        ],
      },
      {
        heading: "Services, Partners, and Availability",
        body:
          "Whitestone Corp may provide or coordinate payment infrastructure, treasury, settlement, compliance, FBO account-related, and related business services through banking partners, technology vendors, liquidity providers, and other third parties. Service availability may vary by jurisdiction, risk profile, partner requirements, market conditions, and regulatory constraints.",
      },
      {
        heading: "Incorporated Policies",
        body:
          "The AML Policy, Cookie Policy, Privacy Policy, and Legal Disclaimer are incorporated into these Terms by reference. The footer links provide direct access to each policy in this modal.",
      },
      {
        heading: "Intellectual Property",
        body:
          "The website, brand assets, text, graphics, design, and other content are owned by or licensed to Whitestone Corp and may not be copied, modified, distributed, or used commercially without written permission.",
      },
      {
        heading: "Disclaimers and Limitation of Liability",
        body:
          "The website is provided on an as-is and as-available basis. Whitestone Corp does not guarantee uninterrupted access, error-free content, business outcomes, regulatory approvals, settlement timing, exchange rates, or third-party performance. To the maximum extent permitted by law, Whitestone Corp disclaims indirect, incidental, consequential, special, punitive, or lost-profit damages.",
      },
      {
        heading: "Indemnity, Suspension, and Termination",
        body:
          "You agree to indemnify Whitestone Corp from claims arising from your misuse of the website, violation of these Terms, unlawful activity, or inaccurate information. Whitestone Corp may restrict, suspend, refuse, or terminate access where appropriate for legal, compliance, security, partner, or business reasons.",
      },
      {
        heading: "Governing Law and Contact",
        body:
          `These Terms are governed by the laws of Montana and applicable United States federal law, without regard to conflict of law principles. Contact: ${contactEmail}. Registered Office: ${registeredOffice}.`,
      },
    ],
  },
  {
    id: "aml",
    label: "AML Policy",
    kicker: "Compliance",
    title: "AML Policy",
    intro:
      "Whitestone Corp maintains a risk-based compliance approach designed to support AML, KYC, BSA, sanctions screening, transaction monitoring, reporting, and recordkeeping obligations relevant to a U.S.-registered Money Services Business and related payment infrastructure activities.",
    sections: [
      {
        heading: "Risk-Based Program",
        body:
          "Our AML framework is designed around the nature, size, geography, customer base, transaction types, digital asset exposure, banking relationships, and risk profile of our business. Controls may be updated as products, partners, regulations, and risks evolve.",
      },
      {
        heading: "Customer Due Diligence",
        items: [
          "Collect and verify business, identity, ownership, control, and authorization information before onboarding where applicable.",
          "Review customer purpose, expected activity, source of funds, transaction corridors, counterparties, jurisdictions, and service needs.",
          "Apply enhanced due diligence for higher-risk customers, activities, geographies, transaction patterns, or digital asset settlement use cases.",
        ],
      },
      {
        heading: "Sanctions Screening and Prohibited Activity",
        body:
          "Whitestone Corp may screen customers, beneficial owners, counterparties, transactions, and relevant parties against OFAC, sanctions, watchlist, politically exposed person, adverse media, and other risk data sources. We prohibit use of our services for sanctions evasion, money laundering, terrorist financing, fraud, market abuse, human trafficking, illegal gambling, ransomware, scams, or other unlawful activity.",
      },
      {
        heading: "Transaction Monitoring and Reporting",
        body:
          "We may monitor transactions for unusual or suspicious patterns, including velocity, structuring, inconsistent business purpose, high-risk jurisdictions, unusual fiat or digital asset flows, and other risk indicators. Where required or appropriate, matters may be escalated, investigated, reported, rejected, delayed, frozen, or terminated.",
      },
      {
        heading: "Records, Training, and Review",
        body:
          "Whitestone Corp maintains compliance records in line with applicable requirements and business needs. Relevant personnel and service providers may receive compliance training, and the AML program may be reviewed, tested, or updated periodically.",
      },
      {
        heading: "Right to Refuse or Exit",
        body:
          "Whitestone Corp may refuse onboarding, decline transactions, request additional information, restrict access, suspend activity, or terminate a relationship for legal, AML, sanctions, fraud, partner, operational, or reputational risk reasons.",
      },
      {
        heading: "Regulatory References",
        body:
          "This policy is informed by U.S. MSB and AML expectations, including guidance from FinCEN and the IRS. It is a public summary and does not describe all internal compliance procedures.",
      },
    ],
  },
  {
    id: "cookies",
    label: "Cookie Policy",
    kicker: "Cookies",
    title: "Cookie Policy",
    intro:
      "This Cookie Policy explains how Whitestone Corp may use cookies and similar technologies on the website. The current website may use minimal cookies unless analytics, security, marketing, or third-party tools are added.",
    sections: [
      {
        heading: "What Cookies Are",
        body:
          "Cookies are small files or similar technologies placed on a browser or device to support website functionality, remember preferences, measure performance, and help protect the website.",
      },
      {
        heading: "Types of Cookies We May Use",
        items: [
          "Essential cookies needed for website operation, security, navigation, and session integrity.",
          "Analytics and performance cookies that help us understand page usage, traffic sources, browser behavior, and technical performance.",
          "Preference cookies that remember display, interaction, or other user choices.",
          "Security cookies and similar tools used to detect abuse, prevent fraud, and protect systems.",
        ],
      },
      {
        heading: "Third-Party Tools",
        body:
          "If we add analytics, embedded content, hosting, security, or marketing tools, those providers may set their own cookies or similar technologies subject to their own policies.",
      },
      {
        heading: "Your Choices",
        body:
          "Most browsers allow you to block, delete, or limit cookies. Blocking some cookies may affect website functionality, security, or performance. Where required, we may provide additional consent or preference controls.",
      },
      {
        heading: "Contact",
        body:
          `Questions about cookies may be sent to ${contactEmail}.`,
      },
    ],
  },
  {
    id: "disclaimer",
    label: "Legal Disclaimer",
    kicker: "Disclaimer",
    title: "Legal Disclaimer",
    intro:
      "This Legal Disclaimer applies to the Whitestone Corp website, public materials, and general service descriptions. It does not replace written agreements, regulatory disclosures, or individualized professional advice.",
    sections: [
      {
        heading: "Informational Content Only",
        body:
          "Website content is provided for general informational purposes. It is not legal, tax, accounting, investment, financial, banking, compliance, regulatory, or other professional advice.",
      },
      {
        heading: "No Offer or Guarantee",
        body:
          "Nothing on the website is an offer, solicitation, guarantee, approval, or commitment to provide services. Any services are subject to due diligence, compliance review, eligibility, partner approval, contract terms, and applicable law.",
      },
      {
        heading: "MSB Registration",
        body:
          "References to MSB registration, FinCEN, BSA, AML, KYC, OFAC, or compliance controls are informational. MSB registration is not a government endorsement, certification of legitimacy, bank charter, deposit insurance, or approval of any specific product or service.",
      },
      {
        heading: "Crypto, FX, and Payment Risks",
        body:
          "Digital asset settlement, foreign exchange, treasury, and cross-border payment activities may involve operational, liquidity, counterparty, legal, regulatory, cybersecurity, network, price volatility, settlement, and other risks.",
      },
      {
        heading: "Third Parties and Jurisdictions",
        body:
          "Whitestone Corp may rely on banks, payment networks, vendors, liquidity providers, compliance tools, and other third parties. Availability, timing, terms, and requirements may differ by jurisdiction, partner, risk profile, and transaction type.",
      },
      {
        heading: "Contact",
        body:
          `Questions about this disclaimer may be sent to ${contactEmail}. Registered Office: ${registeredOffice}.`,
      },
    ],
  },
];

type PolicyModalProps = {
  open: boolean;
  activePolicy: PolicyId;
  onSelectPolicy: (policy: PolicyId) => void;
  onClose: () => void;
};

export default function PolicyModal({
  open,
  activePolicy,
  onSelectPolicy,
  onClose,
}: PolicyModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const active = useMemo(
    () => policies.find((policy) => policy.id === activePolicy) ?? policies[0],
    [activePolicy]
  );

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#07182d]/75 px-4 py-6 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="policy-modal-title"
        className="flex max-h-[88vh] w-full max-w-5xl flex-col overflow-hidden border border-[#1e3551] bg-[#f7f9fd] text-[#07182d] shadow-2xl"
      >
        <header className="flex items-start justify-between gap-4 bg-[#08182c] px-5 py-5 text-white sm:px-7">
          <div>
            <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#5ca0ff]">
              Whitestone Corp Policies
            </p>
            <h2
              id="policy-modal-title"
              className="mt-2 text-2xl font-semibold leading-tight sm:text-3xl"
            >
              {active.title}
            </h2>
            <p className="mt-2 text-[11px] text-[#aeb9c8]">
              Last updated: {lastUpdated}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            aria-label="Close policy modal"
            onClick={onClose}
            className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 bg-white/5 text-white transition hover:bg-white/15"
          >
            <X size={18} />
          </button>
        </header>

        <div
          role="tablist"
          aria-label="Policy documents"
          className="flex min-h-[72px] items-center gap-2 overflow-x-auto border-b border-[#dce5f3] bg-white px-4 py-4 sm:min-h-[82px] sm:px-7 sm:py-5"
        >
          {policies.map((policy) => {
            const selected = policy.id === active.id;

            return (
              <button
                key={policy.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => onSelectPolicy(policy.id)}
                className={`flex min-h-10 shrink-0 items-center border px-4 py-3 text-[11px] font-bold leading-none transition sm:min-h-11 sm:px-5 ${
                  selected
                    ? "border-[#2f6df6] bg-[#2f6df6] text-white"
                    : "border-[#dce5f3] bg-[#f7f9fd] text-[#4a596d] hover:border-[#7fa5ff] hover:text-[#07182d]"
                }`}
              >
                {policy.label}
              </button>
            );
          })}
        </div>

        <article className="overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
          <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-[#2f6df6]">
            {active.kicker}
          </p>
          <p className="mt-4 max-w-3xl text-sm leading-6 text-[#405066]">
            {active.intro}
          </p>

          <div className="mt-7 grid gap-5">
            {active.sections.map((section) => (
              <section
                key={section.heading}
                className="border border-[#dce5f3] bg-white p-5"
              >
                <h3 className="text-base font-semibold text-black">
                  {section.heading}
                </h3>
                {section.body ? (
                  <p className="mt-3 text-sm leading-6 text-[#405066]">
                    {section.body}
                  </p>
                ) : null}
                {section.items ? (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-[#405066]">
                    {section.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}
          </div>

          <div className="mt-7 border border-[#1e3551] bg-[#0b1c32] p-5 text-white">
            <p className="text-sm font-semibold">Important notice</p>
            <p className="mt-2 text-xs leading-5 text-[#c8d4e3]">
              These policies are public summaries for website and business
              intake purposes. They should be reviewed by qualified counsel
              before publication or reliance for any specific legal,
              regulatory, tax, banking, payment, or digital asset matter.
            </p>
          </div>
        </article>
      </section>
    </div>
  );
}
