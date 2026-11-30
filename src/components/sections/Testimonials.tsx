import { containerLg, eyebrow, heading, section, sectionHead, videoFrame } from "@/lib/ui";

// The parent testimonials on the dpsnacharam.in homepage (component/Testimonial.jsx).
const VIDEOS = [
  { id: "OiXN-Q3sXWc", title: "DPS Nacharam parent testimonial 1" },
  { id: "k3KZ2Ju7Ycw", title: "DPS Nacharam parent testimonial 2" },
];

// Both videos side by side, centred; stacked on phones.
export default function Testimonials() {
  return (
    <section className={section} id="parents">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Parent Voices</div>
          <h2 className={heading}>Trusted by Families, Chosen for a Brighter Future.</h2>
        </div>
        <div className="mx-auto mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:gap-6">
          {VIDEOS.map((video) => (
            <div key={video.id} className="overflow-hidden rounded-[20px] bg-black shadow-card">
              <iframe
                src={`https://www.youtube.com/embed/${video.id}?rel=0`}
                title={video.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className={videoFrame}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
