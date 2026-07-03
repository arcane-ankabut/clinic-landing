import { clinic } from "@/lib/clinic";

export function Contact() {
  return (
    <section id="contacts" className="scroll-mt-16 bg-accent text-on-accent">
      <div className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-20 md:grid-cols-2 md:px-8 md:py-28">
        <div>
          <h2 className="text-3xl font-bold tracking-tight md:text-5xl">
            Запишитесь на приём
          </h2>
          <p className="mt-4 max-w-[46ch] text-on-accent/80">
            Позвоните или оставьте заявку администратору: подберём врача и
            время в течение десяти минут.
          </p>
        </div>
        <div className="md:justify-self-end">
          <a
            href={clinic.phoneHref}
            className="font-mono text-2xl font-medium underline-offset-8 transition hover:underline md:text-4xl"
          >
            {clinic.phone}
          </a>
          <p className="mt-4 text-sm text-on-accent/80">{clinic.hours}</p>
          <p className="mt-1 text-sm text-on-accent/80">
            {clinic.address.city}, {clinic.address.street}
          </p>
        </div>
      </div>
    </section>
  );
}
