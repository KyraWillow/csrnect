"use client";

import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import type { CsrPoint } from "./csr-map-types";

const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

export default function MapInner({ points }: { points: CsrPoint[] }) {
  useEffect(() => {
    L.Marker.prototype.options.icon = defaultIcon;
  }, []);

  return (
    <MapContainer
      center={[-7.161, 112.61]}
      zoom={11}
      scrollWheelZoom={false}
      className="h-80 w-full z-0 sm:h-115"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {points.map((p) => (
        <Marker key={p.id} position={[p.lat, p.lng]} icon={defaultIcon}>
          <Popup>
            <div className="max-w-56 space-y-1.5 break-words p-1 font-sans text-xs sm:max-w-xs">
              <div className="font-bold text-sm text-zinc-900">
                {p.namaProgram}
              </div>
              <div className="text-zinc-600 font-medium">{p.perusahaan}</div>
              <div className="flex items-center gap-2 pt-1">
                <span className="bg-zinc-100 text-zinc-800 font-semibold px-2 py-0.5 rounded border border-zinc-200">
                  {p.kategori}
                </span>
                <span className="font-bold text-zinc-900">{p.nominal}</span>
              </div>
              <div className="text-zinc-500 pt-1 border-t border-zinc-200 mt-1.5">
                Kec. {p.kecamatan} &bull; {p.tanggal}
              </div>
              {p.locationSource === "district" && (
                <div className="text-amber-700 text-[11px]">
                  Lokasi perkiraan titik tengah kecamatan
                </div>
              )}
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
