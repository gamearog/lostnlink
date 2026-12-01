import type { LocationPoint } from "./types";

export const LOCATION_PRESETS: LocationPoint[] = [
  {
    label: "Main Library — North Reading Room",
    zone: "North Campus",
    lat: 37.7765,
    lng: -122.4192,
  },
  {
    label: "Main Library — Ground Atrium Desk",
    zone: "North Campus",
    lat: 37.7763,
    lng: -122.419,
  },
  {
    label: "Central Transit Concourse — Gate B",
    zone: "Transit Hub",
    lat: 37.7798,
    lng: -122.4148,
  },
  {
    label: "Central Transit — Lost & Found Kiosk",
    zone: "Transit Hub",
    lat: 37.78,
    lng: -122.4145,
  },
  {
    label: "Design & Engineering Commons",
    zone: "West Quad",
    lat: 37.7742,
    lng: -122.4231,
  },
  {
    label: "Atrium Roastery & Courtyard",
    zone: "West Quad",
    lat: 37.7746,
    lng: -122.4226,
  },
  {
    label: "Student Union — Mezzanine Lounge",
    zone: "Central Plaza",
    lat: 37.7755,
    lng: -122.4174,
  },
  {
    label: "Athletics Pavilion — Reception",
    zone: "South Field",
    lat: 37.7718,
    lng: -122.4162,
  },
];

export const ITEM_CATEGORIES = [
  "Electronics",
  "Bags & Luggage",
  "Keys & Access",
  "Wallets & IDs",
  "Eyewear & Watches",
  "Documents & Books",
  "Audio & Headphones",
  "Personal Keepsakes",
] as const;

export const COMMON_COLOURS = [
  "Midnight Navy",
  "Matte Black",
  "Warm Tan / Cognac",
  "Silver / Aluminum",
  "Ivory / Cream",
  "Olive / Sage",
  "Burgundy",
  "Tortoiseshell",
  "Brushed Gold",
] as const;
