export type ReportKind = "lost" | "found";

export type ReportStatus = "active" | "matched" | "claimed" | "recovered";

export type ItemCategory =
  | "Electronics"
  | "Bags & Luggage"
  | "Keys & Access"
  | "Wallets & IDs"
  | "Eyewear & Watches"
  | "Documents & Books"
  | "Audio & Headphones"
  | "Personal Keepsakes";

export interface ImageSignature {
  /** 12-bin normalized color & luminance distribution */
  colorHistogram: number[];
  /** 16-cell (4x4) normalized grayscale spatial grid for structural similarity */
  spatialGrid: number[];
  /** Dominant hex color sampled from center-weighted region */
  dominantHex: string;
}

export interface LocationPoint {
  label: string;
  zone: string;
  lat: number;
  lng: number;
}

export interface ItemReport {
  id: string;
  kind: ReportKind;
  status: ReportStatus;
  title: string;
  category: ItemCategory;
  colour: string;
  brand?: string;
  description: string;
  visibleCharacteristics?: string;
  handoverLocation?: string;
  privateVerificationHint?: string;
  photoDataUrl?: string;
  imageSignature?: ImageSignature;
  location: LocationPoint;
  occurredAt: string;
  createdAt: string;
  reporterName: string;
  isDemo?: boolean;
}

export interface MatchBreakdown {
  visualScore: number;
  semanticScore: number;
  locationScore: number;
  dateScore: number;
  overallScore: number;
  distanceKm: number;
  timeDeltaHours: number;
  matchedTerms: string[];
  visualNotes: string;
  locationNotes: string;
  dateNotes: string;
  confidenceLabel: "HIGH ALIGNMENT" | "STRONG CANDIDATE" | "WORTH REVIEWING";
}

export interface MatchCandidate {
  id: string;
  lostReport: ItemReport;
  foundReport: ItemReport;
  breakdown: MatchBreakdown;
}

export type ClaimStatus =
  | "pending_review"
  | "verification_approved"
  | "handover_scheduled"
  | "recovered"
  | "declined";

export interface OwnershipClaim {
  id: string;
  matchId: string;
  lostReportId: string;
  foundReportId: string;
  itemTitle: string;
  claimantName: string;
  distinctiveDetail: string;
  serialOrIdentifier?: string;
  contentsOrContext: string;
  preferredHandoverWindow: string;
  status: ClaimStatus;
  reviewerNote?: string;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export type NotificationType =
  | "report_created"
  | "match_found"
  | "claim_submitted"
  | "claim_updated"
  | "item_recovered";

export interface AppNotification {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  href: string;
  read: boolean;
  createdAt: string;
  isDemo?: boolean;
}

export interface AppSettings {
  demoMode: boolean;
  institutionName: string;
  matchThreshold: number;
  emailDigest: boolean;
  instantMatchAlerts: boolean;
}
