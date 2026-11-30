"use client";

import { useId, useState, type ReactNode } from "react";
import { containerLg, eyebrow, section, sectionHead } from "@/lib/ui";

type Faq = { question: string; answer: ReactNode };

// From the DPS Nacharam landing pages (dpsnacharam-lps/src/content). The three Early Years questions are
// its EY_FAQ entries word for word; the other answers restate facts from cbse.ts, cie.ts and ciess.ts.
const COLUMNS: Faq[][] = [
  [
    {
      question: "Which curricula does DPS Nacharam offer?",
      answer:
        "DPS Nacharam offers Early Years (Nursery to UKG), CBSE from Grades I to XII (CBSE Affiliation No. 3630057), and Cambridge International from Grades 1 to 12, from Cambridge Primary through IGCSE to AS & A Level.",
    },
    {
      question: "What age group is eligible for Early Years admissions?",
      answer:
        "Children from 3+ years onwards can join our Early Years program, which nurtures foundational skills for lifelong learning.",
    },
    {
      question: "How can parents apply for admission?",
      answer: (
        <>
          Admission takes four steps. Enquire through the form, and a counsellor will contact you
          within one working day. Visit the campus with your child. Your child then has an
          age-appropriate interaction and assessment, as applicable to the grade. Finally, complete
          the documentation and fee formalities to confirm admission. You can also call our
          admissions team on{" "}
          <a href="tel:+917670900348" className="font-semibold text-green hover:text-navy2">
            76709 00348
          </a>
          .
        </>
      ),
    },
    {
      question: "How does DPS Nacharam ensure school readiness?",
      answer:
        "We focus on social, emotional, language, motor, and cognitive development through play-based and inquiry-driven learning.",
    },
  ],
  [
    {
      question: "What support do parents receive during Early Years?",
      answer:
        "Parents are guided through orientation programs, readiness workshops, and home-school partnership sessions to ease the transition.",
    },
    {
      question: "Does DPS Nacharam prepare students for JEE and NEET?",
      answer:
        "Yes. Students build Mathematics and Science concepts through the IIT Foundation Programme in the middle years, then move to the Integrated JEE & NEET Programme, which combines school academics with structured Aakash coaching. Both programmes are delivered on campus by specialist faculty, alongside regular school academics.",
    },
    {
      question: "How does DPS Nacharam keep students safe?",
      answer:
        "The campus has 24/7 CCTV with a control room, supervised entry and exit, and security personnel. An infirmary with an Apollo nurse provides medical care, with healthcare support from Prasad Hospitals nearby. A fleet of 120 GPS-enabled buses serves locations within approximately 15 km of the school.",
    },
    {
      question: "Is boarding available at DPS Nacharam?",
      answer:
        "Yes. DPS Nacharam offers separate residential facilities for boys from Grades V–XII and girls from Grades VI–XII, with wardens, supervised evening study, sports and recreation. Full-time and five-day boarding options are available, subject to availability.",
    },
  ],
];

export default function Faqs() {
  const baseId = useId();
  // One answer open at a time; clicking the open question closes it.
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className={section} id="faqs">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>FAQs</div>
        </div>
        {/* Each column is its own stack, so opening an answer moves only the cards below it. */}
        <div className="mt-5 grid grid-cols-2 items-start gap-4 max-sm:grid-cols-1 max-sm:gap-3">
          {COLUMNS.map((column, columnIndex) => (
            <div key={columnIndex} className="flex flex-col gap-3">
              {column.map((faq, faqIndex) => {
                const id = `${baseId}-${columnIndex}-${faqIndex}`;
                const open = openId === id;
                return (
                  <div
                    key={faq.question}
                    data-faq
                    data-open={open}
                    className={`rounded-[16px] border bg-white transition-[border-color,box-shadow] duration-300 ease-out ${
                      open
                        ? "border-green/40 shadow-[0_14px_30px_rgb(12_46_24/0.1)]"
                        : "border-line shadow-[0_6px_18px_rgb(12_46_24/0.04)] hover:border-green/30 hover:shadow-[0_10px_24px_rgb(12_46_24/0.08)]"
                    }`}
                  >
                    <h3>
                      <button
                        type="button"
                        id={`${id}-question`}
                        aria-expanded={open}
                        aria-controls={`${id}-answer`}
                        onClick={() => setOpenId(open ? null : id)}
                        className="group flex w-full items-center justify-between gap-4 rounded-[16px] px-[22px] py-[18px] text-left font-heading text-[17px] font-bold leading-[1.4] tracking-[-0.005em] text-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green/50 max-sm:px-[18px] max-sm:py-4 max-sm:text-[16px]"
                      >
                        {faq.question}
                        <span
                          aria-hidden="true"
                          className={`grid size-[30px] flex-none place-items-center rounded-full text-[13px] transition-[transform,background-color,color] duration-300 ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none ${
                            open
                              ? "rotate-45 bg-green text-white"
                              : "bg-mint-100 text-green group-hover:bg-mint-200"
                          }`}
                        >
                          <i className="fa-solid fa-plus" />
                        </span>
                      </button>
                    </h3>
                    {/* The row grows from 0fr to 1fr, which animates the height without measuring it. */}
                    <div
                      id={`${id}-answer`}
                      role="region"
                      aria-labelledby={`${id}-question`}
                      inert={!open}
                      className={`grid transition-[grid-template-rows,opacity] duration-[350ms] ease-[cubic-bezier(.22,.61,.36,1)] motion-reduce:transition-none ${
                        open ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="border-t border-line px-[22px] pb-5 pt-4 text-[16px] leading-[1.6] text-muted max-sm:px-[18px] lg:text-[17px] lg:leading-[28px]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
