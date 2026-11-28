
import { useState, useCallback, useEffect, useMemo } from "react";
import Lightbox from "@/components/Lightbox";

import heroWedding from "@/assets/hero-wedding.jpeg";
import heroWedding1 from "@/assets/hero-wedding1.jpeg";
import heroWedding2 from "@/assets/hero-wedding2.jpeg";
import heroWedding3 from "@/assets/hero-wedding3.jpeg";
import heroWedding4 from "@/assets/hero-wedding4.jpeg";
import heroWedding5 from "@/assets/hero-wedding5.jpeg";

import heroPortrait from "@/assets/hero-portrait.jpeg";
import heroPortrait1 from "@/assets/hero-portrait1.jpeg";
import heroPortrait2 from "@/assets/hero-portrait2.jpeg";
import heroPortrait3 from "@/assets/hero-portrait3.jpeg";
import heroPortrait4 from "@/assets/hero-portrait4.jpeg";
import heroPortrait5 from "@/assets/hero-portrait5.jpeg";

import heroEvents from "@/assets/hero-events.jpg";

import heroModeling from "@/assets/hero-modeling.jpeg";
import heroModeling1 from "@/assets/hero-modeling1.jpeg";
import heroModeling2 from "@/assets/hero-modeling2.jpeg";
import heroModeling3 from "@/assets/hero-modeling3.jpeg";
import heroModeling4 from "@/assets/hero-modeling4.jpeg";
import heroModeling6 from "@/assets/hero-modeling6.jpeg";
import heroModeling7 from "@/assets/hero-modeling7.jpeg";

type Category = "All" | "Wedding" | "Portrait" | "Events" | "Modeling";

const galleryItems = [
  { src: heroWedding, alt: "Wedding moment", category: "Wedding" as const },
  { src: heroPortrait, alt: "Portrait session", category: "Portrait" as const },
  { src: heroEvents, alt: "Event capture", category: "Events" as const },
  { src: heroModeling, alt: "Modeling shot", category: "Modeling" as const },

  { src: heroWedding1, alt: "Wedding ceremony", category: "Wedding" as const },
  { src: heroPortrait1, alt: "Creative portrait", category: "Portrait" as const },
  { src: heroModeling4, alt: "Modeling shot", category: "Modeling" as const },

  { src: heroWedding2, alt: "Wedding moment", category: "Wedding" as const },
  { src: heroPortrait2, alt: "Portrait session", category: "Portrait" as const },
  { src: heroModeling1, alt: "Modeling shot", category: "Modeling" as const },

  { src: heroWedding3, alt: "Wedding ceremony", category: "Wedding" as const },
  { src: heroPortrait3, alt: "Creative portrait", category: "Portrait" as const },
  { src: heroModeling3, alt: "Modeling shot", category: "Modeling" as const },

  { src: heroPortrait4, alt: "Creative portrait", category: "Portrait" as const },
  { src: heroWedding4, alt: "Wedding moment", category: "Wedding" as const },
  { src: heroModeling2, alt: "Modeling shot", category: "Modeling" as const },

  { src: heroWedding5, alt: "Wedding ceremony", category: "Wedding" as const },
  { src: heroPortrait5, alt: "Creative portrait", category: "Portrait" as const },
  { src: heroModeling6, alt: "Modeling shot", category: "Modeling" as const },
  { src: heroModeling7, alt: "Modeling shot", category: "Modeling" as const },
];

const categories: Category[] = [
  "All",
  "Wedding",
  "Portrait",
  "Events",
  "Modeling",
];

// Layout variations for animated All gallery
const layouts = [
  [
    "col-span-2 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-2 row-span-1",
  ],
  [
    "col-span-1 row-span-2",
    "col-span-2 row-span-2",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
    "col-span-2 row-span-1",
    "col-span-1 row-span-1",
  ],
  [
    "col-span-1 row-span-1",
    "col-span-1 row-span-2",
    "col-span-2 row-span-2",
    "col-span-2 row-span-1",
    "col-span-1 row-span-1",
    "col-span-1 row-span-1",
  ],
];

