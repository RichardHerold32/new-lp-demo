import Image from "next/image";
import type { ReactNode } from "react";
import { eyebrow } from "@/lib/ui";

function Venn() {
  return (
    <span className="relative block h-[22px] w-[35px]">
      {["left-0", "left-2", "left-4"].map((left) => (
        <i
          key={left}
          className={`absolute top-0.5 size-[18px] rounded-full border-2 border-current ${left}`}
        />
      ))}
    </span>
  );
}

type Row = "top" | "middle" | "bottom";

// Three rows of two items around the emblem; `tone` is the icon chip's background and icon colour.
const ITEMS: {
  title: string;
  text: string;
  tone: string;
  icon: ReactNode;
  side: "left" | "right";
  row: Row;
  order: string;
}[] = [
  {
    title: "Learning That Inspires",
    text: "Up to 100 hours of enriching learning beyond the curriculum.",
    tone: "bg-[#e4dffc] text-[#7b68ee]",
    icon: <i className="fa-solid fa-book-open" />,
    side: "left",
    row: "top",
    order: "max-lg:order-1",
  },
  {
    title: "AI, Innovation & Robotics",
    text: "100+ hands-on projects that build creativity and problem-solving skills.",
    tone: "bg-[#ffeedd] text-[#f2664b]",
    icon: <i className="fa-solid fa-robot" />,
    side: "right",
    row: "top",
    order: "max-lg:order-2",
  },
  {
    title: "Life Skills & Wellbeing",
    text: "30+ hours building self-awareness, resilience and confidence.",
    tone: "bg-[#f8e9c4] text-[#e0b040]",
    icon: <i className="fa-solid fa-heart" />,
    side: "left",
    row: "middle",
    order: "max-lg:order-3",
  },
  {
    title: "Entrepreneurship & Financial Literacy",
    text: "30+ hours building entrepreneurial and financial skills.",
    tone: "bg-[#f0e4e4] text-[#c0616b]",
    icon: <i className="fa-regular fa-lightbulb" />,
    side: "right",
    row: "middle",
    order: "max-lg:order-4",
  },
  {
    title: "Sports & the Arts",
    text: "Up to 2 hours daily to explore, create and thrive.",
    tone: "bg-[#d9e5f0] text-[#3f7fbf]",
    icon: <Venn />,
    side: "left",
    row: "bottom",
    order: "max-lg:order-5",
  },
  {
    title: "Global Exposure & Career Readiness",
    text: "Exposure to 400+ career pathways from EY to Grade 12.",
    tone: "bg-[#f0daf5] text-[#b44fd0]",
    icon: <i className="fa-solid fa-earth-americas" />,
    side: "right",
    row: "bottom",
    order: "max-lg:order-6",
  },
];

const rowStart: Record<Row, string> = {
  top: "lg:row-start-1",
  middle: "lg:row-start-2",
  bottom: "lg:row-start-3",
};

// Vertical centre of each row's icon inside the three equal-height rows.
const iconTop: Record<Row, string> = {
  top: "top-[calc(16.667%+20px)]",
  middle: "top-1/2",
  bottom: "top-[calc(83.333%+20px)]",
};

const dash = "absolute border-dashed border-navy";

// Icon chips spin a full turn about their vertical axis on hover; still for visitors who prefer reduced motion.
const flip = "transition-transform duration-700 ease-[cubic-bezier(.4,0,.2,1)] motion-reduce:transition-none";

