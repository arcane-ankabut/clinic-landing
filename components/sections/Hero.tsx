import { HeroVisual } from "@/components/hero/HeroVisual";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] overflow-hidden">
      <HeroVisual />
      {/* Scrim: guaranteed contrast floor for the copy at the shader's lightest frame. */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-surface via-surface/65 to-transparent"
        aria-hidden="true"
      />
      <div className="relative mx-auto flex min-h-[100dvh] max-w-[1400px] items-center px-4 md:px-8">
        <div className="max-w-2xl pt-16">
          <h1 className="text-balance text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-7xl">
            Медицина точных решений
          </h1>
          <p className="hero-enter mt-6 max-w-[52ch] text-base text-ink-soft sm:text-lg">
            Многопрофильная клиника в Алматы: экспертная диагностика, врачи с
            подтверждённой практикой и планы лечения без лишних назначений.
          </p>
          <div className="hero-enter-2 mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#contacts"
              className="rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-on-accent transition hover:opacity-90 active:scale-[0.98]"
            >
              Записаться на приём
            </a>
            <a
              href="#services"
              className="rounded-full border border-line bg-surface/60 px-7 py-3.5 text-sm font-semibold backdrop-blur-sm transition hover:border-ink-soft active:scale-[0.98]"
            >
              Направления
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
