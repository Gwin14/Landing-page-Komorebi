import { getTranslator } from "@/lib/i18n/translate";
import { localizedPath } from "@/lib/i18n/routing";
import { pageMetadata, resolveLocale, type LocaleRouteProps } from "@/lib/i18n/metadata";
import { TESTFLIGHT_APP_URL, TESTFLIGHT_URL } from "@/lib/site";
import BrandIcon from "@/components/BrandIcon";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import LanguageSwitcher from "@/components/LanguageSwitcher";

export async function generateMetadata({ params }: LocaleRouteProps): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const t = getTranslator(locale);
  return pageMetadata(locale, "/beta", t("Beta para iPhone"), t("Teste o Komorebi no iPhone antes do lançamento. Instale o TestFlight e entre pelo convite público do beta."));
}

export default async function BetaPage({ params }: LocaleRouteProps) {
  const locale = await resolveLocale(params);
  const t = getTranslator(locale);
  const path = (href: string) => localizedPath(href, locale);
  return (
    <div className="beta-site">
      <a href="#conteudo" className="skip-link">{t("Pular para o conteúdo")}</a>
      <header className="header beta-header">
        <Link className="brand" href={path("/")} aria-label={t("Komorebi, início")}>
          <BrandIcon size={29} />
          <span>komorebi<span className="brand-period">.</span></span>
        </Link>
        <Link href={path("/")} className="beta-back"><ArrowLeft size={16} /> {t("Conheça o Komorebi")}</Link>
        <LanguageSwitcher />
      </header>
      <main id="conteudo" className="beta-main">
        <div className="beta-card">
          <h1>{t("Beta para iPhone")}</h1>
          <p className="beta-intro">{t("Teste o Komorebi antes do lançamento. O beta é distribuído pelo TestFlight, o app da Apple para testar versões em desenvolvimento.")}</p>
          <ol className="beta-steps">
            <li><a href={TESTFLIGHT_APP_URL}>{t("Instale o TestFlight na App Store.")}</a></li>
            <li>{t("Abra o convite no iPhone e aceite o teste.")}</li>
            <li>{t("Instale o Komorebi pelo TestFlight e comece a fotografar.")}</li>
          </ol>
          <a className="button button-orange beta-join" href={TESTFLIGHT_URL}>{t("Entrar no beta")} <ArrowUpRight size={20} /></a>
          <p className="beta-footnote">{t("Versões beta podem conter falhas e mudar antes do lançamento.")}</p>
        </div>
      </main>
    </div>
  );
}
