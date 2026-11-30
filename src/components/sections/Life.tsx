import Image from "next/image";
import LifeSports from "@/components/sections/LifeSports";
import { containerLg, eyebrow, heading, intro, section, sectionHead } from "@/lib/ui";

// Photos copied from the DPS Nacharam Early Years and CBSE landing pages (dpsnacharam-lps/public/images)
// into public/assets/images/life. The sports photos in that folder are shown by LifeSports below the mosaic.
// `tile` places each photo in the mosaic: two columns on phones and tablets, four columns in three rows on desktop.
// `position` keeps the faces in view where a tile crops its photo to a wide strip.
const HALF = "(max-width: 991px) 50vw, 25vw";
const WIDE = "(max-width: 991px) 100vw, 50vw";

const PHOTOS = [
  {
    file: "sensory-play.webp",
    label: "Sensory play",
    alt: "Early Years children playing at a water table with paper lotuses and toy ducks",
    tile: "col-span-2 aspect-[16/10] lg:row-span-2",
    sizes: WIDE,
    position: "",
  },
  {
    file: "outdoor-play.webp",
    label: "Outdoor play",
    alt: "A young student dribbling a ball around cones on the school field",
    tile: "aspect-[4/3]",
    sizes: HALF,
    position: "object-[60%_50%]",
  },
  {
    file: "swim-new.webp",
    label: "Swimming pool",
    alt: "The school swimming pool with the DPS crest on its floor",
    tile: "aspect-[4/3]",
    sizes: HALF,
    position: "",
  },
  {
    file: "robotics.webp",
    label: "Robotics & innovation",
    alt: "Students building and testing robots in the robotics lab",
    tile: "col-span-2 aspect-[2/1]",
    sizes: WIDE,
    position: "object-[50%_30%]",
  },
  {
    file: "painting.webp",
    label: "Art with teachers",
    alt: "A teacher smiling beside a child who is painting",
    tile: "aspect-[4/3]",
    sizes: HALF,
    position: "object-[60%_50%]",
  },
  {
    file: "reading.webp",
    label: "Reading together",
    alt: "Children gathered around a picture book in the library",
    tile: "aspect-[4/3] lg:col-span-2",
    sizes: "50vw",
    position: "",
  },
  {
    file: "art-gallery.webp",
    label: "Art gallery",
    alt: "Students working with pastels in the school art gallery",
    tile: "col-span-2 aspect-[2/1] lg:col-span-1",
    sizes: "(max-width: 991px) 100vw, 25vw",
    position: "",
  },
];

export default function Life() {
  return (
    <section className={`${section} bg-cream`} id="life">
      <div className={containerLg}>
        <div className={sectionHead}>
          <div className={eyebrow}>Life at DPS</div>
          <h2 className={heading}>Where Learning Comes to Life</h2>
          <p className={intro}>
            From laboratories and Robotics to sports, reading and campus experiences, students have
            space to explore, participate and grow.
          </p>
        </div>
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:gap-3 lg:auto-rows-[200px] xl:auto-rows-[250px] lg:grid-cols-4 lg:gap-4">
          {PHOTOS.map((photo) => (
            <figure
              key={photo.file}
              className={`group relative overflow-hidden rounded-[20px] bg-mint-100 shadow-[0_8px_24px_rgb(12_46_24/0.08)] lg:aspect-auto ${photo.tile}`}
            >
              <Image
                src={`/assets/images/life/${photo.file}`}
                alt={photo.alt}
                fill
                sizes={photo.sizes}
                className={`object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05] ${photo.position}`}
              />
              {/* Clear over the photo, deep green only behind the label. */}
              <span
                aria-hidden="true"
                className="absolute inset-0 bg-[linear-gradient(180deg,rgb(10_46_23/0)_55%,rgb(10_46_23/0.5)_80%,rgb(10_46_23/0.85)_100%)]"
              />
              <figcaption className="absolute inset-x-0 bottom-0 p-4 font-heading text-[15px] font-bold leading-[1.2] tracking-[-0.01em] text-white sm:text-[18px] lg:p-5 lg:text-[20px]">
                {photo.label}
              </figcaption>
            </figure>
          ))}
        </div>
        <LifeSports />
      </div>
    </section>
  );
}