export default function Experience() {
  return (
    <section
      id="experience"
      className="w-full overflow-hidden bg-cream p-[30px] max-lg:px-5 max-lg:py-[55px] max-[480.02px]:px-[15px] max-[480.02px]:py-[45px]"
    >
      <div className="mx-auto w-full max-w-[1200px]">
        <div className="mx-auto max-w-[950px] text-center max-lg:mb-[35px]">
          <div className={eyebrow}>THE DPS EXPERIENCE</div>
          <p className="reveal reveal-1 mx-auto max-w-[900px] text-[17px] leading-[1.6] text-muted lg:text-[20px] lg:leading-[1.55]">
            At DPS, learning goes beyond the classroom. Every experience is designed to help
            children build knowledge, discover their strengths and develop the confidence to
            navigate an evolving world.
          </p>
        </div>

        {/* --icon: chip size; --top-x / --mid-x: chip distance from the centre line; --mid-gap: middle-row text inset. */}
        <div className="relative flex flex-col gap-5 [--icon:92px] [--mid-gap:78px] [--mid-x:163px] [--top-x:85px] lg:mt-6 lg:grid lg:grid-cols-[minmax(0,1fr)_400px_minmax(0,1fr)] lg:grid-rows-[repeat(3,minmax(190px,1fr))] lg:items-center lg:max-[1100.02px]:grid-cols-[minmax(0,1fr)_340px_minmax(0,1fr)] lg:max-[1100.02px]:[--icon:76px] lg:max-[1100.02px]:[--mid-gap:66px] lg:max-[1100.02px]:[--mid-x:140px] lg:max-[1100.02px]:[--top-x:72px]">
          {ITEMS.map((item) => (
            <article
              key={item.title}
              className={`group relative z-[3] flex max-lg:w-full max-lg:items-center max-lg:justify-between max-lg:gap-4 max-lg:rounded-[18px] max-lg:bg-white max-lg:px-[22px] max-lg:py-5 max-lg:shadow-[0_10px_28px_rgb(12_46_24/0.08)] ${rowStart[item.row]} ${item.order} ${
                item.side === "left"
                  ? `lg:col-start-1 lg:justify-end lg:text-right ${item.row === "middle" ? "lg:pr-[var(--mid-gap)]" : ""}`
                  : `lg:col-start-3 ${item.row === "middle" ? "lg:pl-[var(--mid-gap)]" : ""}`
              }`}
            >
              {/* Hovering the card spins its icon chip like a coin (a full turn about the vertical axis). */}
              <div
                className={`flex size-14 flex-none items-center justify-center rounded-full text-[19px] ${flip} group-hover:rotate-y-360 lg:hidden ${item.tone} ${
                  item.side === "left" ? "order-2" : ""
                }`}
              >
                {item.icon}
              </div>
              <div className="reveal max-lg:flex-1 lg:max-w-[370px]">
                <h3 className="mb-2.5 font-heading text-[20px] font-bold leading-[1.3] tracking-[-0.005em] text-navy lg:text-[19px]">
                  {item.title}
                </h3>
                <p className="text-[16px] leading-[1.6] text-muted lg:text-[17px] lg:leading-[28px]">{item.text}</p>
              </div>
            </article>
          ))}

          <div className="relative max-lg:order-0 max-lg:flex max-lg:justify-center lg:col-start-2 lg:row-span-3 lg:row-start-1 lg:h-full">
            <Image
              src="/assets/logo/dps_emblem.png"
              alt="Delhi Public School emblem"
              width={3586}
              height={4208}
              sizes="135px"
              className="h-auto w-[96px] lg:absolute lg:left-1/2 lg:top-1/2 lg:w-[135px] lg:-translate-x-1/2 lg:-translate-y-1/2 lg:max-[1100.02px]:w-[115px]"
            />
            {ITEMS.map((item) => {
              const left = item.side === "left";
              const x = item.row === "middle" ? "var(--mid-x)" : "var(--top-x)";
              return (
                <span
                  key={item.title}
                  aria-hidden="true"
                  className={`absolute size-0 max-lg:hidden ${iconTop[item.row]}`}
                  style={{ left: `calc(50% ${left ? "-" : "+"} ${x})` }}
                >
                  <span
                    className={`pointer-events-auto absolute left-0 top-0 flex size-[var(--icon)] -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full text-[32px] ${flip} hover:rotate-y-360 max-[1100.02px]:text-[26px] ${item.tone}`}
                  >
                    {item.icon}
                  </span>
                  {item.row === "middle" ? (
                    <span
                      className={`${dash} top-0 w-[37px] border-t-2 ${
                        left ? "right-[calc(var(--icon)/2)]" : "left-[calc(var(--icon)/2)]"
                      }`}
                    />
                  ) : (
                    <span
                      className={`${dash} bottom-[calc(var(--icon)/2)] h-[30px] w-[calc(var(--icon)/2)] border-t-2 ${
                        left ? "right-0 border-r-2" : "left-0 border-l-2"
                      }`}
                    />
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
