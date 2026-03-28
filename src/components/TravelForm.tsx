"use client";

import { useState, useRef } from "react";
import { ChevronDown, ChevronUp, X, Upload, Loader2, ExternalLink } from "lucide-react";
import type { TravelPlace } from "@/data/travels";

interface TravelFormProps {
  initialData?: TravelPlace;
  onSubmit: (data: TravelPlace) => Promise<void>;
  submitLabel: string;
}

function generateId(city: string): string {
  return city
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

const emptyPlace: TravelPlace = {
  id: "",
  city: "",
  country: { tr: "", en: "" },
  lat: 0,
  lng: 0,
  date: "",
  description: { tr: "", en: "" },
  tags: [],
  blog: {
    title: { tr: "", en: "" },
    excerpt: { tr: "", en: "" },
    content: { tr: "", en: "" },
    coverImage: "",
  },
  countryInfo: {
    visa: { tr: "", en: "" },
    currency: "",
    language: "",
    bestTime: { tr: "", en: "" },
    tip: { tr: "", en: "" },
  },
  spotifyPlaylist: "",
};

export default function TravelForm({ initialData, onSubmit, submitLabel }: TravelFormProps) {
  const [data, setData] = useState<TravelPlace>(initialData ?? emptyPlace);
  const [tagsInput, setTagsInput] = useState(initialData?.tags.join(", ") ?? "");
  const [countryInfoOpen, setCountryInfoOpen] = useState(!!initialData?.countryInfo?.currency);
  const [mustVisitOpen, setMustVisitOpen] = useState(!!(initialData?.mustVisit && initialData.mustVisit.length > 0));
  const [whereToStayOpen, setWhereToStayOpen] = useState(!!(initialData?.whereToStay && initialData.whereToStay.length > 0));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const isNew = !initialData;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);

    const id = isNew ? generateId(data.city) : data.id;
    const tags = tagsInput
      .split(",")
      .map((t) => t.trim())
      .filter(Boolean);

    const place: TravelPlace = {
      ...data,
      id,
      tags,
    };

    // Clean up empty optional fields
    if (!place.blog?.title.tr && !place.blog?.title.en) {
      delete place.blog;
    }
    if (!place.countryInfo?.currency && !place.countryInfo?.language) {
      delete place.countryInfo;
    }
    if (!place.spotifyPlaylist) {
      delete place.spotifyPlaylist;
    }
    if (!place.mustVisit || place.mustVisit.length === 0) {
      delete place.mustVisit;
    } else {
      place.mustVisit = place.mustVisit.filter((m) => m.name.trim() !== "");
      if (place.mustVisit.length === 0) delete place.mustVisit;
    }
    if (!place.whereToStay || place.whereToStay.length === 0) {
      delete place.whereToStay;
    } else {
      place.whereToStay = place.whereToStay.filter((m) => m.name.trim() !== "");
      if (place.whereToStay.length === 0) delete place.whereToStay;
    }

    try {
      await onSubmit(place);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Kaydetme basarisiz");
    } finally {
      setSaving(false);
    }
  };

  const [uploadingCover, setUploadingCover] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [uploadingInline, setUploadingInline] = useState<"tr" | "en" | null>(null);
  const coverInputRef = useRef<HTMLInputElement>(null);
  const imageInputRef = useRef<HTMLInputElement>(null);
  const inlineInputRef = useRef<HTMLInputElement>(null);
  const contentTrRef = useRef<HTMLTextAreaElement>(null);
  const contentEnRef = useRef<HTMLTextAreaElement>(null);
  const inlineLangRef = useRef<"tr" | "en">("tr");

  async function uploadFile(file: File, folder: string): Promise<string> {
    const password = sessionStorage.getItem("admin_password") ?? "";
    const form = new FormData();
    form.append("file", file);
    form.append("folder", folder);
    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { Authorization: `Bearer ${password}` },
      body: form,
    });
    if (!res.ok) {
      const err = await res.json();
      throw new Error(err.error ?? "Upload failed");
    }
    const { url } = await res.json();
    return url;
  }

  async function handleCoverUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingCover(true);
    try {
      const folder = data.city ? generateId(data.city) : "uncategorized";
      const url = await uploadFile(file, folder);
      setData({
        ...data,
        blog: { ...(data.blog ?? emptyPlace.blog!), coverImage: url },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingCover(false);
    }
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    try {
      const folder = data.city ? generateId(data.city) : "uncategorized";
      const url = await uploadFile(file, folder);
      setData({ ...data, image: url });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingImage(false);
    }
  }

  function triggerInlineUpload(lang: "tr" | "en") {
    inlineLangRef.current = lang;
    inlineInputRef.current?.click();
  }

  async function handleInlineUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const lang = inlineLangRef.current;
    setUploadingInline(lang);
    try {
      const folder = data.city ? generateId(data.city) : "uncategorized";
      const url = await uploadFile(file, `${folder}/content`);
      const tag = `\n\n![](${url})\n\n`;

      // Insert at cursor position
      const textarea = lang === "tr" ? contentTrRef.current : contentEnRef.current;
      const currentContent = data.blog?.content[lang] ?? "";
      const pos = textarea?.selectionStart ?? currentContent.length;
      const newContent = currentContent.slice(0, pos) + tag + currentContent.slice(pos);

      setData({
        ...data,
        blog: {
          ...(data.blog ?? emptyPlace.blog!),
          content: { ...(data.blog?.content ?? { tr: "", en: "" }), [lang]: newContent },
        },
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploadingInline(null);
      if (inlineInputRef.current) inlineInputRef.current.value = "";
    }
  }

  function insertLink(lang: "tr" | "en") {
    const url = prompt("URL:");
    if (!url) return;
    const text = prompt("Link metni / Link text:") || url;
    const tag = `[${text}](${url})`;

    const textarea = lang === "tr" ? contentTrRef.current : contentEnRef.current;
    const currentContent = data.blog?.content[lang] ?? "";
    const pos = textarea?.selectionStart ?? currentContent.length;
    const newContent = currentContent.slice(0, pos) + tag + currentContent.slice(pos);

    setData({
      ...data,
      blog: {
        ...(data.blog ?? emptyPlace.blog!),
        content: { ...(data.blog?.content ?? { tr: "", en: "" }), [lang]: newContent },
      },
    });
  }

  const inputClass = "w-full px-3 py-2 rounded-lg bg-background border border-card-border text-foreground focus:outline-none focus:ring-2 focus:ring-accent text-sm";
  const labelClass = "block text-sm font-medium text-foreground mb-1";
  const textareaClass = `${inputClass} min-h-[80px] resize-y`;

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {error && (
        <div className="p-3 rounded-lg bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-sm">
          {error}
        </div>
      )}

      {/* Basic Info */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading text-foreground border-b border-card-border pb-2">
          Temel Bilgiler
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Sehir</label>
            <input
              type="text"
              value={data.city}
              onChange={(e) => setData({ ...data, city: e.target.value })}
              className={inputClass}
              required
              placeholder="Bangkok"
            />
          </div>
          <div>
            <label className={labelClass}>ID</label>
            <input
              type="text"
              value={isNew ? generateId(data.city) : data.id}
              disabled
              className={`${inputClass} opacity-60`}
            />
          </div>
          <div>
            <label className={labelClass}>Ulke (TR)</label>
            <input
              type="text"
              value={data.country.tr}
              onChange={(e) => setData({ ...data, country: { ...data.country, tr: e.target.value } })}
              className={inputClass}
              required
              placeholder="Tayland"
            />
          </div>
          <div>
            <label className={labelClass}>Country (EN)</label>
            <input
              type="text"
              value={data.country.en}
              onChange={(e) => setData({ ...data, country: { ...data.country, en: e.target.value } })}
              className={inputClass}
              required
              placeholder="Thailand"
            />
          </div>
          <div>
            <label className={labelClass}>Enlem (Lat)</label>
            <input
              type="number"
              step="any"
              value={data.lat || ""}
              onChange={(e) => setData({ ...data, lat: parseFloat(e.target.value) || 0 })}
              className={inputClass}
              required
              placeholder="13.7563"
            />
          </div>
          <div>
            <label className={labelClass}>Boylam (Lng)</label>
            <input
              type="number"
              step="any"
              value={data.lng || ""}
              onChange={(e) => setData({ ...data, lng: parseFloat(e.target.value) || 0 })}
              className={inputClass}
              required
              placeholder="100.5018"
            />
          </div>
          <div>
            <label className={labelClass}>Tarih</label>
            <input
              type="text"
              value={data.date}
              onChange={(e) => setData({ ...data, date: e.target.value })}
              className={inputClass}
              required
              placeholder="2025-05"
            />
          </div>
        </div>
        <div>
          <label className={labelClass}>Ana Gorsel</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => imageInputRef.current?.click()}
              disabled={uploadingImage}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-card-border text-sm text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer disabled:opacity-50"
            >
              {uploadingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploadingImage ? "Yukleniyor..." : "Fotograf Sec"}
            </button>
            <input
              ref={imageInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleImageUpload}
              className="hidden"
            />
            {data.image && (
              <span className="text-xs text-muted truncate max-w-[200px]">{data.image.split("/").pop()}</span>
            )}
          </div>
          {data.image && (
            <img src={data.image} alt="Preview" className="mt-2 w-48 h-32 object-cover rounded-lg" />
          )}
        </div>
      </section>

      {/* Description */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading text-foreground border-b border-card-border pb-2">
          Aciklama
        </h2>
        <div>
          <label className={labelClass}>Aciklama (TR)</label>
          <textarea
            value={data.description.tr}
            onChange={(e) => setData({ ...data, description: { ...data.description, tr: e.target.value } })}
            className={textareaClass}
            placeholder="Kisa aciklama..."
          />
        </div>
        <div>
          <label className={labelClass}>Description (EN)</label>
          <textarea
            value={data.description.en}
            onChange={(e) => setData({ ...data, description: { ...data.description, en: e.target.value } })}
            className={textareaClass}
            placeholder="Short description..."
          />
        </div>
      </section>

      {/* Tags */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading text-foreground border-b border-card-border pb-2">
          Etiketler
        </h2>
        <div>
          <label className={labelClass}>Etiketler (virgul ile ayirin)</label>
          <input
            type="text"
            value={tagsInput}
            onChange={(e) => setTagsInput(e.target.value)}
            className={inputClass}
            placeholder="culture, food, history"
          />
          {tagsInput && (
            <div className="flex gap-1 mt-2 flex-wrap">
              {tagsInput.split(",").map((t) => t.trim()).filter(Boolean).map((tag) => (
                <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-accent-light text-accent">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Blog */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading text-foreground border-b border-card-border pb-2">
          Blog Yazisi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Baslik (TR)</label>
            <input
              type="text"
              value={data.blog?.title.tr ?? ""}
              onChange={(e) =>
                setData({
                  ...data,
                  blog: { ...(data.blog ?? emptyPlace.blog!), title: { ...(data.blog?.title ?? { tr: "", en: "" }), tr: e.target.value } },
                })
              }
              className={inputClass}
              placeholder="Sehir: Alt Baslik"
            />
          </div>
          <div>
            <label className={labelClass}>Title (EN)</label>
            <input
              type="text"
              value={data.blog?.title.en ?? ""}
              onChange={(e) =>
                setData({
                  ...data,
                  blog: { ...(data.blog ?? emptyPlace.blog!), title: { ...(data.blog?.title ?? { tr: "", en: "" }), en: e.target.value } },
                })
              }
              className={inputClass}
              placeholder="City: Subtitle"
            />
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Ozet (TR)</label>
            <textarea
              value={data.blog?.excerpt.tr ?? ""}
              onChange={(e) =>
                setData({
                  ...data,
                  blog: { ...(data.blog ?? emptyPlace.blog!), excerpt: { ...(data.blog?.excerpt ?? { tr: "", en: "" }), tr: e.target.value } },
                })
              }
              className={textareaClass}
              placeholder="Blog ozeti..."
            />
          </div>
          <div>
            <label className={labelClass}>Excerpt (EN)</label>
            <textarea
              value={data.blog?.excerpt.en ?? ""}
              onChange={(e) =>
                setData({
                  ...data,
                  blog: { ...(data.blog ?? emptyPlace.blog!), excerpt: { ...(data.blog?.excerpt ?? { tr: "", en: "" }), en: e.target.value } },
                })
              }
              className={textareaClass}
              placeholder="Blog excerpt..."
            />
          </div>
        </div>
        {/* Hidden shared file input for inline images */}
        <input
          ref={inlineInputRef}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          onChange={handleInlineUpload}
          className="hidden"
        />
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className={labelClass}>Icerik (TR)</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => insertLink("tr")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-card-border text-xs text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3 h-3" />
                Link Ekle
              </button>
              <button
                type="button"
                onClick={() => triggerInlineUpload("tr")}
                disabled={uploadingInline === "tr"}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-card-border text-xs text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer disabled:opacity-50"
              >
                {uploadingInline === "tr" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                {uploadingInline === "tr" ? "Yukleniyor..." : "Gorsel Ekle"}
              </button>
            </div>
          </div>
          <textarea
            ref={contentTrRef}
            value={data.blog?.content.tr ?? ""}
            onChange={(e) =>
              setData({
                ...data,
                blog: { ...(data.blog ?? emptyPlace.blog!), content: { ...(data.blog?.content ?? { tr: "", en: "" }), tr: e.target.value } },
              })
            }
            className={`${inputClass} min-h-[200px] resize-y`}
            placeholder="Blog icerigi (paragraflar arasinda bos satir birakin)..."
          />
        </div>
        <div>
          <div className="flex items-center justify-between mb-1">
            <label className={labelClass}>Content (EN)</label>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => insertLink("en")}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-card-border text-xs text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer"
              >
                <ExternalLink className="w-3 h-3" />
                Add Link
              </button>
              <button
                type="button"
                onClick={() => triggerInlineUpload("en")}
                disabled={uploadingInline === "en"}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md border border-card-border text-xs text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer disabled:opacity-50"
              >
                {uploadingInline === "en" ? <Loader2 className="w-3 h-3 animate-spin" /> : <Upload className="w-3 h-3" />}
                {uploadingInline === "en" ? "Uploading..." : "Add Image"}
              </button>
            </div>
          </div>
          <textarea
            ref={contentEnRef}
            value={data.blog?.content.en ?? ""}
            onChange={(e) =>
              setData({
                ...data,
                blog: { ...(data.blog ?? emptyPlace.blog!), content: { ...(data.blog?.content ?? { tr: "", en: "" }), en: e.target.value } },
              })
            }
            className={`${inputClass} min-h-[200px] resize-y`}
            placeholder="Blog content (leave empty lines between paragraphs)..."
          />
        </div>
        <div>
          <label className={labelClass}>Kapak Gorseli</label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              disabled={uploadingCover}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-dashed border-card-border text-sm text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer disabled:opacity-50"
            >
              {uploadingCover ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploadingCover ? "Yukleniyor..." : "Fotograf Sec"}
            </button>
            <input
              ref={coverInputRef}
              type="file"
              accept="image/jpeg,image/png,image/webp,image/avif"
              onChange={handleCoverUpload}
              className="hidden"
            />
            {data.blog?.coverImage && (
              <span className="text-xs text-muted truncate max-w-[200px]">{data.blog.coverImage.split("/").pop()}</span>
            )}
          </div>
          {data.blog?.coverImage && (
            <img src={data.blog.coverImage} alt="Preview" className="mt-2 w-48 h-32 object-cover rounded-lg" />
          )}
        </div>
      </section>

      {/* Country Info - Collapsible */}
      <section className="space-y-4">
        <button
          type="button"
          onClick={() => setCountryInfoOpen(!countryInfoOpen)}
          className="flex items-center gap-2 text-xl font-heading text-foreground border-b border-card-border pb-2 w-full text-left cursor-pointer"
        >
          Ulke Bilgileri
          {countryInfoOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {countryInfoOpen && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Vize (TR)</label>
                <input
                  type="text"
                  value={data.countryInfo?.visa.tr ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), visa: { ...(data.countryInfo?.visa ?? { tr: "", en: "" }), tr: e.target.value } },
                    })
                  }
                  className={inputClass}
                  placeholder="Vize bilgisi..."
                />
              </div>
              <div>
                <label className={labelClass}>Visa (EN)</label>
                <input
                  type="text"
                  value={data.countryInfo?.visa.en ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), visa: { ...(data.countryInfo?.visa ?? { tr: "", en: "" }), en: e.target.value } },
                    })
                  }
                  className={inputClass}
                  placeholder="Visa info..."
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Para Birimi</label>
                <input
                  type="text"
                  value={data.countryInfo?.currency ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), currency: e.target.value },
                    })
                  }
                  className={inputClass}
                  placeholder="Thai Baht (THB)"
                />
              </div>
              <div>
                <label className={labelClass}>Dil</label>
                <input
                  type="text"
                  value={data.countryInfo?.language ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), language: e.target.value },
                    })
                  }
                  className={inputClass}
                  placeholder="Thai, English"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>En Iyi Zaman (TR)</label>
                <input
                  type="text"
                  value={data.countryInfo?.bestTime.tr ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), bestTime: { ...(data.countryInfo?.bestTime ?? { tr: "", en: "" }), tr: e.target.value } },
                    })
                  }
                  className={inputClass}
                  placeholder="Kasim - Subat"
                />
              </div>
              <div>
                <label className={labelClass}>Best Time (EN)</label>
                <input
                  type="text"
                  value={data.countryInfo?.bestTime.en ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), bestTime: { ...(data.countryInfo?.bestTime ?? { tr: "", en: "" }), en: e.target.value } },
                    })
                  }
                  className={inputClass}
                  placeholder="November - February"
                />
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Ipucu (TR)</label>
                <textarea
                  value={data.countryInfo?.tip.tr ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), tip: { ...(data.countryInfo?.tip ?? { tr: "", en: "" }), tr: e.target.value } },
                    })
                  }
                  className={textareaClass}
                  placeholder="Seyahat ipucu..."
                />
              </div>
              <div>
                <label className={labelClass}>Tip (EN)</label>
                <textarea
                  value={data.countryInfo?.tip.en ?? ""}
                  onChange={(e) =>
                    setData({
                      ...data,
                      countryInfo: { ...(data.countryInfo ?? emptyPlace.countryInfo!), tip: { ...(data.countryInfo?.tip ?? { tr: "", en: "" }), en: e.target.value } },
                    })
                  }
                  className={textareaClass}
                  placeholder="Travel tip..."
                />
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Must Visit - Collapsible */}
      <section className="space-y-4">
        <button
          type="button"
          onClick={() => setMustVisitOpen(!mustVisitOpen)}
          className="flex items-center gap-2 text-xl font-heading text-foreground border-b border-card-border pb-2 w-full text-left cursor-pointer"
        >
          Must Visit
          {mustVisitOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {mustVisitOpen && (
          <div className="space-y-4">
            {(data.mustVisit ?? []).map((item, idx) => (
              <div key={idx} className="relative border border-card-border rounded-lg p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...(data.mustVisit ?? [])];
                    updated.splice(idx, 1);
                    setData({ ...data, mustVisit: updated });
                  }}
                  className="absolute top-2 right-2 p-1 text-muted hover:text-red-500 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div>
                  <label className={labelClass}>Yer Adi</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => {
                      const updated = [...(data.mustVisit ?? [])];
                      updated[idx] = { ...updated[idx], name: e.target.value };
                      setData({ ...data, mustVisit: updated });
                    }}
                    className={inputClass}
                    placeholder="Angkor Wat"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Aciklama (TR)</label>
                    <input
                      type="text"
                      value={item.description.tr}
                      onChange={(e) => {
                        const updated = [...(data.mustVisit ?? [])];
                        updated[idx] = { ...updated[idx], description: { ...updated[idx].description, tr: e.target.value } };
                        setData({ ...data, mustVisit: updated });
                      }}
                      className={inputClass}
                      placeholder="Turkce aciklama..."
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Description (EN)</label>
                    <input
                      type="text"
                      value={item.description.en}
                      onChange={(e) => {
                        const updated = [...(data.mustVisit ?? [])];
                        updated[idx] = { ...updated[idx], description: { ...updated[idx].description, en: e.target.value } };
                        setData({ ...data, mustVisit: updated });
                      }}
                      className={inputClass}
                      placeholder="English description..."
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Google Maps URL</label>
                  <input
                    type="text"
                    value={item.googleMapsUrl}
                    onChange={(e) => {
                      const updated = [...(data.mustVisit ?? [])];
                      updated[idx] = { ...updated[idx], googleMapsUrl: e.target.value };
                      setData({ ...data, mustVisit: updated });
                    }}
                    className={inputClass}
                    placeholder="https://maps.google.com/?q=..."
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                const updated = [...(data.mustVisit ?? []), { name: "", description: { tr: "", en: "" }, googleMapsUrl: "" }];
                setData({ ...data, mustVisit: updated });
              }}
              className="px-4 py-2 rounded-lg border border-dashed border-card-border text-sm text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer"
            >
              + Yeni Ekle
            </button>
          </div>
        )}
      </section>

      {/* Where to Stay - Collapsible */}
      <section className="space-y-4">
        <button
          type="button"
          onClick={() => setWhereToStayOpen(!whereToStayOpen)}
          className="flex items-center gap-2 text-xl font-heading text-foreground border-b border-card-border pb-2 w-full text-left cursor-pointer"
        >
          Where to Stay
          {whereToStayOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </button>
        {whereToStayOpen && (
          <div className="space-y-4">
            {(data.whereToStay ?? []).map((item, idx) => (
              <div key={idx} className="relative border border-card-border rounded-lg p-4 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const updated = [...(data.whereToStay ?? [])];
                    updated.splice(idx, 1);
                    setData({ ...data, whereToStay: updated });
                  }}
                  className="absolute top-2 right-2 p-1 text-muted hover:text-red-500 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
                <div>
                  <label className={labelClass}>Konaklama Adi</label>
                  <input
                    type="text"
                    value={item.name}
                    onChange={(e) => {
                      const updated = [...(data.whereToStay ?? [])];
                      updated[idx] = { ...updated[idx], name: e.target.value };
                      setData({ ...data, whereToStay: updated });
                    }}
                    className={inputClass}
                    placeholder="Zostel Delhi"
                  />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Aciklama (TR)</label>
                    <input
                      type="text"
                      value={item.description.tr}
                      onChange={(e) => {
                        const updated = [...(data.whereToStay ?? [])];
                        updated[idx] = { ...updated[idx], description: { ...updated[idx].description, tr: e.target.value } };
                        setData({ ...data, whereToStay: updated });
                      }}
                      className={inputClass}
                      placeholder="Turkce aciklama..."
                    />
                  </div>
                  <div>
                    <label className={labelClass}>Description (EN)</label>
                    <input
                      type="text"
                      value={item.description.en}
                      onChange={(e) => {
                        const updated = [...(data.whereToStay ?? [])];
                        updated[idx] = { ...updated[idx], description: { ...updated[idx].description, en: e.target.value } };
                        setData({ ...data, whereToStay: updated });
                      }}
                      className={inputClass}
                      placeholder="English description..."
                    />
                  </div>
                </div>
                <div>
                  <label className={labelClass}>Google Maps URL</label>
                  <input
                    type="text"
                    value={item.googleMapsUrl}
                    onChange={(e) => {
                      const updated = [...(data.whereToStay ?? [])];
                      updated[idx] = { ...updated[idx], googleMapsUrl: e.target.value };
                      setData({ ...data, whereToStay: updated });
                    }}
                    className={inputClass}
                    placeholder="https://maps.google.com/?q=..."
                  />
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => {
                const updated = [...(data.whereToStay ?? []), { name: "", description: { tr: "", en: "" }, googleMapsUrl: "" }];
                setData({ ...data, whereToStay: updated });
              }}
              className="px-4 py-2 rounded-lg border border-dashed border-card-border text-sm text-muted hover:text-foreground hover:border-accent transition-colors cursor-pointer"
            >
              + Yeni Ekle
            </button>
          </div>
        )}
      </section>

      {/* Spotify */}
      <section className="space-y-4">
        <h2 className="text-xl font-heading text-foreground border-b border-card-border pb-2">
          Muzik
        </h2>
        <div>
          <label className={labelClass}>Spotify Playlist Embed URL</label>
          <input
            type="text"
            value={data.spotifyPlaylist ?? ""}
            onChange={(e) => setData({ ...data, spotifyPlaylist: e.target.value })}
            className={inputClass}
            placeholder="https://open.spotify.com/embed/playlist/..."
          />
        </div>
      </section>

      {/* Submit */}
      <div className="flex items-center gap-4 pt-4 border-t border-card-border">
        <button
          type="submit"
          disabled={saving}
          className="px-6 py-2.5 rounded-lg bg-cta hover:bg-cta-hover text-white font-medium transition-colors disabled:opacity-50 cursor-pointer"
        >
          {saving ? "Kaydediliyor..." : submitLabel}
        </button>
        <a
          href="/admin"
          className="px-6 py-2.5 rounded-lg border border-card-border text-muted hover:text-foreground transition-colors"
        >
          Iptal
        </a>
      </div>
    </form>
  );
}
