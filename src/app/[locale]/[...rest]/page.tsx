import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";
import { routing } from "@/i18n/routing";

export function generateStaticParams(): { rest: string[] }[] {
  return [{ rest: ['_not-found'] }];
}

export default async function CatchAll({ params }: { params: Promise<{ locale: string }> }): Promise<never> {
  const { locale }: { locale: string } = await params;
  if (hasLocale(routing.locales, locale)) setRequestLocale(locale);
  notFound();
}
