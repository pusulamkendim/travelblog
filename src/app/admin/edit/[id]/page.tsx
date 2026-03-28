"use client";

import { useEffect, useState } from "react";
import { useRouter, useParams } from "next/navigation";
import TravelForm from "@/components/TravelForm";
import type { TravelPlace } from "@/data/travels";

export default function EditPlacePage() {
  const router = useRouter();
  const params = useParams();
  const id = params.id as string;

  const [place, setPlace] = useState<TravelPlace | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const fetchPlace = async () => {
      const res = await fetch("/api/travels");
      if (res.ok) {
        const travels: TravelPlace[] = await res.json();
        const found = travels.find((t) => t.id === id);
        if (found) {
          setPlace(found);
        } else {
          setNotFound(true);
        }
      }
      setLoading(false);
    };
    fetchPlace();
  }, [id]);

  const handleSubmit = async (updatedPlace: TravelPlace) => {
    const password = sessionStorage.getItem("admin_password");

    const res = await fetch(`/api/travels/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${password}`,
      },
      body: JSON.stringify(updatedPlace),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Guncelleme basarisiz");
    }

    router.push("/admin");
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="text-center py-16">
        <h1 className="text-2xl font-heading text-foreground mb-2">Bulunamadi</h1>
        <p className="text-muted mb-4">&quot;{id}&quot; ID&apos;li yer bulunamadi.</p>
        <a href="/admin" className="text-accent hover:underline">
          Listeye don
        </a>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-heading text-foreground mb-8">
        Duzenle: {place?.city}
      </h1>
      {place && <TravelForm initialData={place} onSubmit={handleSubmit} submitLabel="Guncelle" />}
    </div>
  );
}
