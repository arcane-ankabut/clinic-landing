import Link from "next/link";

const nav = [
  { href: "#services", label: "Направления" },
  { href: "#doctors", label: "Врачи" },
  { href: "#faq", label: "Вопросы" },
  { href: "#contacts", label: "Контакты" },
];

export function Header() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-4 md:h-[72px] md:px-8">
        <Link href="/" className="text-lg font-extrabold tracking-tight">
          Оркен
        </Link>
        <nav className="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-ink"
            >
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#contacts"
          className="rounded-full bg-accent px-5 py-2.5 text-sm font-semibold text-on-accent transition hover:opacity-90 active:scale-[0.98]"
        >
          Записаться на приём
        </a>
      </div>
    </header>
  );
}
