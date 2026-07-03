import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { doctors } from "@/lib/clinic";

export function Doctors() {
  return (
    <section
      id="doctors"
      className="scroll-mt-16 border-y border-line bg-surface-2 py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1400px] px-4 md:px-8">
        <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
          Врачи, которые ведут приём
        </h2>
        <p className="mt-4 max-w-[65ch] text-ink-soft">
          Категории и научные степени подтверждены документами. Каждое
          назначение проходит внутренний аудит клиники.
        </p>
        <Reveal className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4">
          {doctors.map((d) => (
            <article
              key={d.name}
              data-reveal
              className="w-[280px] shrink-0 snap-start overflow-hidden rounded-2xl border border-line bg-surface md:w-[320px]"
            >
              <Image
                src={d.photo}
                alt={`${d.name}, ${d.role.toLowerCase()}`}
                width={400}
                height={400}
                className="aspect-square w-full object-cover"
              />
              <div className="p-5">
                <h3 className="font-bold">{d.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-accent">
                  {d.role}
                </p>
                <p className="mt-2 text-sm text-ink-soft">{d.creds}</p>
              </div>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
