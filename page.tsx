"use client";

import React, { useState, useRef } from "react";
import {
  Sparkles,
  Upload,
  Image as ImageIcon,
  Copy,
  Check,
  Wand2,
  SlidersHorizontal,
  Download,
  Menu,
  X,
  ArrowUpRight,
  Layers,
  Camera,
} from "lucide-react";

type Category = "All" | "Portraits" | "Cinematic" | "Cyberpunk" | "Product" | "Retouch";

interface PromptItem {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  prompt: string;
  badge: string;
  gradient: string;
}

const CATEGORIES: Category[] = [
  "All",
  "Portraits",
  "Cinematic",
  "Cyberpunk",
  "Product",
  "Retouch",
];

const PROMPTS: PromptItem[] = [
  {
    id: "p1",
    title: "Golden Hour Editorial Portrait",
    category: "Portraits",
    badge: "85mm f/1.4",
    gradient: "from-amber-500/20 via-orange-500/10 to-zinc-900",
    prompt:
      "Transform into a warm golden hour editorial portrait, 85mm f/1.4 lens, soft rim light, natural skin texture, shallow depth of field, Kodak Portra 400 color grading, subtle film grain, 8k photorealistic.",
  },
  {
    id: "p2",
    title: "Neon Rain Tokyo Street",
    category: "Cyberpunk",
    badge: "Neon Noir",
    gradient: "from-fuchsia-500/20 via-cyan-500/10 to-zinc-900",
    prompt:
      "Restyle background into a rain-slicked Tokyo alley at midnight, vibrant magenta and cyan neon reflections, volumetric mist, anamorphic lens flare, moody high-contrast cyberpunk aesthetic.",
  },
  {
    id: "p3",
    title: "Anamorphic Film Still",
    category: "Cinematic",
    badge: "35mm Cinema",
    gradient: "from-teal-500/20 via-emerald-500/10 to-zinc-900",
    prompt:
      "Grade as a 35mm widescreen cinematic movie still, teal and orange color palette, dramatic chiaroscuro lighting, soft atmospheric haze, subtle halation on highlights, crisp subject focus.",
  },
  {
    id: "p4",
    title: "Luxury Studio Product Shot",
    category: "Product",
    badge: "Commercial",
    gradient: "from-indigo-500/20 via-violet-500/10 to-zinc-900",
    prompt:
      "Place subject on a matte black obsidian pedestal with dramatic overhead softbox lighting, crisp specular edge highlights, minimal architectural shadows, commercial advertising photography.",
  },
  {
    id: "p5",
    title: "Magazine Skin & Lighting Retouch",
    category: "Retouch",
    badge: "Pro Grade",
    gradient: "from-rose-500/20 via-pink-500/10 to-zinc-900",
    prompt:
      "High-end beauty retouch preserving natural pores and micro-texture, balanced studio key light, clean catchlights in eyes, removed stray hairs and background distractions, neutral color balance.",
  },
  {
    id: "p6",
    title: "Moody Monochrome Studio",
    category: "Portraits",
    badge: "Ilford HP5",
    gradient: "from-zinc-400/20 via-neutral-500/10 to-zinc-900",
    prompt:
      "Convert to fine-art black and white studio portrait, deep rich blacks, silver gelatin contrast curve, single Rembrandt directional light source, timeless editorial look.",
  },
];

