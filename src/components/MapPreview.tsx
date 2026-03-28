"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  MapContainer,
  TileLayer,
  Marker,
  Polyline,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import type { TravelPlace } from "@/data/travels";
import { useLanguage } from "@/i18n";
import ScrollReveal from "@/components/ScrollReveal";
import "leaflet/dist/leaflet.css";

function createDot(city: string, showLabel: boolean) {
  return L.divIcon({
    className: "custom-marker",
    html: `
      <div class="marker-dot-preview">
        <div class="marker-pulse"></div>
      </div>
      <div class="marker-label${showLabel ? " marker-label--visible" : ""}">${city}</div>
    `,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

/**
 * Greedy label placement: walk through places and only allow a label
 * if no already-labelled place is within the minimum distance.
 * At zoom 4 ≈ 11px per degree, labels are ~80px wide → ~7° clearance needed.
 */
function pickVisibleLabels(
  sorted: TravelPlace[],
  minLatDist = 2.5,
  minLngDist = 5,
): Set<string> {
  const visible = new Set<string>();
  const placed: { lat: number; lng: number }[] = [];

  for (const p of sorted) {
    const tooClose = placed.some(
      (q) =>
        Math.abs(p.lat - q.lat) < minLatDist &&
        Math.abs(p.lng - q.lng) < minLngDist,
    );
    if (!tooClose) {
      visible.add(p.id);
      placed.push({ lat: p.lat, lng: p.lng });
    }
  }
  return visible;
}

/* Animated plane that flies along the polyline */
function FlyingPlane({ positions }: { positions: [number, number][] }) {
  const map = useMap();

  useEffect(() => {
    if (positions.length < 2) return;

    const planeIcon = L.divIcon({
      className: "plane-icon",
      html: `<div class="plane-wrapper">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="36" height="36">
          <path d="M16 2 L18 10 L28 13 L28 15 L18 14 L18 24 L22 27 L22 29 L16 27 L10 29 L10 27 L14 24 L14 14 L4 15 L4 13 L14 10 Z" fill="#F97316" stroke="#c2410c" stroke-width="0.8" stroke-linejoin="round"/>
          <path d="M15 5 L16 2 L17 5 L17 10 L15 10 Z" fill="#FB923C"/>
          <ellipse cx="16" cy="8" rx="1.2" ry="1.8" fill="#7dd3fc" stroke="#0ea5e9" stroke-width="0.5" opacity="0.9"/>
        </svg>
        <div class="plane-trail"></div>
      </div>`,
      iconSize: [36, 36],
      iconAnchor: [18, 18],
    });

    const marker = L.marker(positions[0], {
      icon: planeIcon,
      zIndexOffset: 1000,
    }).addTo(map);

    let segmentIndex = 0;
    let progress = 0;
    const speed = 0.005;
    let animId: number;

    function animate() {
      progress += speed;
      if (progress >= 1) {
        progress = 0;
        segmentIndex = (segmentIndex + 1) % (positions.length - 1);
      }

      const from = positions[segmentIndex];
      const to = positions[segmentIndex + 1];
      const lat = from[0] + (to[0] - from[0]) * progress;
      const lng = from[1] + (to[1] - from[1]) * progress;
      marker.setLatLng([lat, lng]);

      // Rotate inner wrapper — SVG nose points up (y=0)
      // Screen: lng→right (x), lat→up (inverted y)
      const dx = to[1] - from[1];
      const dy = -(to[0] - from[0]);
      const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
      const wrapper = marker.getElement()?.querySelector(".plane-wrapper") as HTMLElement | null;
      if (wrapper) {
        wrapper.style.transform = `rotate(${angle + 90}deg)`;
      }

      animId = requestAnimationFrame(animate);
    }

    animId = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(animId);
      marker.remove();
    };
  }, [map, positions]);

  return null;
}

interface MapPreviewProps {
  places: TravelPlace[];
  isDark: boolean;
}

export default function MapPreview({ places, isDark }: MapPreviewProps) {
  const { t } = useLanguage();

  const sorted = [...places].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
  const positions = sorted.map((p) => [p.lat, p.lng] as [number, number]);
  const visibleLabels = pickVisibleLabels(sorted);

  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal variant="fadeIn" duration={0.7}>
        <div className="relative rounded-2xl overflow-hidden border border-card-border shadow-2xl shadow-accent/5">
          <div className="h-[450px]">
            <MapContainer
              center={[15, 90]}
              zoom={4}
              minZoom={2}
              maxZoom={10}
              className="h-full w-full"
              zoomControl={false}
              attributionControl={false}
              scrollWheelZoom={false}
              dragging={false}
            >
              <TileLayer url="https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg" />
              <Polyline
                positions={positions}
                pathOptions={{
                  color: "#F97316",
                  weight: 2.5,
                  opacity: 0.6,
                  dashArray: "6 8",
                }}
              />
              {sorted.map((p) => (
                <Marker
                  key={p.id}
                  position={[p.lat, p.lng]}
                  icon={createDot(p.city, visibleLabels.has(p.id))}
                />
              ))}
              <FlyingPlane positions={positions} />
            </MapContainer>
          </div>

          {/* Overlay CTA */}
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 via-transparent to-transparent flex items-end justify-center pb-10">
            <Link
              href="/map"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-cta text-white font-medium text-sm hover:bg-cta-hover transition-colors shadow-lg shadow-cta/25 cursor-pointer"
            >
              {t.mapPreview.cta}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
