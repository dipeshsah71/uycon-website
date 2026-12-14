"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Filter, MapPin, Users } from "lucide-react";
import { pickText } from "@/lib/i18n";
import type { FocusCategory, MapLocation } from "@/types/cms";
import { useLanguage } from "./LanguageProvider";

const CATEGORY_COLORS: Record<FocusCategory, string> = {
  education: "#1ABBCD",
  awareness: "#D49A2A",
  health: "#0F766E",
  environment: "#159EAC",
};

const CATEGORY_LABELS: Record<FocusCategory, { en: string; ne: string }> = {
  education: { en: "Education", ne: "शिक्षा" },
  awareness: { en: "Awareness", ne: "सचेतना" },
  health: { en: "Health", ne: "स्वास्थ्य" },
  environment: { en: "Environment", ne: "वातावरण" },
};

export function NepalInteractiveMap({
  locations,
}: {
  locations: MapLocation[];
}) {
  const { lang } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState<FocusCategory | "all">("all");
  const [selectedLoc, setSelectedLoc] = useState<MapLocation | null>(
    locations[0] || null
  );
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<import("leaflet").Map | null>(null);
  const markersLayerRef = useRef<import("leaflet").LayerGroup | null>(null);

  const verifiedLocations = useMemo(() => {
    return locations.filter((loc) => {
      if (!loc.is_verified) return false;
      if (selectedCategory === "all") return true;
      const cats = loc.categories && loc.categories.length > 0 ? loc.categories : [loc.category];
      return cats.includes(selectedCategory);
    });
  }, [locations, selectedCategory]);

  const activeLoc =
    selectedLoc && verifiedLocations.some((l) => l.id === selectedLoc.id)
      ? selectedLoc
      : verifiedLocations[0] || null;

  useEffect(() => {
    let cancelled = false;

    async function initMap() {
      if (!mapContainerRef.current) return;
      const L = await import("leaflet");
      if (cancelled || !mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          center: [28.0, 84.3],
          zoom: 7,
          minZoom: 6,
          maxZoom: 15,
          maxBounds: [
            [25.8, 79.8],
            [30.8, 88.5],
          ],
          maxBoundsViscosity: 1.0,
          scrollWheelZoom: false,
        });

        L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution: "&copy; OpenStreetMap contributors",
          maxZoom: 18,
        }).addTo(map);

        mapInstanceRef.current = map;
        markersLayerRef.current = L.layerGroup().addTo(map);
        setTimeout(() => {
          map.invalidateSize();
        }, 120);
      }

      const layer = markersLayerRef.current;
      if (!layer) return;
      layer.clearLayers();

      for (const loc of verifiedLocations) {
        const color = CATEGORY_COLORS[loc.category] || "#1ABBCD";
        const marker = L.circleMarker([loc.latitude, loc.longitude], {
          radius: 10,
          fillColor: color,
          color: "#FFFFFF",
          weight: 2.5,
          opacity: 1,
          fillOpacity: 0.92,
        });

        marker.bindTooltip(
          `${loc.district} — ${pickText(loc.title, lang)}`,
          { direction: "top" }
        );

        marker.on("click", () => {
          setSelectedLoc(loc);
        });

        marker.addTo(layer);
      }
    }

    initMap();

    return () => {
      cancelled = true;
    };
  }, [verifiedLocations, lang]);

  useEffect(() => {
    const el = mapContainerRef.current;
    if (!el || typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(() => {
      mapInstanceRef.current?.invalidateSize();
    });
    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  return (
    <div className="space-y-5">
      {/* Category Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
            <Filter className="h-3.5 w-3.5" />
            {lang === "ne" ? "श्रेणी छान्नुहोस्:" : "Filter Category:"}
          </span>
          {(["all", "education", "awareness", "health", "environment"] as const).map(
            (cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    active
                      ? "bg-[#1ABBCD] text-white shadow-xs"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                  }`}
                >
                  {cat === "all"
                    ? lang === "ne"
                      ? "सबै प्रमाणित क्षेत्र"
                      : "All Verified Areas"
                    : pickText(CATEGORY_LABELS[cat], lang)}
                </button>
              );
            }
          )}
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-medium text-[#159EAC] border border-cyan-200">
          <CheckCircle2 className="h-3.5 w-3.5" />
          {lang === "ne"
            ? `${verifiedLocations.length} प्रमाणित स्थान मात्र प्रदर्शित`
            : `Showing ${verifiedLocations.length} Verified Locations Only`}
        </span>
      </div>

      {/* Map + Selected District Panel */}
      <div className="grid gap-6 lg:grid-cols-12 items-start">
        <div className="lg:col-span-8 relative h-[380px] sm:h-[460px] lg:h-[520px] w-full overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
          <div
            ref={mapContainerRef}
            className="h-full w-full"
            style={{ height: "100%", width: "100%" }}
            aria-label="Interactive Map of Nepal showing UYCON activity locations"
          />
        </div>

        <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          {activeLoc ? (
            <div className="space-y-4">
              {activeLoc.photo_url && (
                <div className="overflow-hidden rounded-xl border border-slate-100">
                  <img
                    src={activeLoc.photo_url}
                    alt={pickText(activeLoc.title, lang)}
                    className="h-44 w-full object-cover"
                  />
                </div>
              )}
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {(activeLoc.categories && activeLoc.categories.length > 0
                    ? activeLoc.categories
                    : [activeLoc.category]
                  ).map((cat) => (
                    <span
                      key={cat}
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold text-white"
                      style={{ backgroundColor: CATEGORY_COLORS[cat] }}
                    >
                      {pickText(CATEGORY_LABELS[cat], lang)}
                    </span>
                  ))}
                  <span className="text-xs font-medium text-slate-500">
                    {activeLoc.province}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-lg font-bold text-[#1ABBCD]">
                  {pickText(activeLoc.title, lang)}
                </h3>
                <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-600">
                  <MapPin className="h-3.5 w-3.5 text-[#159EAC]" />
                  {activeLoc.district} • {activeLoc.municipality}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-slate-600">
                {pickText(activeLoc.description, lang)}
              </p>

              <div className="grid grid-cols-2 gap-3 rounded-xl bg-slate-50 p-3 border border-slate-100">
                <div>
                  <span className="block text-[11px] font-medium text-slate-500">
                    {lang === "ne" ? "सञ्चालित कार्यक्रम" : "Programs Conducted"}
                  </span>
                  <span className="font-display text-lg font-bold text-[#1ABBCD]">
                    {activeLoc.programs_count}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-medium text-slate-500">
                    {lang === "ne" ? "प्रमाणित लाभग्राही" : "Verified Beneficiaries"}
                  </span>
                  <span className="font-display text-lg font-bold text-[#159EAC] inline-flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    {activeLoc.beneficiaries_count !== null
                      ? `${activeLoc.beneficiaries_count.toLocaleString()}${
                          activeLoc.beneficiaries_suffix || ""
                        }`
                      : lang === "ne"
                      ? "प्रतीक्षारत"
                      : "Pending"}
                  </span>
                </div>
              </div>

              {activeLoc.project_names && (
                <p className="text-xs text-slate-500">
                  <span className="font-semibold text-slate-700">
                    {lang === "ne" ? "परियोजनाहरू: " : "Projects: "}
                  </span>
                  {activeLoc.project_names}
                </p>
              )}
            </div>
          ) : (
            <div className="flex h-full items-center justify-center text-center text-sm text-slate-500 p-6">
              {lang === "ne"
                ? "यस श्रेणीमा कुनै प्रमाणित स्थान भेटिएन।"
                : "No verified locations available for this filter yet."}
            </div>
          )}

          {/* Quick District Switcher Chips */}
          {verifiedLocations.length > 0 && (
            <div className="mt-4 border-t border-slate-100 pt-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                {lang === "ne" ? "जिल्ला छान्नुहोस्" : "Select District Marker"}
              </p>
              <div className="flex flex-wrap gap-1.5">
                {verifiedLocations.map((loc) => (
                  <button
                    key={loc.id}
                    type="button"
                    onClick={() => setSelectedLoc(loc)}
                    className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                      activeLoc?.id === loc.id
                        ? "bg-[#159EAC] text-white"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {loc.district}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
