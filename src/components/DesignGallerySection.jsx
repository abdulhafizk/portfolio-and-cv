import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import {
  FiChevronLeft,
  FiChevronRight,
  FiMaximize2,
  FiX,
} from "react-icons/fi";
import { DESIGN_CATEGORIES, DESIGN_GALLERY_ITEMS } from "../data/designGalleryData";
import Reveal from "./Reveal";

const preventMediaAction = (e) => {
  e.preventDefault();
};

function getItemImages(item) {
  if (!item) return [];
  const raw = Array.isArray(item.images)
    ? item.images
    : Array.isArray(item.gallery)
      ? item.gallery
      : item.image
        ? [item.image]
        : [];

  return raw
    .map((entry) => {
      if (typeof entry === "string") return entry.trim();
      if (entry && typeof entry === "object" && entry.src) {
        return String(entry.src).trim();
      }
      return "";
    })
    .filter(Boolean);
}

export default function DesignGallerySection({
  items = DESIGN_GALLERY_ITEMS,
  categories = DESIGN_CATEGORIES,
}) {
  const [selectedCategory, setSelectedCategory] = useState("Semua");
  const [activeSelection, setActiveSelection] = useState(null); // { itemIndex, imgIndex }
  const [cardImgIndices, setCardImgIndices] = useState({});
  const [brokenSources, setBrokenSources] = useState({});
  const [tallImageKeys, setTallImageKeys] = useState({});

  const validItems = useMemo(() => {
    return (Array.isArray(items) ? items : [])
      .map((item) => {
        if (!item) return null;
        const imgs = getItemImages(item).filter(
          (src) => !brokenSources[`${item.id}::${src}`]
        );
        if (!imgs.length) return null;
        return { ...item, resolvedImages: imgs };
      })
      .filter(Boolean);
  }, [items, brokenSources]);

  const filteredItems = useMemo(() => {
    if (selectedCategory === "Semua") return validItems;
    return validItems.filter((item) => item.category === selectedCategory);
  }, [validItems, selectedCategory]);

  const activeItem =
    activeSelection !== null &&
    activeSelection.itemIndex >= 0 &&
    activeSelection.itemIndex < filteredItems.length
      ? filteredItems[activeSelection.itemIndex]
      : null;

  const activeImgIndex =
    activeItem &&
    activeSelection.imgIndex >= 0 &&
    activeSelection.imgIndex < activeItem.resolvedImages.length
      ? activeSelection.imgIndex
      : 0;

  const activeImageSrc = activeItem
    ? activeItem.resolvedImages[activeImgIndex]
    : "";

  const activeTallKey = activeItem
    ? `${activeItem.id}::${activeImageSrc}`
    : "";
  const isTall = activeTallKey ? Boolean(tallImageKeys[activeTallKey]) : false;

  useEffect(() => {
    if (!activeItem) return;

    const imgs = activeItem.resolvedImages;
    const itemIdx = activeSelection.itemIndex;

    const goPrev = () => {
      if (imgs.length > 1 && activeImgIndex > 0) {
        setActiveSelection({ itemIndex: itemIdx, imgIndex: activeImgIndex - 1 });
        return;
      }
      const prevItemIdx =
        (itemIdx - 1 + filteredItems.length) % filteredItems.length;
      const prevImgs = filteredItems[prevItemIdx].resolvedImages;
      setActiveSelection({
        itemIndex: prevItemIdx,
        imgIndex: prevImgs.length - 1,
      });
    };

    const goNext = () => {
      if (imgs.length > 1 && activeImgIndex < imgs.length - 1) {
        setActiveSelection({ itemIndex: itemIdx, imgIndex: activeImgIndex + 1 });
        return;
      }
      const nextItemIdx = (itemIdx + 1) % filteredItems.length;
      setActiveSelection({ itemIndex: nextItemIdx, imgIndex: 0 });
    };

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveSelection(null);
      } else if (event.key === "ArrowRight") {
        goNext();
      } else if (event.key === "ArrowLeft") {
        goPrev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeItem, activeSelection, activeImgIndex, filteredItems]);

  if (!validItems.length) return null;

  const handleImageLoad = (itemId, src, e) => {
    const { naturalWidth, naturalHeight } = e.currentTarget;
    if (naturalWidth > 0 && naturalHeight / naturalWidth > 1.55) {
      const key = `${itemId}::${src}`;
      setTallImageKeys((prev) => (prev[key] ? prev : { ...prev, [key]: true }));
    }
  };

  const handleImageError = (itemId, src) => {
    setBrokenSources((prev) => ({ ...prev, [`${itemId}::${src}`]: true }));
    setActiveSelection(null);
  };

  const cycleCardImage = (e, itemId, total, delta) => {
    e.stopPropagation();
    if (total <= 1) return;
    setCardImgIndices((prev) => {
      const curr = prev[itemId] || 0;
      return { ...prev, [itemId]: (curr + delta + total) % total };
    });
  };

  const lightboxModal =
    activeItem && activeImageSrc
      ? createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau ${activeItem.title}`}
            onClick={() => setActiveSelection(null)}
            onContextMenu={preventMediaAction}
            className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/85 p-4 select-none backdrop-blur-xs"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              onContextMenu={preventMediaAction}
              className="modal-animate-in w-full max-w-4xl overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-hairline)] px-5 py-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                    {activeItem.category || "Desain"}
                    {activeItem.year ? ` · ${activeItem.year}` : ""}
                    {activeItem.resolvedImages.length > 1
                      ? ` · Gambar ${activeImgIndex + 1}/${activeItem.resolvedImages.length}`
                      : filteredItems.length > 1
                        ? ` · ${activeSelection.itemIndex + 1}/${filteredItems.length}`
                        : ""}
                  </p>
                  <h3 className="mt-0.5 text-base font-bold text-[var(--text-primary)]">
                    {activeItem.title}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveSelection(null)}
                  aria-label="Tutup pratinjau desain"
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-primary)] transition-colors hover:border-amber-600/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <FiX className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div
                onContextMenu={preventMediaAction}
                className="relative flex max-h-[75vh] items-center justify-center bg-stone-950/40 p-4 select-none sm:p-6"
              >
                {isTall ? (
                  <div
                    key={`${activeItem.id}-${activeImgIndex}`}
                    tabIndex={0}
                    onContextMenu={preventMediaAction}
                    className="no-scrollbar relative max-h-[66vh] w-full max-w-xl overflow-y-auto rounded-xl border border-white/10 bg-stone-950/60 focus:outline-none sm:max-w-2xl"
                  >
                    <img
                      src={activeImageSrc}
                      alt={`${activeItem.title}${activeItem.tool ? ` — ${activeItem.tool}` : ""}`}
                      draggable={false}
                      onDragStart={preventMediaAction}
                      onContextMenu={preventMediaAction}
                      onLoad={(e) =>
                        handleImageLoad(activeItem.id, activeImageSrc, e)
                      }
                      onError={() =>
                        handleImageError(activeItem.id, activeImageSrc)
                      }
                      className="h-auto w-full object-contain select-none [-webkit-user-drag:none]"
                    />
                    <div
                      aria-hidden="true"
                      onContextMenu={preventMediaAction}
                      onDragStart={preventMediaAction}
                      className="absolute inset-0 bg-transparent"
                    />
                  </div>
                ) : (
                  <div
                    key={`${activeItem.id}-${activeImgIndex}`}
                    onContextMenu={preventMediaAction}
                    className="relative inline-flex max-h-[66vh] max-w-full items-center justify-center overflow-hidden rounded-xl"
                  >
                    <img
                      src={activeImageSrc}
                      alt={`${activeItem.title}${activeItem.tool ? ` — ${activeItem.tool}` : ""}`}
                      draggable={false}
                      onDragStart={preventMediaAction}
                      onContextMenu={preventMediaAction}
                      onLoad={(e) =>
                        handleImageLoad(activeItem.id, activeImageSrc, e)
                      }
                      onError={() =>
                        handleImageError(activeItem.id, activeImageSrc)
                      }
                      className="max-h-[66vh] w-auto max-w-full object-contain select-none [-webkit-user-drag:none]"
                    />
                    <div
                      aria-hidden="true"
                      onContextMenu={preventMediaAction}
                      onDragStart={preventMediaAction}
                      className="absolute inset-0 bg-transparent"
                    />
                  </div>
                )}

                {(filteredItems.length > 1 ||
                  activeItem.resolvedImages.length > 1) && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const imgs = activeItem.resolvedImages;
                        const itemIdx = activeSelection.itemIndex;
                        if (imgs.length > 1 && activeImgIndex > 0) {
                          setActiveSelection({
                            itemIndex: itemIdx,
                            imgIndex: activeImgIndex - 1,
                          });
                        } else {
                          const prevItemIdx =
                            (itemIdx - 1 + filteredItems.length) %
                            filteredItems.length;
                          const prevImgs =
                            filteredItems[prevItemIdx].resolvedImages;
                          setActiveSelection({
                            itemIndex: prevItemIdx,
                            imgIndex: prevImgs.length - 1,
                          });
                        }
                      }}
                      aria-label="Sebelumnya"
                      className={`absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-stone-950/80 text-white transition-colors hover:border-amber-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                        isTall ? "left-3 sm:left-12" : "left-3 sm:left-4"
                      }`}
                    >
                      <FiChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const imgs = activeItem.resolvedImages;
                        const itemIdx = activeSelection.itemIndex;
                        if (imgs.length > 1 && activeImgIndex < imgs.length - 1) {
                          setActiveSelection({
                            itemIndex: itemIdx,
                            imgIndex: activeImgIndex + 1,
                          });
                        } else {
                          const nextItemIdx =
                            (itemIdx + 1) % filteredItems.length;
                          setActiveSelection({
                            itemIndex: nextItemIdx,
                            imgIndex: 0,
                          });
                        }
                      }}
                      aria-label="Berikutnya"
                      className={`absolute top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-stone-950/80 text-white transition-colors hover:border-amber-500/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                        isTall ? "right-3 sm:right-12" : "right-3 sm:right-4"
                      }`}
                    >
                      <FiChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </>
                )}
              </div>

              {activeItem.resolvedImages.length > 1 && (
                <div className="flex flex-wrap items-center justify-center gap-2 border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/40 px-5 py-2.5">
                  {activeItem.resolvedImages.map((src, sIdx) => {
                    const selected = sIdx === activeImgIndex;
                    return (
                      <button
                        key={`${activeItem.id}-slide-${sIdx}`}
                        type="button"
                        onClick={() =>
                          setActiveSelection({
                            itemIndex: activeSelection.itemIndex,
                            imgIndex: sIdx,
                          })
                        }
                        className={`cursor-pointer rounded-full px-3 py-1 text-[11px] font-semibold transition-colors ${
                          selected
                            ? "bg-amber-400 text-stone-950"
                            : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                        }`}
                      >
                        {sIdx + 1}
                      </button>
                    );
                  })}
                </div>
              )}

              {(activeItem.tool || activeItem.description) && (
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] px-6 py-3.5 text-xs text-[var(--text-secondary)]">
                  <div>
                    {activeItem.tool && (
                      <>
                        Tool:{" "}
                        <span className="font-semibold text-[var(--text-primary)]">
                          {activeItem.tool}
                        </span>
                      </>
                    )}
                    {activeItem.tool && activeItem.description && (
                      <span className="mx-2">·</span>
                    )}
                    {activeItem.description && (
                      <span>{activeItem.description}</span>
                    )}
                  </div>
                  {isTall && (
                    <span className="text-[11px] font-medium text-amber-700 dark:text-amber-400">
                      Scroll ke bawah untuk melihat penuh
                    </span>
                  )}
                </div>
              )}
            </div>
          </div>,
          document.body
        )
      : null;

  return (
    <section
      id="design-gallery"
      aria-label="Galeri Desain"
      onContextMenu={preventMediaAction}
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 select-none sm:py-28 dark:bg-[#0b0c0e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
              Galeri Desain
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Eksplorasi &{" "}
              <span className="font-editorial text-4xl font-normal italic text-amber-700 dark:text-amber-400 sm:text-5xl">
                karya visual
              </span>
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
            Kumpulan rancangan antarmuka, publikasi, dan eksplorasi visual di
            luar studi kasus proyek utama.
          </p>
        </Reveal>

        {Array.isArray(categories) && categories.length > 0 && (
          <div className="mt-8 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setActiveSelection(null);
                  }}
                  className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                    active
                      ? "border-amber-400 bg-amber-400 text-stone-950"
                      : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:border-amber-600/40 hover:text-[var(--text-primary)]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const imgs = item.resolvedImages;
            const currentImgIdx =
              (cardImgIndices[item.id] || 0) % imgs.length;
            const currentSrc = imgs[currentImgIdx];

            return (
              <Reveal
                key={item.id || `design-${idx}`}
                delay={idx * 80}
                as="article"
                className="group flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-amber-600/40 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="inline-flex items-center rounded-full border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                      {item.category || "Desain"}
                    </span>
                    <span className="text-xs font-semibold text-[var(--text-secondary)]">
                      {[item.tool, item.year].filter(Boolean).join(" · ")}
                    </span>
                  </div>

                  <div className="relative mt-4 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] select-none">
                    <button
                      type="button"
                      onClick={() =>
                        setActiveSelection({
                          itemIndex: idx,
                          imgIndex: currentImgIdx,
                        })
                      }
                      onContextMenu={preventMediaAction}
                      onDragStart={preventMediaAction}
                      aria-label={`Perbesar gambar ${item.title}`}
                      className="relative block h-full w-full cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                    >
                      <img
                        src={currentSrc}
                        alt={`${item.title}${item.tool ? ` — ${item.tool}` : ""}`}
                        loading="lazy"
                        draggable={false}
                        onDragStart={preventMediaAction}
                        onContextMenu={preventMediaAction}
                        onLoad={(e) =>
                          handleImageLoad(item.id, currentSrc, e)
                        }
                        onError={() => handleImageError(item.id, currentSrc)}
                        className="h-full w-full object-cover transition-transform duration-500 select-none group-hover:scale-105 [-webkit-user-drag:none]"
                      />
                      <div
                        aria-hidden="true"
                        onContextMenu={preventMediaAction}
                        onDragStart={preventMediaAction}
                        className="absolute inset-0 bg-transparent"
                      />
                    </button>

                    {imgs.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={(e) =>
                            cycleCardImage(e, item.id, imgs.length, -1)
                          }
                          aria-label={`Gambar sebelumnya di ${item.title}`}
                          className="absolute left-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-stone-950/75 text-white transition-colors hover:border-amber-500/60"
                        >
                          <FiChevronLeft
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                        <button
                          type="button"
                          onClick={(e) =>
                            cycleCardImage(e, item.id, imgs.length, 1)
                          }
                          aria-label={`Gambar berikutnya di ${item.title}`}
                          className="absolute right-2 top-1/2 z-10 flex h-7 w-7 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-stone-950/75 text-white transition-colors hover:border-amber-500/60"
                        >
                          <FiChevronRight
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                        </button>
                        <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full border border-white/15 bg-stone-950/75 px-2.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs">
                          {currentImgIdx + 1}/{imgs.length}
                        </span>
                      </>
                    )}

                    <button
                      type="button"
                      onClick={() =>
                        setActiveSelection({
                          itemIndex: idx,
                          imgIndex: currentImgIdx,
                        })
                      }
                      aria-label={`Perbesar ${item.title}`}
                      className="absolute bottom-2.5 right-2.5 z-10 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/20 bg-stone-950/75 text-white opacity-90 backdrop-blur-xs transition-opacity group-hover:opacity-100"
                    >
                      <FiMaximize2
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                    </button>
                  </div>

                  <h3 className="mt-5 text-base font-bold leading-snug text-[var(--text-primary)] sm:text-lg">
                    {item.title}
                  </h3>
                  {item.description && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {item.description}
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {lightboxModal}
    </section>
  );
}