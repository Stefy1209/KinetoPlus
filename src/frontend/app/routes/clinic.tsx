import { ArrowLeft01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";

import { Card, CardContent } from "~/components/ui/card";
import { clinics } from "~/data/clinics";
import NotFound from "~/routes/not-found";
import type { Route } from "./+types/clinic";

export function clientLoader({ params }: Route.ClientLoaderArgs) {
  return clinics.find((clinic) => clinic.id === params.id);
}

export default function Clinic({ loaderData: clinic }: Route.ComponentProps) {
  const { t } = useTranslation();

  if (!clinic) {
    return <NotFound />;
  }

  return (
    <main className="mx-auto max-w-3xl px-4 pt-4 pb-16">
      <title>{`${clinic.name} | KinetoPlus`}</title>
      <Link
        to="/"
        className="inline-flex items-center gap-1 text-sm text-muted-foreground underline-offset-4 hover:underline"
      >
        <HugeiconsIcon icon={ArrowLeft01Icon} className="size-4" />
        {t("allClinics")}
      </Link>
      <h1 className="mt-4 mb-6 text-2xl font-medium wrap-break-word">{clinic.name}</h1>

      <Card>
        <CardContent>
          <dl className="grid gap-x-8 gap-y-1 sm:grid-cols-[auto_1fr] sm:gap-y-4 [&_a]:underline-offset-4 [&_a]:hover:underline [&_dd]:min-w-0 [&_dd]:wrap-break-word [&_dd]:max-sm:mb-3 [&_dd]:max-sm:last:mb-0 [&_dt]:text-muted-foreground">
            <dt>{t("address")}</dt>
            <dd>
              {clinic.address}, {clinic.city}
            </dd>
            {clinic.phoneNumber && (
              <>
                <dt>{t("phone")}</dt>
                <dd>
                  <a href={`tel:${clinic.phoneNumber.replaceAll(" ", "")}`}>{clinic.phoneNumber}</a>
                </dd>
              </>
            )}
            {clinic.email && (
              <>
                <dt>{t("email")}</dt>
                <dd>
                  <a href={`mailto:${clinic.email}`}>{clinic.email}</a>
                </dd>
              </>
            )}
            {clinic.website && (
              <>
                <dt>{t("website")}</dt>
                <dd>
                  <a href={clinic.website}>{clinic.website}</a>
                </dd>
              </>
            )}
          </dl>
        </CardContent>
      </Card>
    </main>
  );
}
