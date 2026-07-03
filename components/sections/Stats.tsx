import { Reveal } from "@/components/Reveal";
import { stats } from "@/lib/clinic";

export function Stats() {
  return (
    <section className="border-y border-line bg-surface-2">
      <Reveal className="mx-auto grid max-w-[1400px] grid-cols-2 gap-x-8 gap-y-10 px-4 py-14 md:grid-cols-4 md:px-8">
        {stats.map((s) => (
          <div key={s.label} data-reveal>
            <div className="font-mono text-3xl font-medium md:text-4xl">
              {s.value}
            </div>
            <div className="mt-2 text-sm text-ink-soft">{s.label}</div>
          </div>
        ))}
      </Reveal>
    </section>
  );
}
