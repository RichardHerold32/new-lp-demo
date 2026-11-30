import Image from "next/image";
import { bodyText, containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";

// Facts from the DPS Nacharam landing-page content (dpsnacharam-lps/src/content: ey.ts, cbse.ts, ss.ts, cie.ts, ciess.ts).
// `square` marks a 1:1 photo; the others are 16:9. Every photo is shown whole, never cropped.
const CURRICULA = [
  {
    title: "Early Years",
    grades: "Nursery – UKG",
    note: "Ages 3–6",
    text: "Learning through play in Nursery, LKG and UKG: quality learning, innovation, safety and well-being for every little learner.",
    image: "/assets/images/curriculum/ey.webp",
    alt: "Early Years children reading together in the library",
    square: false,
  },
  {
    title: "CBSE",
    grades: "Grades I – XII",
    // The reference states no CBSE ages; Grades I–XII span the same ages as Cambridge Grades 1–12 in cie.ts.
    note: "Ages 5–19",
    text: "Strong academics, experienced teachers, 20+ sports and future-ready skills, with MPC, BiPC, Commerce and Humanities streams in Grades XI–XII.",
    image: "/assets/images/curriculum/cbse.webp",
    alt: "CBSE students working together in class",
    square: false,
  },
  {
    title: "Cambridge International",
    grades: "Grades 1 – 12",
    note: "Ages 5–19",
    text: "A progressive pathway from Cambridge Primary to AS & A Level, developing knowledge, independence and confident thinking.",
    image: "/assets/images/curriculum/cie.webp",
    alt: "A Cambridge teacher guiding a student through her book",
    square: true,
  },
];

export default function Curriculum() {
  return (
    <section className={section} id="curricula">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Our Curricula</div>
          <h2 className={heading}>Early Years, CBSE and Cambridge International, from Nursery to Grade XII.</h2>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-5">
          {CURRICULA.map((item) => (
            <article
              key={item.title}
              className={`flex flex-col overflow-hidden rounded-[24px] border border-line bg-white shadow-[0_8px_24px_rgb(12_46_24/0.06)] transition-[transform,box-shadow] duration-300 ease-out hover:-translate-y-1 hover:shadow-card ${
                // On tablets the square photo sits beside its text in a card across both columns.
                item.square ? "md:max-lg:col-span-2 md:max-lg:flex-row" : ""
              }`}
            >
              <div
                className={`relative overflow-hidden bg-mint-100 ${
                  item.square ? "aspect-square md:max-lg:w-[300px] md:max-lg:flex-none lg:aspect-video" : "aspect-video"
                }`}
              >
                {item.square && (
                  // Desktop only: the square photo stands whole in the 16:9 frame, with a blurred copy filling the sides.
                  <Image
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="160px"
                    className="scale-125 object-cover blur-2xl max-lg:hidden"
                  />
                )}
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes={
                    item.square
                      ? "(max-width: 767px) 100vw, 300px"
                      : "(max-width: 767px) 100vw, (max-width: 991px) 50vw, 33vw"
                  }
                  className={item.square ? "object-contain" : "object-cover"}
                />
              </div>
              <div
                className={`flex flex-1 flex-col border-t-[3px] border-sun p-6 max-sm:p-5 ${
                  item.square ? "md:max-lg:justify-center md:max-lg:border-l-[3px] md:max-lg:border-t-0 md:max-lg:p-8" : ""
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-2">
                  <span className="inline-flex h-8 items-center rounded-full bg-mint-100 px-3.5 text-[13px] font-bold uppercase tracking-[0.12em] text-green">
                    {item.grades}
                  </span>
                  <span className="text-[14px] font-semibold text-muted">{item.note}</span>
                </div>
                <h3 className="reveal mt-4 font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-navy lg:text-[24px]">
                  {item.title}
                </h3>
                <p className={`reveal reveal-1 mt-2 ${bodyText}`}>{item.text}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
