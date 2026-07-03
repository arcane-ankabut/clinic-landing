import { Reveal } from "@/components/Reveal";
import { steps } from "@/lib/clinic";

export function Process() {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-24 md:px-8 md:py-32">
      <div className="md:grid md:grid-cols-12 md:gap-12">
        <div className="md:col-span-5">
          <h2 className="text-3xl font-bold tracking-tight md:sticky md:top-24 md:text-5xl">
            Как проходит приём
          </h2>
        </div>
        <Reveal className="mt-10 md:col-span-7 md:mt-0">
          <ol className="divide-y divide-line">
            {steps.map((step, i) => (
              <li
                key={step.title}
                data-reveal
                className="grid grid-cols-[auto_1fr] gap-6 py-8 first:pt-0"
              >
                <span className="pt-1 font-mono text-sm text-ink-soft">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 max-w-[58ch] text-ink-soft">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
