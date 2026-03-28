"use client";

import { useRouter } from "next/navigation";
import TravelForm from "@/components/TravelForm";
import type { TravelPlace } from "@/data/travels";

export default function NewPlacePage() {
  const router = useRouter();

  const handleSubmit = async (place: TravelPlace) => {
    const password = sessionStorage.getItem("admin_password");

    const res = await fetch("/api/travels", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${password}`,
      },
      body: JSON.stringify(place),
    });

    if (!res.ok) {
      const data = await res.json();
      throw new Error(data.error || "Kaydetme basarisiz");
    }

    router.push("/admin");
  };

  return (
    <div>
      <h1 className="text-3xl font-heading text-foreground mb-8">Yeni Yer Ekle</h1>
      <TravelForm onSubmit={handleSubmit} submitLabel="Kaydet" />
    </div>
  );
}
