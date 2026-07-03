import { clinic } from "@/lib/clinic";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface-2">
      <div className="mx-auto max-w-[1400px] px-4 py-12 md:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <p className="text-lg font-extrabold tracking-tight">Оркен</p>
            <p className="mt-2 max-w-[48ch] text-sm text-ink-soft">
              {clinic.name}. {clinic.address.city}, {clinic.address.street}.
            </p>
            <p className="mt-1 text-sm text-ink-soft">{clinic.license}</p>
          </div>
          <div className="text-sm text-ink-soft md:text-right">
            <a href={clinic.phoneHref} className="font-medium text-ink">
              {clinic.phone}
            </a>
            <p className="mt-1">{clinic.hours}</p>
            <a href="#" className="mt-3 inline-block underline underline-offset-4">
              Политика конфиденциальности
            </a>
          </div>
        </div>
        <p className="mt-10 border-t border-line pt-6 text-xs text-ink-soft">
          Имеются противопоказания. Необходима консультация специалиста. Сайт
          носит информационный характер и не является публичной офертой.
        </p>
      </div>
    </footer>
  );
}
