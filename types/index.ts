export type ImageKey = "herbs" | "room" | "oils" | "therapy" | "mortar" | "lotus" | "diya";

/**
 * Editorial review state of a content item. Set and reviewed by the practitioner.
 * New or changed copy defaults to "clinical-review-required" (see lib/data/index.ts).
 */
export type ReviewStatus =
  | "educational-draft"
  | "source-verified"
  | "clinical-review-required"
  | "approved-for-publication";

export interface Condition {
  slug: string;
  name: string;
  summary: string;
  concerns: string[];
  approach: string;
  /** Other sections of the website that relate to this condition. */
  related: string[];
  icon: "bone" | "leaf" | "sparkles" | "moon" | "activity" | "flower" | "wind" | "heart" | "baby" | "user";
  disclaimer?: string;
  reviewStatus?: ReviewStatus;
}

export interface Treatment {
  slug: string;
  name: string;
  sanskritName: string;
  summary: string;
  category: string;
  duration: string;
  image: ImageKey;
  /** Illustrative photo from the clinic content directory, stored under public/images/therapies. */
  photo?: string;
  safety: string[];
  /** Educational overview shown on the treatment page. */
  details?: TreatmentDetails;
  reviewStatus?: ReviewStatus;
}

export interface TreatmentDetails {
  overview: string;
  /** Plain-English meaning of the Sanskrit name. */
  sanskritMeaning: string;
  principle: string;
  /** How the practice is traditionally planned in Kerala, where it applies. */
  keralaPractice: string;
  process: string;
  /** Typical shape of a course or session. Set by the physician per person. */
  sessionFormat: string;
  benefits: string[];
  suitableFor: string[];
  avoidIf: string[];
  preparation: string[];
  aftercare: string[];
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}
