import { useCallback, useEffect, useRef, useState } from "react";
import {
  FiArrowLeft,
  FiArrowRight,
  FiBookOpen,
  FiFileText,
} from "react-icons/fi";

function isPublishedStatus(status = "") {
  return /^terbit$/i.test(String(status).trim());
}

export default function BookDetailPage({
  book,
  onBack,
  onSelectBook,
  prevBook,
  nextBook,
}) {
  const [pageVisible, setPageVisible] = useState(true);
  const timerRef = useRef(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
    setPageVisible(true);
  }, [book?.id]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const transitionTo = useCallback((action) => {
    if (typeof action !== "function") return;
    if (timerRef.current) clearTimeout(timerRef.current);
    setPageVisible(false);
    timerRef.current = setTimeout(() => {
      action();
      requestAnimationFrame(() => setPageVisible(true));
    }, 180);
  }, []);

  if (!book) return null;

  const published = isPublishedStatus(book.status);
  const statusLabel = published ? "Terbit" : book.status || "Belum Terbit";
  const chapters = Array.isArray(book.chapters) ? book.chapters : [];

  return (
    <article
      className={`mx-auto max-w-5xl px-5 pb-16 pt-20 transition-opacity duration-200 ease-out sm:px-8 sm:pt-24 ${
        pageVisible ? "opacity-100" : "opacity-0"
      }`}
    >
      {/* Top Bar Navigasi Pratinjau */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border-hairline)] pb-4">
        <button
          type="button"
          onClick={() => transitionTo(onBack)}
          className="group/back inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-x-0.5 hover:border-amber-600/50 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
        >
          <FiArrowLeft
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover/back:-translate-x-0.5"
            aria-hidden="true"
          />
          <span>Kembali ke Portofolio</span>
        </button>

        <div className="flex flex-wrap items-center gap-2">
          {book.category && (
            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-400">
              {book.category}
            </span>
          )}
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold ${
              published
                ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
                : "border-amber-500/30 bg-amber-500/12 text-amber-800 dark:text-amber-300"
            }`}
          >
            <span
              aria-hidden="true"
              className={`h-1.5 w-1.5 rounded-full ${
                published ? "bg-emerald-500" : "bg-amber-500"
              }`}
            />
            <span>{statusLabel}</span>
          </span>
        </div>
      </div>

      {/* Header Judul & Metadata */}
      <header className="mt-6 space-y-3.5">
        <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--text-secondary)]">
          <span className="uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
            Pratinjau Kitab & Buku
          </span>
          {book.year && (
            <>
              <span aria-hidden="true">·</span>
              <span>{book.year}</span>
            </>
          )}
          {book.pages && (
            <>
              <span aria-hidden="true">·</span>
              <span>{book.pages}</span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
          {book.title}
        </h1>

        {book.subtitle && (
          <p className="max-w-3xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
            {book.subtitle}
          </p>
        )}
      </header>

      {/* Sampul & Ringkasan / Sinopsis */}
      <div className="mt-7 grid gap-6 md:grid-cols-12">
        <div className="flex items-center justify-center rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 md:col-span-4">
          <div
            className={`flex h-64 w-44 flex-col justify-between rounded-l-sm rounded-r-xl bg-gradient-to-br ${
              book.coverBg || "from-[#A64B14] via-[#8E3D0E] to-[#562205]"
            } p-5 text-white shadow-xl`}
          >
            <div className="flex h-full flex-col justify-between border border-white/20 p-3">
              <div>
                <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-amber-200">
                  {book.coverTag || "PRATINJAU KARYA"}
                </p>
                <h2 className="font-editorial text-lg italic leading-snug text-white">
                  {book.title}
                </h2>
              </div>
              <div className="flex justify-between border-t border-white/15 pt-2 text-[9px] uppercase text-white/75">
                <span>{book.year}</span>
                <span>{statusLabel}</span>
              </div>
            </div>
          </div>
        </div>

        <section className="flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7 md:col-span-8">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3.5">
              <div className="flex items-center gap-2.5">
                <FiFileText
                  className="h-4 w-4 text-amber-700 dark:text-amber-400"
                  aria-hidden="true"
                />
                <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                  Sinopsis & Gambaran Umum
                </h2>
              </div>
              <span className="text-[11px] text-[var(--text-secondary)]">
                {chapters.length} Bab
              </span>
            </div>

            {book.synopsis && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                {book.synopsis}
              </p>
            )}

            {book.quote && (
              <blockquote className="mt-5 border-l-2 border-amber-700 pl-4 font-editorial text-lg italic text-[var(--text-primary)]/90 dark:border-amber-400 sm:text-xl">
                {book.quote}
              </blockquote>
            )}
          </div>
        </section>
      </div>

      {/* Daftar Bab & Pratinjau Isi */}
      {chapters.length > 0 && (
        <section className="mt-7 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:p-7">
          <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
            <div className="flex items-center gap-2.5">
              <FiBookOpen
                className="h-4 w-4 text-amber-700 dark:text-amber-400"
                aria-hidden="true"
              />
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[var(--text-primary)]">
                Pratinjau Bab Pembahasan
              </h2>
            </div>
            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-secondary)]">
              {chapters.length} Bab
            </span>
          </div>

          <div className="mt-5 space-y-3.5">
            {chapters.map((ch, idx) => {
              const isObj = typeof ch === "object" && ch !== null;
              const chapterTitle = isObj ? ch.title : String(ch);
              const chapterPreview = isObj ? ch.preview : "";

              return (
                <div
                  key={`${book.id}-ch-${idx}`}
                  className="rounded-2xl border border-[var(--border-hairline)]/80 bg-[var(--bg-subtle)]/45 p-4 sm:p-5"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-amber-400/15 font-mono text-[11px] font-bold text-amber-700 dark:text-amber-400">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="text-sm font-bold text-[var(--text-primary)] sm:text-base">
                        {chapterTitle}
                      </h3>
                      {chapterPreview && (
                        <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                          {chapterPreview}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Navigasi Buku Sebelumnya & Berikutnya */}
      {(prevBook || nextBook) && (
        <nav
          aria-label="Navigasi karya buku lainnya"
          className="mt-10 grid gap-4 border-t border-[var(--border-hairline)] pt-7 sm:grid-cols-2"
        >
          {prevBook ? (
            <button
              type="button"
              onClick={() => transitionTo(() => onSelectBook?.(prevBook))}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/50 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)]">
                <FiArrowLeft
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-1"
                  aria-hidden="true"
                />
                <span>Buku Sebelumnya</span>
              </span>
              <span className="mt-2 text-base font-bold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-amber-700 dark:group-hover:text-amber-400">
                {prevBook.title}
              </span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextBook ? (
            <button
              type="button"
              onClick={() => transitionTo(() => onSelectBook?.(nextBook))}
              className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 text-left transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/50 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:text-right"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--text-secondary)] sm:justify-end">
                <span>Buku Berikutnya</span>
                <FiArrowRight
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-2 text-base font-bold text-[var(--text-primary)] transition-colors duration-200 group-hover:text-amber-700 dark:group-hover:text-amber-400">
                {nextBook.title}
              </span>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}
        </nav>
      )}
    </article>
  );
}