/**
 * Content repository. Pages and components only call these functions.
 * To move to a CMS (Sanity, Contentful, Strapi, DB), reimplement the bodies here
 * and keep the signatures and the types in /types unchanged.
 */
import type { Condition, FAQ, ReviewStatus, Treatment } from "@/types";

/** Anything not yet signed off by the practitioner stays in review. */
const DEFAULT_REVIEW: ReviewStatus = "clinical-review-required";
import { conditions } from "./conditions";
import { treatments as baseTreatments } from "./treatments";
import { treatmentDetails } from "./treatment-details";
import { faqs } from "./clinic";

export { clinic } from "./clinic";

const treatments: Treatment[] = baseTreatments.map((t) => ({
  ...t,
  details: treatmentDetails[t.slug],
  reviewStatus: t.reviewStatus ?? DEFAULT_REVIEW,
}));

export async function getConditions(): Promise<Condition[]> {
  return conditions.map((c) => ({ ...c, reviewStatus: c.reviewStatus ?? DEFAULT_REVIEW }));
}
export async function getCondition(slug: string): Promise<Condition | undefined> {
  const c = conditions.find((x) => x.slug === slug);
  return c && { ...c, reviewStatus: c.reviewStatus ?? DEFAULT_REVIEW };
}
export async function getTreatments(): Promise<Treatment[]> { return treatments; }
export async function getTreatment(slug: string): Promise<Treatment | undefined> { return treatments.find((t) => t.slug === slug); }
export async function getTreatmentsBySlugs(slugs: string[]): Promise<Treatment[]> {
  return slugs.map((s) => treatments.find((t) => t.slug === s)).filter((t): t is Treatment => Boolean(t));
}
export async function getFaqs(): Promise<FAQ[]> { return faqs; }
