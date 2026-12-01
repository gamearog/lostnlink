import type {
  AppNotification,
  ImageSignature,
  ItemReport,
  OwnershipClaim,
} from "./types";

function svgToDataUrl(svg: string): string {
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

// High-contrast Kinetic Orange Brutalist studio illustrations for Demo Mode
const IMG_BACKPACK_LOST = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#FFFFFF"/>
  <rect x="16" y="16" width="368" height="268" fill="none" stroke="#000000" stroke-width="3"/>
  <path d="M168 62 C168 38, 232 38, 232 62" fill="none" stroke="#000000" stroke-width="10"/>
  <rect x="122" y="64" width="156" height="190" fill="#000000"/>
  <rect x="140" y="148" width="120" height="82" fill="#181818" stroke="#FFFFFF" stroke-width="2"/>
  <line x1="140" y1="128" x2="260" y2="128" stroke="#FFFFFF" stroke-width="3"/>
  <!-- Red/Orange Keychain tag -->
  <circle cx="256" cy="148" r="10" fill="none" stroke="#FF4D00" stroke-width="4"/>
  <rect x="250" y="156" width="18" height="44" fill="#FF4D00"/>
</svg>`);

const IMG_BACKPACK_FOUND = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#000000"/>
  <rect x="16" y="16" width="368" height="268" fill="none" stroke="#FF4D00" stroke-width="3"/>
  <g transform="rotate(-5 200 155)">
    <path d="M168 64 C168 42, 232 42, 232 64" fill="none" stroke="#FFFFFF" stroke-width="9"/>
    <rect x="124" y="66" width="152" height="186" fill="#141414" stroke="#FFFFFF" stroke-width="3"/>
    <rect x="142" y="148" width="116" height="80" fill="#000000" stroke="#FFFFFF" stroke-width="2"/>
    <line x1="142" y1="128" x2="258" y2="128" stroke="#FF4D00" stroke-width="4"/>
  </g>
</svg>`);

const IMG_HEADPHONES_LOST = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#FF4D00"/>
  <rect x="16" y="16" width="368" height="268" fill="none" stroke="#000000" stroke-width="3"/>
  <path d="M120 155 C120 82, 280 82, 280 155" fill="none" stroke="#000000" stroke-width="18" stroke-linecap="square"/>
  <rect x="96" y="144" width="42" height="78" fill="#000000"/>
  <rect x="262" y="144" width="42" height="78" fill="#000000"/>
  <rect x="126" y="154" width="12" height="58" fill="#FFFFFF"/>
  <rect x="262" y="154" width="12" height="58" fill="#FFFFFF"/>
</svg>`);

const IMG_HEADPHONES_FOUND = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#FFFFFF"/>
  <rect x="16" y="16" width="368" height="268" fill="none" stroke="#000000" stroke-width="3"/>
  <g transform="rotate(-10 200 155)">
    <path d="M122 152 C122 84, 278 84, 278 152" fill="none" stroke="#000000" stroke-width="17" stroke-linecap="square"/>
    <rect x="98" y="142" width="42" height="74" fill="#000000"/>
    <rect x="260" y="142" width="42" height="74" fill="#000000"/>
    <rect x="108" y="162" width="18" height="34" fill="#FF4D00"/>
    <rect x="274" y="162" width="18" height="34" fill="#FF4D00"/>
  </g>
</svg>`);

const IMG_WALLET_LOST = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#FFFFFF"/>
  <rect x="16" y="16" width="368" height="268" fill="none" stroke="#000000" stroke-width="3"/>
  <rect x="102" y="96" width="196" height="118" fill="#000000"/>
  <rect x="114" y="108" width="172" height="94" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 4"/>
  <rect x="242" y="140" width="56" height="32" fill="#FF4D00"/>
  <circle cx="262" cy="156" r="5" fill="#000000"/>
</svg>`);

const IMG_CAMERA_FOUND = svgToDataUrl(`
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300">
  <rect width="400" height="300" fill="#000000"/>
  <rect x="16" y="16" width="368" height="268" fill="none" stroke="#FFFFFF" stroke-width="3"/>
  <rect x="96" y="94" width="208" height="128" fill="#FFFFFF"/>
  <rect x="118" y="76" width="58" height="20" fill="#FF4D00"/>
  <circle cx="200" cy="158" r="44" fill="#000000"/>
  <circle cx="200" cy="158" r="24" fill="#FF4D00"/>
  <circle cx="200" cy="158" r="9" fill="#000000"/>
