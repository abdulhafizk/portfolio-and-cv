import { FiArrowRight } from "react-icons/fi";
import { BOOKS_DATA } from "../data/portfolioData";
import Reveal from "./Reveal";

function isPublishedStatus(status = "") {
  return /^terbit$/i.test(String(status).trim());
}

function getStatusBadgeClass(status = "") {
  return isPublishedStatus(status)
    ? "border-emerald-500/30 bg-emerald-500/12 text-emerald-700 dark:text-emerald-400"
    : "border-amber-500/30 bg-amber-500/12 text-amber-800 dark:text-amber-300";
}

function getStatusLabel(status = "") {
  return isPublishedStatus(status) ? "Terbit" : status || "Belum Terbit";
}

export default function Books({ onSelectBook }) {
  const books = Array.isArray(BOOKS_DATA) ? BOOKS_DATA : [];
  if (books.length === 0) return null;

  const featuredBook = books.find((b) => b.featured) || books[0];
  const otherBooks = books.filter((b) => b.id !== featuredBook?.id);

  const handleOpen = (book) => {
    onSelectBook?.(book);
  };

  return (
    <section
      id="books"
className="border-t border-[var(--border-hairline)] bg-[var(--bg-canvas)] py-20 sm:py-28 dark:bg-[#0b0c0e]"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Editorial */}
        <Reveal>
          <p className="mb-2.5 text-xs font-bold uppercase tracking-[0.18em] text-amber-700 dark:text-amber-400">
            KARYA BUKU
          </p>
          <div className="mb-12 grid grid-cols-1 items-end gap-4 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-7">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[42px]">
                Gagasan yang dituangkan{" "}
                <span className="font-editorial text-4xl font-normal italic text-amber-700 dark:text-amber-400 sm:text-5xl">
                  ke dalam buku
                </span>
              </h2>
            </div>
            <p className="text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm lg:col-span-5">
              Dokumentasi karya tulis berbentuk buku sebagai ruang pendalaman
              gagasan, refleksi, dan pengetahuan.
            </p>
          </div>
        </Reveal>

        {/* Featured Book Spotlight */}
        {featuredBook && (
          <Reveal delay={40}>
            <div
              role="button"
              tabIndex={0}
              onClick={() => handleOpen(featuredBook)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen(featuredBook);
                }
              }}
              className="group mb-10 cursor-pointer rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-amber-600/45 hover:shadow-xl sm:p-9"
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
                {/* Sampul Buku */}
                <div className="flex justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/80 px-6 py-7 lg:col-span-4">
                  <div
                    className={`flex h-64 w-44 -rotate-2 transform flex-col justify-between rounded-l-sm rounded-r-xl bg-gradient-to-br ${
                      featuredBook.coverBg ||
                      "from-[#A64B14] via-[#8E3D0E] to-[#562205]"
                    } p-5 text-white shadow-2xl transition-all duration-300 group-hover:-translate-y-1.5 group-hover:rotate-0 sm:h-72 sm:w-52`}
                  >
                    <div className="flex h-full flex-col justify-between border border-white/20 p-3">
                      <div>
                        <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.18em] text-amber-200">
                          {featuredBook.coverTag || "EDISI CETAK & DIGITAL"}
                        </p>
                        <h3 className="font-editorial text-xl italic leading-snug text-white">
                          {featuredBook.title}
                        </h3>
                      </div>
                      <div className="flex justify-between border-t border-white/15 pt-2 text-[9px] uppercase text-white/75">
                        <span>{featuredBook.year}</span>
                        <span>Karya Tulis</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Detail */}
                <div className="lg:col-span-8">
                  <div className="mb-3 flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-[#A64B14] px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                      KARYA PILIHAN
                    </span>
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                        featuredBook.status
                      )}`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full ${
                          isPublishedStatus(featuredBook.status)
                            ? "bg-emerald-500"
                            : "bg-amber-500"
                        }`}
                      />
                      <span>{getStatusLabel(featuredBook.status)}</span>
                    </span>
                    <span className="text-xs text-[var(--text-secondary)]">
                      {[
                        featuredBook.category,
                        featuredBook.year,
                        featuredBook.pages,
                      ]
                        .filter(Boolean)
                        .join(" • ")}
                    </span>
                  </div>

                  <h3 className="text-2xl font-extrabold text-[var(--text-primary)] transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400 sm:text-3xl">
                    {featuredBook.title}
                  </h3>
                  {featuredBook.subtitle && (
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-base">
                      {featuredBook.subtitle}
                    </p>
                  )}

                  {featuredBook.quote && (
                    <blockquote className="mt-5 border-l-2 border-[#A64B14] pl-4 font-editorial text-lg italic text-[var(--text-primary)]/90 sm:text-xl">
                      {featuredBook.quote}
                    </blockquote>
                  )}

                  <div className="mt-6 flex items-center justify-between border-t border-[var(--border-hairline)] pt-5">
                    <span className="text-xs text-[var(--text-secondary)]">
                      {Array.isArray(featuredBook.chapters)
                        ? `${featuredBook.chapters.length} Bab Pembahasan`
                        : "Pratinjau Kitab"}
                    </span>
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-[#A64B14] dark:text-amber-400">
                      <span>Baca Pratinjau Kitab</span>
                      <FiArrowRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        {/* Koleksi & Naskah Lainnya */}
        {otherBooks.length > 0 && (
          <div className="space-y-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--text-secondary)]">
              KOLEKSI & NASKAH LAINNYA
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {otherBooks.map((book, idx) => (
                <Reveal key={book.id || book.title} delay={80 + idx * 50}>
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => handleOpen(book)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handleOpen(book);
                      }
                    }}
                    className="group flex h-full cursor-pointer flex-col items-center gap-6 rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-all duration-300 hover:border-amber-600/45 hover:shadow-lg sm:flex-row sm:items-start"
                  >
                    <div
                      className={`flex h-48 w-32 shrink-0 flex-col justify-between rounded-l-sm rounded-r-lg bg-gradient-to-br ${
                        book.coverBg || "from-zinc-800 via-zinc-900 to-black"
                      } p-3.5 text-white shadow-lg transition-transform duration-300 group-hover:-translate-y-1`}
                    >
                      <div className="flex h-full flex-col justify-between border border-white/20 p-2.5">
                        <div>
                          {book.coverTag && (
                            <p className="mb-1 text-[8px] font-bold uppercase tracking-[0.14em] text-amber-200/90">
                              {book.coverTag}
                            </p>
                          )}
                          <h4 className="font-editorial text-sm italic leading-snug">
                            {book.title}
                          </h4>
                        </div>
                        <span className="text-[8px] uppercase text-white/75">
                          {book.year}
                        </span>
                      </div>
                    </div>

                    <div className="flex h-full flex-1 flex-col justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getStatusBadgeClass(
                              book.status
                            )}`}
                          >
                            <span
                              aria-hidden="true"
                              className={`h-1.5 w-1.5 rounded-full ${
                                isPublishedStatus(book.status)
                                  ? "bg-emerald-500"
                                  : "bg-amber-500"
                              }`}
                            />
                            <span>{getStatusLabel(book.status)}</span>
                          </span>

                          <span className="text-xs text-[var(--text-secondary)]">
                            {[book.year, book.pages].filter(Boolean).join(" • ")}
                          </span>
                        </div>

                        <h4 className="mt-2 text-lg font-bold text-[var(--text-primary)] transition-colors group-hover:text-amber-700 dark:group-hover:text-amber-400">
                          {book.title}
                        </h4>
                        {book.subtitle && (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                            {book.subtitle}
                          </p>
                        )}
                      </div>

                      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-hairline)] pt-3 text-xs font-bold text-[#A64B14] dark:text-amber-400">
                        <span className="font-normal text-[var(--text-secondary)]">
                          {book.category}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <span>Baca Pratinjau</span>
                          <FiArrowRight
                            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}