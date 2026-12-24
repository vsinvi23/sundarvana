import { notFound } from "next/navigation";
import { AlertTriangle, ShieldCheck } from "lucide-react";
import { ButtonLink, Card, Container, JsonLd, SiteImage } from "@/components/ui/primitives";
import { PageHeader } from "@/components/ui/page-header";
import { BookingCTA } from "@/components/booking/booking-cta";
import { getTreatment, getTreatments } from "@/lib/data";
import { clinic } from "@/lib/data/clinic";
import { absoluteUrl } from "@/lib/utils";
import { asset } from "@/lib/utils/asset";
import { buildMetadata } from "@/lib/utils/seo";

type Props = { params: { slug: string } };

export async function generateStaticParams() {
  return (await getTreatments()).map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Props) {
  const t = await getTreatment(params.slug);
  if (!t) return {};
  return buildMetadata({ title: `${t.name} (${t.sanskritName})`, description: t.summary, path: `/treatments/${t.slug}` });
}

export default async function TreatmentPage({ params }: Props) {
  const t = await getTreatment(params.slug);
  if (!t) notFound();
  const jsonLd = {
    "@context": "https://schema.org", "@type": "MedicalTherapy", name: t.name, alternateName: t.sanskritName,
    description: t.summary, url: absoluteUrl(`/treatments/${t.slug}`, clinic.siteUrl),
  };
  return (
    <>
      <JsonLd data={jsonLd} />
      <PageHeader crumbs={[{ name: "Panchakarma", path: "/treatments" }, { name: t.name, path: `/treatments/${t.slug}` }]} title={t.name} eyebrow={t.sanskritName} description={t.summary} />
      <Container className="grid gap-8 py-12 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {t.photo ? (
            <div className="overflow-hidden rounded-card shadow-soft">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(t.photo)} alt={`Illustrative image: ${t.name}`} width={352} height={262} className="h-auto w-full" />
            </div>
          ) : (
            <SiteImage name={t.image} alt={`Illustration for ${t.name}`} className="rounded-card shadow-soft" />
          )}
          <p className="text-xs text-ink/70">Photos are illustrative and do not show a specific procedure at this clinic.</p>
          <p role="note" className="flex items-start gap-3 rounded-xl border border-trust/30 bg-trust/10 p-4">
            <ShieldCheck aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-trust" />
            <span><strong>Doctor-supervised treatment.</strong> This therapy is offered only after assessment by a qualified Ayurvedic physician.</span>
          </p>
          {t.details ? (
            <>
              <section aria-labelledby="about" className="space-y-4">
                <h2 id="about" className="font-serif text-2xl text-primary">About {t.name}</h2>
                <p className="text-ink/90">{t.details.overview}</p>
                <p className="text-ink/90"><strong>What the name means:</strong> {t.details.sanskritMeaning}</p>
                <p className="text-ink/90"><strong>Ayurvedic principle:</strong> {t.details.principle}</p>
                <p className="text-ink/90"><strong>Kerala practice:</strong> {t.details.keralaPractice}</p>
                <p className="text-ink/90"><strong>How it is performed:</strong> {t.details.process}</p>
                <p className="text-ink/90"><strong>Typical course:</strong> {t.details.sessionFormat}</p>
              </section>
              <div className="grid gap-6 md:grid-cols-2">
                <section aria-labelledby="suits">
                  <h2 id="suits" className="font-serif text-xl text-primary">Who it may suit</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">{t.details.suitableFor.map((b) => <li key={b}>{b}</li>)}</ul>
                </section>
                <section aria-labelledby="avoid">
                  <h2 id="avoid" className="font-serif text-xl text-primary">Who should avoid it</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">{t.details.avoidIf.map((b) => <li key={b}>{b}</li>)}</ul>
                </section>
              </div>
              <section aria-labelledby="benefits">
                <h2 id="benefits" className="font-serif text-2xl text-primary">Commonly described benefits</h2>
                <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">{t.details.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
                <p className="mt-3 text-sm text-ink/70">These are traditional aims and are not guaranteed outcomes. Results vary between individuals.</p>
              </section>
              <div className="grid gap-6 md:grid-cols-2">
                <section aria-labelledby="prep">
                  <h2 id="prep" className="font-serif text-xl text-primary">Preparation</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">{t.details.preparation.map((b) => <li key={b}>{b}</li>)}</ul>
                </section>
                <section aria-labelledby="aftercare">
                  <h2 id="aftercare" className="font-serif text-xl text-primary">Aftercare</h2>
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">{t.details.aftercare.map((b) => <li key={b}>{b}</li>)}</ul>
                </section>
              </div>
            </>
          ) : null}
          <section aria-labelledby="safe">
            <h2 id="safe" className="flex items-center gap-2 font-serif text-2xl text-primary"><AlertTriangle aria-hidden className="h-6 w-6 text-clay" /> Safety and suitability</h2>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-ink/90">{t.safety.map((s) => <li key={s}>{s}</li>)}</ul>
          </section>
        </div>
        <aside>
          <Card>
            <h2 className="font-serif text-xl text-primary">At a glance</h2>
            <p className="mt-3"><strong>Category:</strong> {t.category}</p>
            <p className="mt-1"><strong>Typical duration:</strong> {t.duration}</p>
            <p className="mt-1 text-sm text-ink/80">Pricing is shared after assessment.</p>
            <ButtonLink href={`/book?treatment=${t.slug}`} className="mt-4 w-full">Request assessment</ButtonLink>
          </Card>
        </aside>
      </Container>
      <BookingCTA href={`/book?treatment=${t.slug}`} />
    </>
  );
}
