"use client";

import { useLocale } from "next-intl";
import { useRouter, usePathname } from "@/i18n/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  return (
    <select
      value={locale}
      onChange={(e) =>
        router.replace(pathname, {
          locale: e.target.value,
        })
      }
      className="cursor-pointer rounded-xl border border-zinc-700 bg-zinc-900 px-4 py-2 text-white outline-none"
    >
      <option value="en">EN</option>
      <option value="ru">RU</option>
      <option value="tg">TG</option>
    </select>
  );
}