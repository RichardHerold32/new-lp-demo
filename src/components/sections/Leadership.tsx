import Image from "next/image";
import { containerLg, eyebrow, heading, section, sectionHead } from "@/lib/ui";

const card =
  "flex min-w-0 flex-col overflow-hidden rounded-[22px] border border-line bg-white shadow-[0_14px_35px_rgb(12_46_24/0.08)]";
const photo = "h-[280px] w-full overflow-hidden bg-mint-100 max-lg:h-[220px]";
const photoImage = "block h-full w-full object-cover object-top";
const content = "flex flex-1 flex-col px-6 py-[22px] max-sm:p-5";
const kicker =
  "mb-1 text-[13px] font-bold uppercase leading-[1.5] tracking-[0.12em] text-green";
const title =
  "mb-2.5 font-heading text-[26px] font-bold leading-[1.15] tracking-[-0.02em] text-navy lg:text-[24px]";
const paragraph = "mb-2.5 text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px] last-of-type:mb-0";
const person = "mt-auto border-t border-line pt-[18px]";
const personName = "block text-[17px] font-bold text-navy";
const personRole = "mt-1 block text-[12px] font-semibold uppercase tracking-[0.12em] text-muted";

export default function Leadership() {
  return (
    <section
      className={section}
      id="leadership"
    >
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>The Leadership at Meru</div>
          <h2 className={heading}>Built on Values. Shaped for the Future.</h2>
        </div>
        <div className="mt-[22px] grid grid-cols-2 items-stretch gap-6 max-lg:gap-4 max-sm:grid-cols-1">
          <article className={card}>
            <div className={photo}>
              <Image
                src="/assets/images/founder-meghana.jpg"
                width={3708}
                height={2816}
                sizes="(max-width: 576px) 100vw, 50vw"
                alt="Ms. Meghana Gorukanti Jupally, Founder & Director, Meru International School"
                className={photoImage}
              />
            </div>
            <div className={content}>
              <div className={kicker}>Message From</div>
              <h3 className={title}>the Founder’s Desk</h3>
              <p className="mb-2.5 border-l-4 border-sun py-0.5 pl-3.5 text-[17px] font-semibold leading-[1.5] text-navy">
                “It is important to teach children how to think, not what to think.” This belief
                has shaped my journey in education and continues to guide my vision for Meru.
              </p>
              <p className={paragraph}>
                I believe education must evolve with the world. Technology can make learning more
                personalised and meaningful, but teachers bring the human connection that makes it
                matter.
              </p>
              <p className={paragraph}>
                At Meru, we strive to nurture curious, independent thinkers who question, explore,
                create and use what they learn to shape their future.
              </p>
              <div className={person}>
                <strong className={personName}>Ms. Meghana Gorukanti Jupally</strong>
                <span className={personRole}>Founder &amp; Director, Meru International School</span>
              </div>
            </div>
          </article>

          <article className={card}>
            <div className={photo}>
              <Image
                src="/assets/images/chairman-rameswar.jpg"
                width={400}
                height={421}
                sizes="(max-width: 576px) 100vw, 50vw"
                alt="Dr. Rameswar Rao Jupally, Chairman, My Home Group"
                className={photoImage}
              />
            </div>
            <div className={content}>
              <div className={kicker}>A Vision for</div>
              <h3 className={title}>A Prepared Future</h3>
              <p className={paragraph}>
                My journey has always been deeply connected to education. Growing up in Kudikilla,
                I walked 12 kilometres each day to attend school, an experience that shaped my
                belief in the transformative power of education.
              </p>
              <p className={paragraph}>
                The world of learning has evolved, but the values that shape a child must remain
                constant. At Meru, we bring together the enduring values of yesterday with the
                progressive learning approaches of today — preparing children not just for the
                future, but for a world that is constantly evolving.
              </p>
              <div className={person}>
                <strong className={personName}>Dr. Rameswar Rao Jupally</strong>
                <span className={personRole}>Chairman, My Home Group</span>
              </div>
              <div className="mt-3.5 flex items-center gap-2 rounded-[10px] bg-cream px-3 py-[9px] text-[12px] font-semibold text-muted">
                <span className="inline-block size-[7px] rounded-full bg-sun" />
                Meru International School · A My Home Group venture
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
