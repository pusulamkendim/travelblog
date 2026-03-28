"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { TravelPlace } from "@/data/travels";
import { Pencil, Trash2, Plus, MapPin } from "lucide-react";

export default function AdminPage() {
  const [travels, setTravels] = useState<TravelPlace[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchTravels = async () => {
    const res = await fetch("/api/travels");
    if (res.ok) {
      const data = await res.json();
      setTravels(data);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchTravels();
  }, []);

  const handleDelete = async (id: string, city: string) => {
    if (!confirm(`"${city}" silinecek. Emin misiniz?`)) return;
    const password = sessionStorage.getItem("admin_password");
    const res = await fetch(`/api/travels/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${password}` },
    });
    if (res.ok) {
      setTravels((prev) => prev.filter((t) => t.id !== id));
    } else {
      const data = await res.json();
      alert(data.error || "Silme basarisiz");
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-heading text-foreground">Seyahat Yerleri</h1>
          <p className="text-muted mt-1">{travels.length} yer kayitli</p>
        </div>
        <Link
          href="/admin/new"
          className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cta hover:bg-cta-hover text-white font-medium transition-colors"
        >
          <Plus className="w-4 h-4" />
          Yeni Ekle
        </Link>
      </div>

      <div className="space-y-3">
        {travels.map((place) => (
          <div
            key={place.id}
            className="flex items-center justify-between p-4 bg-card border border-card-border rounded-xl hover:border-accent/40 transition-colors"
          >
            <div className="flex items-center gap-4 min-w-0">
              {place.blog?.coverImage && (
                <img
                  src={place.blog.coverImage}
                  alt={place.city}
                  className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
                />
              )}
              <div className="min-w-0">
                <h3 className="text-foreground font-medium truncate">
                  {place.city}
                </h3>
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="w-3 h-3" />
                  <span>{place.country.tr}</span>
                  <span>·</span>
                  <span>{place.date}</span>
                </div>
                {place.tags.length > 0 && (
                  <div className="flex gap-1 mt-1">
                    {place.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs px-2 py-0.5 rounded-full bg-accent-light text-accent"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0 ml-4">
              <Link
                href={`/admin/edit/${place.id}`}
                className="p-2 rounded-lg hover:bg-accent-light text-muted hover:text-accent transition-colors"
                title="Duzenle"
              >
                <Pencil className="w-4 h-4" />
              </Link>
              <button
                onClick={() => handleDelete(place.id, place.city)}
                className="p-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 text-muted hover:text-red-500 transition-colors cursor-pointer"
                title="Sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {travels.length === 0 && (
        <div className="text-center py-16 text-muted">
          <MapPin className="w-12 h-12 mx-auto mb-4 opacity-30" />
          <p>Henuz kayitli yer yok.</p>
          <Link href="/admin/new" className="text-accent hover:underline mt-2 inline-block">
            Ilk yeri ekleyin
          </Link>
        </div>
      )}
    </div>
  );
}