export default function RonnyEditHomePage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<Category>("All");
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Studio State
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [fileName, setFileName] = useState<string>("");
  const [activePrompt, setActivePrompt] = useState<string>(PROMPTS[0].prompt);
  const [enhanceStrength, setEnhanceStrength] = useState<number>(75);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const filteredPrompts =
    selectedCategory === "All"
      ? PROMPTS
      : PROMPTS.filter((item) => item.category === selectedCategory);

  const handleCopyPrompt = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const handleFileChange = (file?: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    setFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => setPreviewUrl(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleSimulateRender = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1200);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-violet-500/30 selection:text-violet-200">
      {/* 1. STICKY NAVIGATION */}
      <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-600 shadow-lg shadow-violet-500/20">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-lg font-bold tracking-tight">
              Ronny Edit <span className="text-violet-400">AI</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-zinc-400 md:flex">
            <a href="#studio" className="transition hover:text-white">
              Photo Studio
            </a>
            <a href="#prompts" className="transition hover:text-white">
              Prompt Library
            </a>
            <a href="#workflow" className="transition hover:text-white">
              Workflow
            </a>
          </nav>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="#prompts"
              className="rounded-lg px-3.5 py-2 text-sm font-medium text-zinc-300 transition hover:bg-zinc-900 hover:text-white"
            >
              Browse Prompts
            </a>
            <a
              href="#studio"
              className="inline-flex items-center gap-1.5 rounded-lg bg-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-violet-600/25 transition hover:bg-violet-500"
            >
              Launch Studio
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="rounded-lg p-2 text-zinc-400 hover:bg-zinc-900 hover:text-white md:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="border-t border-zinc-800 bg-zinc-950 px-4 py-4 md:hidden">
            <div className="flex flex-col space-y-3 text-sm font-medium text-zinc-300">
              <a
                href="#studio"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                Photo Studio
              </a>
              <a
                href="#prompts"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 hover:bg-zinc-900"
              >
                Prompt Library
              </a>
              <a
                href="#studio"
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg bg-violet-600 px-3 py-2.5 text-center font-semibold text-white"
              >
                Launch Studio
              </a>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="relative overflow-hidden border-b border-zinc-900 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <div className="pointer-events-none absolute inset-x-0 -top-40 -z-10 flex justify-center blur-3xl">
            <div className="h-72 w-[42rem] rounded-full bg-gradient-to-r from-violet-600/25 via-fuchsia-600/20 to-cyan-500/20" />
          </div>

          <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-medium text-violet-300">
              <Wand2 className="h-3.5 w-3.5" />
              Next-Gen AI Photo Retouching & Prompt Engine
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
              Studio-Grade Photo Edits in{" "}
              <span className="bg-gradient-to-r from-violet-400 via-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
                One Prompt.
              </span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-zinc-400 sm:text-lg">
              Upload any portrait, product shot, or raw capture into Ronny Edit AI. Apply curated
              cinematic prompts or fine-tune lighting, color grading, and detail effortlessly.
            </p>
          </div>
        </section>

        {/* 2. PHOTO UPLOAD STUDIO */}
        <section id="studio" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Photo Upload Studio
              </h2>
              <p className="mt-1 text-sm text-zinc-400">
                Drop an image below, load any prompt from the library, and preview your edit.
              </p>
            </div>
            {fileName && (
              <span className="inline-flex items-center gap-1.5 rounded-md border border-zinc-800 bg-zinc-900 px-3 py-1 text-xs text-zinc-300">
                <Camera className="h-3.5 w-3.5 text-violet-400" />
                {fileName}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Left Canvas / Dropzone */}
            <div className="lg:col-span-7">
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setIsDragging(true);
                }}
                onDragLeave={() => setIsDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setIsDragging(false);
                  handleFileChange(e.dataTransfer.files?.[0]);
                }}
                onClick={() => !previewUrl && fileInputRef.current?.click()}
                className={`relative flex min-h-[380px] flex-col items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed transition ${
                  isDragging
                    ? "border-violet-500 bg-violet-500/10"
                    : "border-zinc-800 bg-zinc-900/50 hover:border-zinc-700"
                } ${!previewUrl ? "cursor-pointer" : ""}`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileChange(e.target.files?.[0])}
                  className="hidden"
                />

                {previewUrl ? (
                  <div className="relative flex h-full w-full flex-col items-center justify-center p-4">
                    <img
                      src={previewUrl}
                      alt="Uploaded studio preview"
                      style={{
                        filter: `contrast(${100 + enhanceStrength * 0.15}%) saturate(${
                          100 + enhanceStrength * 0.2
                        }%)`,
                      }}
                      className="max-h-[420px] w-auto rounded-xl object-contain shadow-2xl transition-all duration-300"
                    />
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                      >
                        <Upload className="h-3.5 w-3.5" />
                        Replace Photo
                      </button>
                      <a
                        href={previewUrl}
                        download={fileName || "ronny-edit-ai.png"}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-zinc-800"
                      >
                        <Download className="h-3.5 w-3.5" />
                        Export Preview
                      </a>
                    </div>
                  </div>
                ) : (
                  <div className="px-6 py-12 text-center">
                    <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-zinc-800 bg-zinc-900 text-violet-400">
                      <ImageIcon className="h-7 w-7" />
                    </div>
                    <p className="text-base font-semibold text-white">
                      Drag & drop your photo here, or click to browse
                    </p>
                    <p className="mt-1.5 text-xs text-zinc-400">
                      Supports PNG, JPG, WEBP up to 25MB
                    </p>
                    <span className="mt-5 inline-flex items-center gap-2 rounded-lg bg-zinc-800 px-4 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-700">
                      <Upload className="h-3.5 w-3.5" />
                      Select Image
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Right Controls Panel */}
            <div className="flex flex-col justify-between rounded-2xl border border-zinc-800 bg-zinc-900/60 p-6 lg:col-span-5">
              <div className="space-y-5">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
                    <SlidersHorizontal className="h-4 w-4 text-violet-400" />
                    AI Edit Controls
                  </span>
                  <span className="rounded bg-violet-500/15 px-2 py-0.5 text-xs font-medium text-violet-300">
                    v2.5 Studio
                  </span>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-medium text-zinc-400">
                    Active Prompt Instruction
                  </label>
                  <textarea
                    rows={4}
                    value={activePrompt}
                    onChange={(e) => setActivePrompt(e.target.value)}
                    placeholder="Describe the style, lighting, or retouch..."
                    className="w-full rounded-xl border border-zinc-800 bg-zinc-950 p-3 text-sm text-zinc-100 placeholder-zinc-500 focus:border-violet-500 focus:outline-none"
                  />
                </div>

                <div>
                  <div className="mb-1.5 flex items-center justify-between text-xs">
                    <span className="font-medium text-zinc-400">Enhancement Intensity</span>
                    <span className="font-semibold text-violet-400">{enhanceStrength}%</span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={enhanceStrength}
                    onChange={(e) => setEnhanceStrength(Number(e.target.value))}
                    className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-zinc-800 accent-violet-500"
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={handleSimulateRender}
                disabled={isGenerating}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-600/25 transition hover:from-violet-500 hover:to-fuchsia-500 disabled:opacity-60"
              >
                <Sparkles className="h-4 w-4" />
                {isGenerating ? "Rendering AI Preview..." : "Generate AI Edit"}
              </button>
            </div>
          </div>
        </section>

        {/* 3. CATEGORY FILTERS & PROMPT LIBRARY */}
        <section id="prompts" className="border-t border-zinc-900 bg-zinc-950/60 py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
              <div>
                <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  Curated Prompt Library
                </h2>
                <p className="mt-1 text-sm text-zinc-400">
                  Filter by style, copy with one click, or load directly into the studio.
                </p>
              </div>

              {/* Category Filter Pills */}
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                        active
                          ? "bg-violet-600 text-white shadow-sm shadow-violet-600/30"
                          : "border border-zinc-800 bg-zinc-900/80 text-zinc-400 hover:border-zinc-700 hover:text-zinc-200"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Prompt Cards Grid */}
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPrompts.map((item) => {
                const isCopied = copiedId === item.id;
                return (
                  <article
                    key={item.id}
                    className={`group flex flex-col justify-between rounded-2xl border border-zinc-800/90 bg-gradient-to-br ${item.gradient} p-5 transition hover:border-violet-500/40`}
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between gap-2">
                        <span className="rounded-md bg-zinc-950/80 px-2.5 py-1 text-[11px] font-semibold text-violet-300 ring-1 ring-zinc-800">
                          {item.category}
                        </span>
                        <span className="text-[11px] font-medium text-zinc-400">{item.badge}</span>
                      </div>

                      <h3 className="text-base font-bold text-white group-hover:text-violet-300 transition">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 line-clamp-3 rounded-xl border border-zinc-800/70 bg-zinc-950/70 p-3 font-mono text-xs leading-relaxed text-zinc-300">
                        {item.prompt}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => handleCopyPrompt(item.id, item.prompt)}
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-xs font-semibold text-zinc-200 transition hover:bg-zinc-800"
                      >
                        {isCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                            <span className="text-emerald-400">Copied!</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            Copy Prompt
                          </>
                        )}
                      </button>

                      <a
                        href="#studio"
                        onClick={() => setActivePrompt(item.prompt)}
                        className="inline-flex items-center justify-center gap-1 rounded-lg bg-violet-600/20 px-3 py-2 text-xs font-semibold text-violet-300 ring-1 ring-violet-500/30 transition hover:bg-violet-600 hover:text-white"
                      >
                        <Layers className="h-3.5 w-3.5" />
                        Use in Studio
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      {/* 4. FOOTER */}
      <footer className="border-t border-zinc-900 bg-zinc-950 py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-zinc-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 text-zinc-300">
            <Sparkles className="h-4 w-4 text-violet-400" />
            <span className="font-semibold">Ronny Edit AI</span>
            <span className="text-zinc-600">|</span>
            <span>AI Photo Studio & Prompt Marketplace</span>
          </div>
          <div className="flex items-center gap-6">
            <a href="#studio" className="hover:text-zinc-300">
              Studio
            </a>
            <a href="#prompts" className="hover:text-zinc-300">
              Prompts
            </a>
            <a href="#" className="hover:text-zinc-300">
              Privacy
            </a>
            <a href="#" className="hover:text-zinc-300">
              Terms
            </a>
          </div>
          <p>© {new Date().getFullYear()} Ronny Edit AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
