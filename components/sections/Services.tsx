import {
  Brain,
  ClipboardText,
  Drop,
  HeartStraight,
  Scan,
} from "@phosphor-icons/react/dist/ssr";
import type { Icon } from "@phosphor-icons/react";
import { Reveal } from "@/components/Reveal";
import { services } from "@/lib/clinic";

const icons: Record<string, Icon> = {
  heart: HeartStraight,
  brain: Brain,
  drop: Drop,
  scan: Scan,
  clipboard: ClipboardText,
};

// Bento: 5 services → 5 cells (large 4-col + two stacked 2-col, then 3+3).
const cellClass = [
  "md:col-span-4 md:row-span-2 bg-[linear-gradient(135deg,var(--color-accent-soft),var(--color-surface-2))]",
  "md:col-span-2 bg-surface-2",
  "md:col-span-2 bg-surface-2",
  "md:col-span-3 bg-surface-2",
  "md:col-span-3 bg-accent text-on-accent",
];

export function Services() {
  return (
    <section
      id="services"
      className="mx-auto max-w-[1400px] scroll-mt-16 px-4 py-24 md:px-8 md:py-32"
    >
      <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-5xl">
        Направления, в которых мы сильны
      </h2>
      <Reveal className="mt-12 grid gap-4 md:grid-cols-6">
        {services.map((s, i) => {
          const IconGlyph = icons[s.icon];
          const inverted = i === services.length - 1;
          return (
            <article
              key={s.title}
              data-reveal
              className={`flex flex-col justify-between gap-10 rounded-2xl p-7 md:p-8 ${cellClass[i]}`}
            >
              <IconGlyph
                size={30}
                weight="regular"
                className={inverted ? "text-on-accent" : "text-accent"}
                aria-hidden="true"
              />
              <div>
                <h3 className="text-xl font-bold md:text-2xl">{s.title}</h3>
                <p
                  className={`mt-3 max-w-[46ch] text-sm leading-relaxed md:text-base ${
                    inverted ? "text-on-accent/80" : "text-ink-soft"
                  }`}
                >
                  {s.text}
                </p>
              </div>
            </article>
          );
        })}
      </Reveal>
    </section>
  );
}
