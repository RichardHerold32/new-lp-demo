import { containerLg, section, videoFrame } from "@/lib/ui";

export default function About() {
  return (
    <section className={section} id="about">
      <div className={containerLg}>
        <div className="grid grid-cols-2 items-center gap-10 max-lg:grid-cols-1 max-lg:gap-6">
          <div>
            <h2 className="reveal mb-4 font-heading text-[32px] font-bold leading-[1.06] tracking-[-0.03em] text-navy lg:text-[52px]">
              Delhi Public School, Nacharam
            </h2>
            <p className="reveal reveal-1 text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]">
              At Meru, we inspire students to dream big and achieve even bigger. With cutting edge
              academic programs and a vibrant co curricular landscape, we create an environment
              that encourages critical thinking, confident leadership, and holistic growth.
            </p>
            <p className="reveal reveal-2 text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]">
              Through our personalized approach to education in both the CBSE and Cambridge
              curricula, along with our innovative M CLAP program focusing on entrepreneurship,
              communication, life skills, sustainability, and career readiness, Meru International
              School lays the foundation for a bright future.
            </p>
          </div>
          <div className="overflow-hidden rounded-2xl bg-black shadow-[0_14px_35px_rgb(12_46_24/0.1)]">
            <iframe
              src="https://www.youtube.com/embed/GjS-n4b9OLs"
              title="Delhi Public School, Nacharam"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className={videoFrame}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
