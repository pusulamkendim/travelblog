"use client";

import { MapContainer, TileLayer, Marker, Polyline, useMap } from "react-leaflet";
import L from "leaflet";
import { useEffect } from "react";
import type { TravelPlace } from "@/data/travels";
import "leaflet/dist/leaflet.css";

function createMarkerIcon(isActive: boolean) {
  return L.divIcon({
    className: "custom-marker",
    html: `<div class="marker-dot ${isActive ? "active" : ""}"></div>`,
    iconSize: [14, 14],
    iconAnchor: [7, 7],
  });
}

function FlyToPlace({ place }: { place: TravelPlace | null }) {
  const map = useMap();
  useEffect(() => {
    if (place) {
      map.flyTo([place.lat, place.lng], 6, { duration: 1.2 });
    }
  }, [place, map]);
  return null;
}

interface MapViewProps {
  places: TravelPlace[];
  selectedPlace: TravelPlace | null;
  onSelectPlace: (place: TravelPlace) => void;
  isDark: boolean;
}

export default function MapView({ places, selectedPlace, onSelectPlace, isDark }: MapViewProps) {
  const sortedPlaces = [...places].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  const polylinePositions = sortedPlaces.map(
    (p) => [p.lat, p.lng] as [number, number]
  );

  const watercolorUrl = "https://tiles.stadiamaps.com/tiles/stamen_watercolor/{z}/{x}/{y}.jpg";
  const labelsUrl = isDark
    ? "https://{s}.basemaps.cartocdn.com/dark_only_labels/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/light_only_labels/{z}/{x}/{y}{r}.png";

  return (
    <MapContainer
      center={[20, 90]}
      zoom={4}
      minZoom={2}
      maxZoom={15}
      className="h-full w-full"
      zoomControl={false}
      attributionControl={true}
    >
      <TileLayer
        attribution='&copy; <a href="https://stamen.com/">Stamen</a> &copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>'
        url={watercolorUrl}
      />
      <TileLayer
        url={labelsUrl}
        opacity={0.6}
      />
      <Polyline
        positions={polylinePositions}
        pathOptions={{
          color: "#F97316",
          weight: 2.5,
          opacity: 0.6,
          dashArray: "8 10",
        }}
      />
      {places.map((place) => (
        <Marker
          key={place.id}
          position={[place.lat, place.lng]}
          icon={createMarkerIcon(selectedPlace?.id === place.id)}
          eventHandlers={{
            click: () => onSelectPlace(place),
          }}
        />
      ))}
      <FlyToPlace place={selectedPlace} />
    </MapContainer>
  );
}