</svg>`);

const SIG_BACKPACK_1: ImageSignature = {
  colorHistogram: [0.22, 0.08, 0.04, 0.18, 0.08, 0.04, 0.16, 0.08, 0.04, 0.42, 0.36, 0.22],
  spatialGrid: [0.9, 0.52, 0.52, 0.9, 0.88, 0.18, 0.18, 0.88, 0.86, 0.2, 0.26, 0.86, 0.9, 0.22, 0.22, 0.9],
  dominantHex: "#000000",
};

const SIG_BACKPACK_2: ImageSignature = {
  colorHistogram: [0.21, 0.09, 0.04, 0.17, 0.09, 0.04, 0.15, 0.09, 0.04, 0.4, 0.37, 0.23],
  spatialGrid: [0.89, 0.5, 0.54, 0.89, 0.86, 0.2, 0.19, 0.87, 0.85, 0.22, 0.24, 0.85, 0.89, 0.24, 0.23, 0.89],
  dominantHex: "#141414",
};

const SIG_HEADPHONES_1: ImageSignature = {
  colorHistogram: [0.18, 0.09, 0.06, 0.16, 0.11, 0.06, 0.14, 0.12, 0.08, 0.22, 0.34, 0.44],
  spatialGrid: [0.85, 0.72, 0.72, 0.85, 0.54, 0.48, 0.48, 0.54, 0.32, 0.78, 0.78, 0.32, 0.82, 0.76, 0.76, 0.82],
  dominantHex: "#000000",
};

const SIG_HEADPHONES_2: ImageSignature = {
  colorHistogram: [0.17, 0.1, 0.06, 0.15, 0.12, 0.06, 0.15, 0.11, 0.08, 0.2, 0.36, 0.44],
  spatialGrid: [0.84, 0.71, 0.74, 0.83, 0.52, 0.5, 0.49, 0.56, 0.34, 0.76, 0.79, 0.33, 0.8, 0.75, 0.77, 0.81],
  dominantHex: "#000000",
};

const SIG_WALLET: ImageSignature = {
  colorHistogram: [0.06, 0.14, 0.22, 0.08, 0.18, 0.14, 0.12, 0.04, 0.02, 0.14, 0.46, 0.4],
  spatialGrid: [0.88, 0.88, 0.88, 0.88, 0.75, 0.42, 0.42, 0.75, 0.74, 0.39, 0.38, 0.74, 0.86, 0.84, 0.84, 0.86],
  dominantHex: "#000000",
};

const SIG_CAMERA: ImageSignature = {
  colorHistogram: [0.14, 0.11, 0.08, 0.12, 0.13, 0.09, 0.1, 0.12, 0.11, 0.25, 0.35, 0.4],
  spatialGrid: [0.82, 0.79, 0.79, 0.82, 0.48, 0.24, 0.24, 0.48, 0.46, 0.26, 0.26, 0.46, 0.78, 0.74, 0.74, 0.78],
  dominantHex: "#FFFFFF",
};

export function createDemoSeedData(): {
  reports: ItemReport[];
  claims: OwnershipClaim[];
  notifications: AppNotification[];
} {
  const now = Date.now();
  const hoursAgo = (h: number) => new Date(now - h * 3600_000).toISOString();

  const reports: ItemReport[] = [
    {
      id: "demo_lost_pack",
      kind: "lost",
      status: "matched",
      title: "Black Technical Backpack with Red Keychain",
      category: "Bags & Luggage",
      colour: "Matte Black",
      brand: "Peak Design",
      description:
        "Black weatherproof commuter backpack with a bright orange-red carabiner keychain clipped to the front zipper pull. Left near Gate B transit concourse.",
      privateVerificationHint:
        "Contains a numbered brass studio key (tag #409) inside the hidden upper passport pocket.",
      photoDataUrl: IMG_BACKPACK_LOST,
      imageSignature: SIG_BACKPACK_1,
      location: {
        label: "Central Transit Concourse — Gate B",
        zone: "Transit Hub",
        lat: 37.7798,
        lng: -122.4148,
      },
      occurredAt: hoursAgo(11),
      createdAt: hoursAgo(10),
      reporterName: "Devon Park",
      isDemo: true,
    },
    {
      id: "demo_found_pack",
      kind: "found",
      status: "matched",
      title: "Black Weatherproof Backpack",
      category: "Bags & Luggage",
      colour: "Matte Black",
      brand: "Peak Design",
      description:
        "Visually similar black backpack turned in by rail platform security near Gate B concourse.",
      visibleCharacteristics:
        "Matte black nylon shell, front horizontal zip pocket, subtle orange zipper trim.",
      handoverLocation: "Central Transit — Lost & Found Kiosk (Bay 2)",
      photoDataUrl: IMG_BACKPACK_FOUND,
      imageSignature: SIG_BACKPACK_2,
      location: {
        label: "Central Transit — Lost & Found Kiosk",
        zone: "Transit Hub",
        lat: 37.78,
        lng: -122.4145,
      },
      occurredAt: hoursAgo(8),
      createdAt: hoursAgo(7),
      reporterName: "Transit Kiosk Staff",
      isDemo: true,
    },
    {
      id: "demo_lost_1",
      kind: "lost",
      status: "matched",
      title: "Matte Black Over-Ear Studio Headphones",
      category: "Audio & Headphones",
      colour: "Matte Black",
      brand: "Sony",
      description:
        "Wireless noise-canceling over-ear headphones left on the second floor reading table near the north windows.",
      privateVerificationHint:
        "Engraved initials 'E.M.' inside the right headband hinge.",
      photoDataUrl: IMG_HEADPHONES_LOST,
      imageSignature: SIG_HEADPHONES_1,
      location: {
        label: "Main Library — North Reading Room",
        zone: "North Campus",
        lat: 37.7765,
        lng: -122.4192,
      },
      occurredAt: hoursAgo(20),
      createdAt: hoursAgo(19),
      reporterName: "Elena Morales",
      isDemo: true,
    },
    {
      id: "demo_found_1",
      kind: "found",
      status: "matched",
      title: "Black Wireless Over-Ear Headphones",
      category: "Audio & Headphones",
      colour: "Matte Black",
      brand: "Sony",
      description:
        "Found wireless over-ear headphones at desk lamp 14 in the North Reading Room.",
      visibleCharacteristics:
        "Matte black earcups with white interior accent padding.",
      handoverLocation: "Main Library — Ground Atrium Desk (Locker B4)",
      photoDataUrl: IMG_HEADPHONES_FOUND,
      imageSignature: SIG_HEADPHONES_2,
      location: {
        label: "Main Library — Ground Atrium Desk",
        zone: "North Campus",
        lat: 37.7763,
        lng: -122.419,
      },
      occurredAt: hoursAgo(15),
      createdAt: hoursAgo(14),
      reporterName: "Library Security Desk",
      isDemo: true,
    },
    {
      id: "demo_lost_wallet",
      kind: "lost",
      status: "claimed",
      title: "Black Stitched Leather Cardholder",
      category: "Wallets & IDs",
      colour: "Matte Black",
      brand: "Bellroy",
      description:
        "Slim black leather wallet with orange magnetic clasp dropped near the Atrium courtyard.",
      privateVerificationHint: "Contains transit pass ending 4821.",
      photoDataUrl: IMG_WALLET_LOST,
      imageSignature: SIG_WALLET,
      location: {
        label: "Atrium Roastery & Courtyard",
        zone: "West Quad",
        lat: 37.7746,
        lng: -122.4226,
      },
      occurredAt: hoursAgo(36),
      createdAt: hoursAgo(34),
      reporterName: "Marcus Vance",
      isDemo: true,
    },
    {
      id: "demo_found_camera",
      kind: "found",
      status: "active",
      title: "Compact Silver Rangefinder Camera",
      category: "Electronics",
      colour: "Silver / Aluminum",
      brand: "Fujifilm",
      description:
        "Compact camera found inside charging booth at Student Union mezzanine.",
      visibleCharacteristics:
        "Silver top plate, black lens barrel, orange shutter release button.",
      handoverLocation: "Student Union — Mezzanine Desk",
      photoDataUrl: IMG_CAMERA_FOUND,
      imageSignature: SIG_CAMERA,
      location: {
        label: "Student Union — Mezzanine Lounge",
        zone: "Central Plaza",
        lat: 37.7755,
        lng: -122.4174,
      },
      occurredAt: hoursAgo(6),
      createdAt: hoursAgo(5),
      reporterName: "Union Operations",
      isDemo: true,
    },
  ];

  const claims: OwnershipClaim[] = [
    {
      id: "demo_claim_1",
      matchId: "match_demo_lost_wallet_demo_found_wallet",
      lostReportId: "demo_lost_wallet",
      foundReportId: "demo_found_pack",
      itemTitle: "Black Stitched Leather Cardholder",
      claimantName: "Marcus Vance",
      distinctiveDetail:
        "Folded Lisbon museum ticket inside back card sleeve + transit pass ending 4821.",
      serialOrIdentifier: "PASS •••• 4821",
      contentsOrContext:
        "Dropped on the West Quad courtyard bench at 10:15 AM.",
      preferredHandoverWindow: "TODAY · 16:00 – 18:00",
      status: "verification_approved",
      reviewerNote:
        "Custodian verified museum ticket detail. Ready for ID-checked handover.",
      createdAt: hoursAgo(12),
      updatedAt: hoursAgo(4),
      isDemo: true,
    },
  ];

  const notifications: AppNotification[] = [
    {
      id: "demo_notif_1",
      type: "match_found",
      title: "HIGH ALIGNMENT MATCH (95%)",
      message:
        "Black Weatherproof Backpack at Central Transit Kiosk aligns with your Black Technical Backpack report.",
      href: "/app/matches",
      read: false,
      createdAt: hoursAgo(2),
      isDemo: true,
    },
    {
      id: "demo_notif_2",
      type: "claim_updated",
      title: "VERIFICATION APPROVED",
      message:
        "Custodian desk confirmed private ownership details for Black Stitched Leather Cardholder.",
      href: "/app/claims",
      read: false,
      createdAt: hoursAgo(4),
      isDemo: true,
    },
  ];

  return { reports, claims, notifications };
}
