"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import {
  AlertTriangle,
  CheckSquare,
  ImagePlus,
  Loader2,
  Lock,
  MapPin,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  COMMON_COLOURS,
  ITEM_CATEGORIES,
  LOCATION_PRESETS,
} from "@/lib/locations";
import { extractImageSignature } from "@/lib/matching";
import { useLostLink } from "@/lib/store";
import type { ImageSignature, ItemCategory, ReportKind } from "@/lib/types";

interface ReportFormProps {
  kind: ReportKind;
}

export function ReportForm({ kind }: ReportFormProps) {
  const { addReport, pushToast } = useLostLink();

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<ItemCategory>("Electronics");
  const [colour, setColour] = useState<string>(COMMON_COLOURS[1]);
  const [brand, setBrand] = useState("");
  const [presetIndex, setPresetIndex] = useState<number>(0);
  const [customLocation, setCustomLocation] = useState("");
  const [useCustomLocation, setUseCustomLocation] = useState(false);

  const [occurredAt, setOccurredAt] = useState("");

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const localIso = new Date(Date.now() - 3600_000)
        .toISOString()
        .slice(0, 16);
      setOccurredAt((prev) => prev || localIso);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const [description, setDescription] = useState("");
  const [visibleCharacteristics, setVisibleCharacteristics] = useState("");
  const [handoverLocation, setHandoverLocation] = useState(
    "Main Library — Ground Atrium Desk"
  );
  const [privateHint, setPrivateHint] = useState("");
  const [reporterName, setReporterName] = useState("");

  const [photoDataUrl, setPhotoDataUrl] = useState<string | undefined>();
  const [imageSignature, setImageSignature] = useState<
    ImageSignature | undefined
  >();
  const [processingPhoto, setProcessingPhoto] = useState(false);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedTitle, setSubmittedTitle] = useState<string | null>(null);

  const handlePhotoUpload = async (file: File | null) => {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      pushToast({
        title: "UNSUPPORTED FILE TYPE",
        description: "Upload a JPG, PNG, or WebP photograph.",
        tone: "warning",
      });
      return;
    }
    if (file.size > 4 * 1024 * 1024) {
      pushToast({
        title: "IMAGE TOO LARGE",
        description: "Choose an image under 4 MB.",
        tone: "warning",
      });
      return;
    }

    setProcessingPhoto(true);
    const reader = new FileReader();
    reader.onload = async () => {
      const dataUrl = String(reader.result || "");
      setPhotoDataUrl(dataUrl);
      const sig = await extractImageSignature(dataUrl);
      setImageSignature(sig);
      setProcessingPhoto(false);
    };
    reader.onerror = () => {
      setProcessingPhoto(false);
      pushToast({
        title: "UNABLE TO READ IMAGE",
        description: "Try a different image file.",
        tone: "error",
      });
    };
    reader.readAsDataURL(file);
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!title.trim() || title.trim().length < 3) {
      next.title =
        kind === "lost"
          ? "Enter the item name (minimum 3 characters)."
          : "Enter a short item summary (minimum 3 characters).";
    }
    if (useCustomLocation && !customLocation.trim()) {
      next.location = "Specify where the item was seen or found.";
    }
    if (!occurredAt) {
      next.occurredAt = "Select the date and approximate time.";
    }
    if (kind === "lost" && description.trim().length < 10) {
      next.description =
        "Provide at least 10 characters of description for AI matching.";
    }
    if (kind === "found" && visibleCharacteristics.trim().length < 8) {
      next.visibleCharacteristics =
        "Describe visible exterior traits (no private ID numbers).";
    }
    if (kind === "found" && !handoverLocation.trim()) {
      next.handoverLocation =
        "Specify the secure storage or custodian desk location.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setSubmitting(true);
    const preset = LOCATION_PRESETS[presetIndex] ?? LOCATION_PRESETS[0];
    const location = useCustomLocation
      ? {
          label: customLocation.trim(),
          zone: "Custom Zone",
          lat: preset.lat,
          lng: preset.lng,
        }
      : preset;

    await addReport({
      kind,
      title: title.trim(),
      category,
      colour,
      brand: brand.trim() || undefined,
      description:
        kind === "lost"
          ? description.trim()
          : `${visibleCharacteristics.trim()}${description.trim() ? ` — ${description.trim()}` : ""}`,
      visibleCharacteristics:
        kind === "found" ? visibleCharacteristics.trim() : undefined,
      handoverLocation:
        kind === "found" ? handoverLocation.trim() : undefined,
      privateVerificationHint:
        kind === "lost" ? privateHint.trim() || undefined : undefined,
      photoDataUrl,
      imageSignature,
      location,
      occurredAt: new Date(occurredAt).toISOString(),
      reporterName:
        reporterName.trim() || (kind === "lost" ? "Owner" : "Finder Desk"),
    });

    setSubmitting(false);
    setSubmittedTitle(title.trim());
    pushToast({
      title: `${kind.toUpperCase()} REPORT SAVED`,
      description: "Indexed for visual, semantic, and spatial matching.",
      tone: "success",
    });
  };

  if (submittedTitle) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
        className="mx-auto max-w-2xl border-2 border-black bg-[#FF4D00] p-8 text-black sm:p-12"
      >
        <div className="inline-flex h-12 w-12 items-center justify-center border-2 border-black bg-black text-[#FF4D00]">
          <CheckSquare className="h-6 w-6" strokeWidth={2.25} />
        </div>
        <h2 className="font-display mt-5 text-3xl text-black">
          REPORT FILED: {submittedTitle}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-black/85">
          Your report is now active and continuously evaluated against incoming{" "}
          {kind === "lost" ? "found" : "lost"} items across visual, semantic,
          location, and time compatibility.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/app/matches"
            className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-black px-6 py-3 font-mono-tech text-xs font-bold uppercase text-white hover:bg-white hover:text-black"
          >
            <Sparkles className="h-4 w-4 text-[#FF4D00]" />
            <span>CHECK AI MATCHES</span>
          </Link>
          <Link
            href="/app/reports"
            className="btn-press inline-flex items-center rounded-full border-2 border-black bg-white px-6 py-3 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white"
          >
            VIEW MY REPORTS
          </Link>
          <button
            type="button"
            onClick={() => {
              setSubmittedTitle(null);
              setTitle("");
              setBrand("");
              setDescription("");
              setVisibleCharacteristics("");
              setPrivateHint("");
              setPhotoDataUrl(undefined);
              setImageSignature(undefined);
            }}
            className="font-mono-tech px-3 py-3 text-xs font-bold uppercase text-black underline"
          >
            FILE ANOTHER REPORT
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="mx-auto max-w-3xl space-y-6"
    >
      <div className="border-b-2 border-black pb-5">
        <p className="font-mono-tech text-xs font-bold uppercase tracking-wider text-[#FF4D00]">
          {kind === "lost" ? "INTAKE // LOST OBJECT" : "INTAKE // FOUND OBJECT"}
        </p>
        <h2 className="font-display mt-2 text-3xl text-black">
          {kind === "lost" ? "REPORT A LOST ITEM" : "REPORT A FOUND ITEM"}
        </h2>
        <p className="mt-2 text-sm text-black/75">
          {kind === "lost"
            ? "Provide visual and spatial details so LostLink can surface compatible found items."
            : "Log a found object safely. Keep sensitive serials or ID digits unlisted for private verification."}
        </p>
      </div>

      {kind === "found" && (
        <div className="flex items-start gap-3 border-2 border-black bg-black p-4 text-xs leading-relaxed text-white">
          <Lock className="mt-0.5 h-4 w-4 shrink-0 text-[#FF4D00]" strokeWidth={2.25} />
          <p className="font-mono-tech uppercase">
            PRIVACY PROTOCOL: PUBLISH ONLY VISIBLE APPEARANCE &amp; CUSTODIAN
            DESK LOCATION. NEVER EXPOSE PRIVATE ADDRESSES OR CARD NUMBERS.
          </p>
        </div>
      )}

      <div className="space-y-6 border-2 border-black bg-white p-6 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="item-title"
              className="font-mono-tech block text-xs font-bold uppercase text-black"
            >
              {kind === "lost" ? "ITEM NAME" : "ITEM SUMMARY"} *
            </label>
            <input
              id="item-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                kind === "lost"
                  ? "e.g., Black Backpack with Red Keychain"
                  : "e.g., Visually similar black backpack"
              }
              className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
            />
            {errors.title && (
              <p className="font-mono-tech mt-1.5 flex items-center gap-1 text-[11px] font-bold text-[#FF4D00]">
                <AlertTriangle className="h-3.5 w-3.5" />
                {errors.title}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="item-category"
              className="font-mono-tech block text-xs font-bold uppercase text-black"
            >
              CATEGORY *
            </label>
            <select
              id="item-category"
              value={category}
              onChange={(e) => setCategory(e.target.value as ItemCategory)}
              className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
            >
              {ITEM_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="item-colour"
              className="font-mono-tech block text-xs font-bold uppercase text-black"
            >
              PRIMARY COLOUR
            </label>
            <select
              id="item-colour"
              value={colour}
              onChange={(e) => setColour(e.target.value)}
              className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
            >
              {COMMON_COLOURS.map((col) => (
                <option key={col} value={col}>
                  {col}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="item-brand"
              className="font-mono-tech block text-xs font-bold uppercase text-black"
            >
              BRAND (OPTIONAL)
            </label>
            <input
              id="item-brand"
              type="text"
              value={brand}
              onChange={(e) => setBrand(e.target.value)}
              placeholder="e.g., Peak Design, Sony, Apple"
              className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
            />
          </div>
        </div>

        {/* Photo Upload */}
        <div>
          <label className="font-mono-tech block text-xs font-bold uppercase text-black">
            PHOTOGRAPH {kind === "found" ? "(RECOMMENDED)" : "(IF AVAILABLE)"}
          </label>
          <div className="mt-2">
            {photoDataUrl ? (
              <div className="flex flex-col items-start gap-4 border-2 border-black bg-black p-4 text-white sm:flex-row sm:items-center">
                <Image
                  src={photoDataUrl}
                  alt="Uploaded object preview"
                  width={128}
                  height={96}
                  unoptimized
                  className="h-24 w-32 border-2 border-white object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="font-mono-tech text-xs font-bold uppercase text-[#FF4D00]">
                    VISUAL FINGERPRINT EXTRACTED
                  </p>
                  <p className="mt-1 text-xs text-white/75">
                    12-bin color histogram and 4×4 spatial contour computed.
                  </p>
                  {imageSignature && (
                    <div className="mt-2 flex items-center gap-2 text-xs">
                      <span
                        className="inline-block h-4 w-4 border border-white"
                        style={{ backgroundColor: imageSignature.dominantHex }}
                      />
                      <span className="font-mono-tech">
                        {imageSignature.dominantHex}
                      </span>
                    </div>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setPhotoDataUrl(undefined);
                    setImageSignature(undefined);
                  }}
                  className="btn-press inline-flex items-center gap-1.5 rounded-full border-2 border-white px-3.5 py-1.5 font-mono-tech text-[11px] font-bold uppercase text-white hover:bg-[#FF4D00] hover:border-[#FF4D00] hover:text-black"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>REMOVE</span>
                </button>
              </div>
            ) : (
              <label className="flex cursor-pointer flex-col items-center justify-center border-2 border-dashed border-black bg-white px-6 py-8 text-center transition-colors hover:bg-[#FF4D00]/10">
                {processingPhoto ? (
                  <Loader2 className="h-6 w-6 animate-spin text-[#FF4D00]" />
                ) : (
                  <ImagePlus className="h-6 w-6 text-black" strokeWidth={2} />
                )}
                <span className="font-mono-tech mt-3 text-xs font-bold uppercase text-black">
                  {processingPhoto
                    ? "EXTRACTING VISUAL SIGNATURE…"
                    : "UPLOAD OBJECT PHOTOGRAPH"}
                </span>
                <span className="mt-1 text-xs text-black/65">
                  PNG, JPG, OR WEBP UP TO 4 MB
                </span>
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={(e) =>
                    void handlePhotoUpload(e.target.files?.[0] ?? null)
                  }
                />
              </label>
            )}
          </div>
        </div>

        {/* Location & Time */}
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <div className="flex items-center justify-between">
              <label
                htmlFor="item-location"
                className="font-mono-tech block text-xs font-bold uppercase text-black"
              >
                {kind === "lost" ? "LAST-SEEN LOCATION" : "FOUND LOCATION"} *
              </label>
              <button
                type="button"
                onClick={() => setUseCustomLocation((v) => !v)}
                className="font-mono-tech text-[11px] font-bold uppercase text-[#FF4D00] underline"
              >
                {useCustomLocation ? "USE PRESET" : "CUSTOM"}
              </button>
            </div>
            {useCustomLocation ? (
              <input
                id="item-location"
                type="text"
                value={customLocation}
                onChange={(e) => setCustomLocation(e.target.value)}
                placeholder="Building, room, or transit stop"
                className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
              />
            ) : (
              <select
                id="item-location"
                value={presetIndex}
                onChange={(e) => setPresetIndex(Number(e.target.value))}
                className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
              >
                {LOCATION_PRESETS.map((loc, idx) => (
                  <option key={loc.label} value={idx}>
                    {loc.label} ({loc.zone})
                  </option>
                ))}
              </select>
            )}
            {errors.location && (
              <p className="font-mono-tech mt-1.5 text-[11px] font-bold text-[#FF4D00]">
                {errors.location}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="item-date"
              className="font-mono-tech block text-xs font-bold uppercase text-black"
            >
              {kind === "lost"
                ? "DATE & APPROXIMATE TIME"
                : "FOUND DATE & TIME"}{" "}
              *
            </label>
            <input
              id="item-date"
              type="datetime-local"
              value={occurredAt}
              onChange={(e) => setOccurredAt(e.target.value)}
              className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
            />
            {errors.occurredAt && (
              <p className="font-mono-tech mt-1.5 text-[11px] font-bold text-[#FF4D00]">
                {errors.occurredAt}
              </p>
            )}
          </div>
        </div>

        {kind === "found" ? (
          <>
            <div>
              <label
                htmlFor="visible-traits"
                className="font-mono-tech block text-xs font-bold uppercase text-black"
              >
                VISIBLE CHARACTERISTICS *
              </label>
              <textarea
                id="visible-traits"
                rows={3}
                value={visibleCharacteristics}
                onChange={(e) => setVisibleCharacteristics(e.target.value)}
                placeholder="Describe visible exterior materials, wear, straps, or distinctive marks."
                className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
              />
              {errors.visibleCharacteristics && (
                <p className="font-mono-tech mt-1.5 text-[11px] font-bold text-[#FF4D00]">
                  {errors.visibleCharacteristics}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="handover-loc"
                className="font-mono-tech block text-xs font-bold uppercase text-black"
              >
                STORAGE LOCATION *
              </label>
              <div className="relative mt-2">
                <MapPin className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-[#FF4D00]" />
                <input
                  id="handover-loc"
                  type="text"
                  value={handoverLocation}
                  onChange={(e) => setHandoverLocation(e.target.value)}
                  placeholder="e.g., Central Transit Kiosk — Bay 2"
                  className="w-full border-2 border-black bg-white py-2.5 pl-10 pr-3.5 text-sm text-black focus:border-[#FF4D00] focus:outline-none"
                />
              </div>
              {errors.handoverLocation && (
                <p className="font-mono-tech mt-1.5 text-[11px] font-bold text-[#FF4D00]">
                  {errors.handoverLocation}
                </p>
              )}
            </div>
          </>
        ) : (
          <>
            <div>
              <label
                htmlFor="item-description"
                className="font-mono-tech block text-xs font-bold uppercase text-black"
              >
                ADDITIONAL DESCRIPTION *
              </label>
              <textarea
                id="item-description"
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Include accessories, scratches, straps, or context around where it was lost."
                className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
              />
              {errors.description && (
                <p className="font-mono-tech mt-1.5 text-[11px] font-bold text-[#FF4D00]">
                  {errors.description}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="private-hint"
                className="font-mono-tech block text-xs font-bold uppercase text-black"
              >
                PRIVATE VERIFICATION CLUE (OPTIONAL, NEVER PUBLIC)
              </label>
              <input
                id="private-hint"
                type="text"
                value={privateHint}
                onChange={(e) => setPrivateHint(e.target.value)}
                placeholder="e.g., Engraved initials, numbered tag inside pocket"
                className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
              />
            </div>
          </>
        )}

        <div>
          <label
            htmlFor="reporter-name"
            className="font-mono-tech block text-xs font-bold uppercase text-black"
          >
            REPORTER NAME OR DESK LABEL (OPTIONAL)
          </label>
          <input
            id="reporter-name"
            type="text"
            value={reporterName}
            onChange={(e) => setReporterName(e.target.value)}
            placeholder={
              kind === "lost" ? "e.g., Devon Park" : "e.g., Transit Kiosk Staff"
            }
            className="mt-2 w-full border-2 border-black bg-white px-3.5 py-2.5 text-sm text-black placeholder:text-black/45 focus:border-[#FF4D00] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center justify-end gap-3 border-t-2 border-black pt-5">
          <Link
            href="/app"
            className="font-mono-tech px-4 py-2.5 text-xs font-bold uppercase text-black/70 hover:text-black"
          >
            CANCEL
          </Link>
          <button
            type="submit"
            disabled={submitting}
            className="btn-press inline-flex items-center gap-2 rounded-full border-2 border-black bg-[#FF4D00] px-7 py-3 font-mono-tech text-xs font-bold uppercase text-black hover:bg-black hover:text-white disabled:opacity-60"
          >
            {submitting && <Loader2 className="h-4 w-4 animate-spin" />}
            <span>
              {kind === "lost" ? "PUBLISH LOST REPORT" : "PUBLISH FOUND REPORT"}
            </span>
          </button>
        </div>
      </div>
    </form>
  );
}
