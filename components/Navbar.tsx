import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("Navbar");

  return (
    <header className="border-b border-zinc-800">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6">
        <Link href="/" className="text-2xl font-black">
          TECH<span className="text-indigo-400">STORE.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm text-zinc-400 md:flex">
          <Link href="/" className="hover:text-white">
            {t("home")}
          </Link>

          <a href="#products" className="hover:text-white">
            {t("products")}
          </a>
        </div>

        <LanguageSwitcher />
      </nav>
    </header>
  );
}