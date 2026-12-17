import Link from "next/link";
import { Container, Section, SectionTitle } from "@properlia/shared/components/ui";
import { geoPath, localizedPath } from "@properlia/shared/lib/routes";
import { locationLabel } from "@/src/lib/geo";
import { dictionaryFor } from "@/src/lib/metadata";
import { getPublicPaths } from "@/src/lib/propertyQueries";

// TODO: the team must review the copy (homeSeo* keys in es.json / en.json) before it is final.

const ZONE_SLUGS = ["puebla", "san-pedro-cholula", "san-andres-cholula", "cuautlancingo"];

async function zoneLinks(locale: string) {
  try {
    const paths = await getPublicPaths();
    return ZONE_SLUGS.flatMap((slug) => {
      const city = paths.cities.find((c) => c.slug === slug);
      const state = city && paths.states.find((s) => s.id === city.state_id);
      return city && state ? [{ slug, label: locationLabel(city, locale), href: geoPath(locale, state, city) }] : [];
    });
  } catch {
    return [];
  }
}

const linkClass = "font-medium text-brand-blue underline underline-offset-4 hover:text-brand-navy";

/** Server-rendered text block for the "inmobiliaria en Puebla" keyword. */
export async function HomeSeoIntro({ locale }: { locale: string }) {
  const dict = dictionaryFor(locale);
  const zones = await zoneLinks(locale);

  return (
    <Section tone="white">
      <Container>
        <div className="max-w-3xl">
          <SectionTitle>{dict.homeSeoTitle}</SectionTitle>
          <div className="mt-6 space-y-4 text-base text-brand-carbon/80 md:text-lg">
            <p>{dict.homeSeoP1}</p>
            <p>{dict.homeSeoP2}</p>
            <p>{dict.homeSeoP3}</p>
            <p>{dict.homeSeoZones}</p>
            {zones.length > 0 && (
              <ul className="list-disc space-y-1 pl-6">
                {zones.map((zone) => (
                  <li key={zone.slug}>
                    <Link href={zone.href} className={linkClass}>
                      {dict.homeSeoZoneLink} {zone.label}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
            <p>{dict.homeSeoP4}</p>
            <p>
              {dict.homeSeoCtaBefore}{" "}
              <Link href={localizedPath(locale, "properties")} className={linkClass}>
                {dict.homeSeoCtaBuy}
              </Link>
              {dict.homeSeoCtaMiddle}{" "}
              <Link href={localizedPath(locale, "sellerConsultation")} className={linkClass}>
                {dict.homeSeoCtaSell}
              </Link>
              {dict.homeSeoCtaAfter}
            </p>
          </div>
        </div>
      </Container>
    </Section>
  );
}