const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [animationStep, setAnimationStep] = useState(0);
  const [showAllImages, setShowAllImages] = useState(false);

  // Filter images by category
  const filtered = useMemo(() => {
    if (activeFilter === "All") {
      return galleryItems;
    }

    return galleryItems.filter(
      (item) => item.category === activeFilter
    );
  }, [activeFilter]);

  // Auto animation ONLY when All is selected and View All is disabled
  useEffect(() => {
    if (activeFilter !== "All" || showAllImages) {
      return;
    }

    const interval = setInterval(() => {
      setAnimationStep((prev) => prev + 1);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeFilter, showAllImages]);

  // Reset lightbox when category changes
  useEffect(() => {
    setLightboxIndex(null);
  }, [activeFilter]);

  // Current animated layout
  const currentLayout = layouts[animationStep % layouts.length];

  // Visible images
  const visibleImages = useMemo(() => {
    // Show every image for categories or View All
    if (activeFilter !== "All" || showAllImages) {
      return filtered.map((item, index) => ({
        ...item,
        actualIndex: index,
      }));
    }

    // Show 6 images for animated All gallery
    const startIndex = (animationStep * 2) % filtered.length;

    return Array.from(
      { length: Math.min(6, filtered.length) },
      (_, i) => {
        const actualIndex = (startIndex + i) % filtered.length;

        return {
          ...filtered[actualIndex],
          actualIndex,
        };
      }
    );
  }, [activeFilter, filtered, animationStep, showAllImages]);

  // Category selection
  const handleCategoryChange = (cat: Category) => {
    setActiveFilter(cat);
    setShowAllImages(false);
    setAnimationStep(0);
    setLightboxIndex(null);
  };

  // Lightbox controls
  const closeLightbox = () => setLightboxIndex(null);

  const nextImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev + 1) % filtered.length
        : null
    );
  }, [filtered.length]);

  const prevImage = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null
        ? (prev - 1 + filtered.length) % filtered.length
        : null
    );
  }, [filtered.length]);

  const isAnimatedGallery =
    activeFilter === "All" && !showAllImages;

  return (
    <div className="pt-24">

      {/* Header */}
      <section className="section-padding text-center max-w-4xl mx-auto">
        <p className="text-primary font-body text-sm tracking-[0.2em] uppercase mb-3">
          Our Work
        </p>

        <h1 className="font-display text-5xl md:text-6xl font-bold mb-6">
          Portfolio
        </h1>

        <p className="text-muted-foreground text-lg">
          Browse through our curated collection of moments frozen in time.
        </p>
      </section>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-3 px-6 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategoryChange(cat)}
            className={`px-6 py-2.5 rounded-full text-sm font-body font-medium transition-all duration-300 ${
              activeFilter === cat
                ? "gold-gradient-bg text-primary-foreground shadow-lg shadow-primary/25"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* View All / Show Less */}
      {activeFilter === "All" && (
        <div className="flex justify-center mb-12">
          <button
            onClick={() => {
              setShowAllImages((prev) => !prev);
              setAnimationStep(0);
            }}
            className="
              px-7 py-2.5 rounded-full
              border border-primary text-primary
              hover:bg-primary hover:text-primary-foreground
              transition-all duration-300
              text-sm font-body font-medium
            "
          >
            {showAllImages ? "Show Less" : "View All Images"}
          </button>
        </div>
      )}

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 md:px-6 pb-20">

        <div
          key={
            isAnimatedGallery
              ? `all-${animationStep}`
              : `${activeFilter}-${showAllImages}`
          }
          className={
            isAnimatedGallery
              ? "grid grid-cols-2 sm:grid-cols-4 auto-rows-[120px] sm:auto-rows-[160px] md:auto-rows-[190px] gap-3 md:gap-4"
              : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          }
        >
          {visibleImages.map((item, i) => (
            <div
              key={`${activeFilter}-${item.actualIndex}`}
              onClick={() => setLightboxIndex(item.actualIndex)}
              className={`
                group relative overflow-hidden rounded-xl cursor-pointer
                ${
                  isAnimatedGallery
                    ? currentLayout[i] || "col-span-1 row-span-1"
                    : "aspect-[4/3]"
                }
                ${isAnimatedGallery ? "animate-gallery" : ""}
              `}
              style={
                isAnimatedGallery
                  ? { animationDelay: `${i * 100}ms` }
                  : undefined
              }
            >
              <img
                src={item.src}
                alt={item.alt}
                loading="lazy"
                className="
                  w-full h-full object-cover
                  transition-transform duration-700
                  group-hover:scale-110
                "
              />

              {/* Hover Overlay */}
              <div
                className="
                  absolute inset-0
                  bg-black/0
                  group-hover:bg-black/40
                  transition-all duration-500
                  flex items-center justify-center
                "
              >
                <span
                  className="
                    text-white font-display text-lg font-semibold
                    opacity-0 group-hover:opacity-100
                    transition-opacity duration-300
                  "
                >
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <Lightbox
          images={filtered}
          currentIndex={lightboxIndex}
          onClose={closeLightbox}
          onNext={nextImage}
          onPrev={prevImage}
        />
      )}

    </div>
  );
};

export default Portfolio;
