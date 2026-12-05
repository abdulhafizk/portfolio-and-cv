import { useEffect, useState } from "react";
import {
  FiArrowRight,
  FiCopy,
  FiCheck,
  FiMapPin,
  FiClock,
  FiMail,
  FiArrowUpRight,
} from "react-icons/fi";
import { PROFILE_DATA } from "../data/portfolioData";

const DEFAULT_DESCRIPTION =
  "Mengembangkan aplikasi web modern yang cepat, responsif, dan terstruktur dengan perhatian pada detail antarmuka, keterbacaan tipografi, serta alur interaksi yang nyaman di berbagai perangkat.";

export default function Hero({ onShowToast, introDone = true }) {
  const [copied, setCopied] = useState(false);
  const [heroVisible, setHeroVisible] = useState(false);
  const [scrollFade, setScrollFade] = useState(1);

  // Fade-in baru berjalan setelah IntroSplash selesai
  useEffect(() => {
    if (!introDone) {
      setHeroVisible(false);
      return undefined;
    }
    const id = requestAnimationFrame(() => setHeroVisible(true));
    return () => cancelAnimationFrame(id);
  }, [introDone]);

  // Fade-out halus saat user scroll ke bawah menjauh dari Hero
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      const fadeStart = 120;
      const fadeEnd = 520;
      const progress = Math.min(
        1,
        Math.max(0, (y - fadeStart) / (fadeEnd - fadeStart))
      );
      setScrollFade(1 - progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const email = PROFILE_DATA?.email || "";
  const availabilityText =
    PROFILE_DATA?.availability ||
    PROFILE_DATA?.avaibility ||
    "Available for Project";
  const heroImage =
    PROFILE_DATA?.heroImage ||
    PROFILE_DATA?.avatar ||
    PROFILE_DATA?.photo ||
    "";
  const heroDescription =
    PROFILE_DATA?.heroSubheadline?.trim() || DEFAULT_DESCRIPTION;

  const initials = (PROFILE_DATA?.name || "AH")
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

  const socials = Array.isArray(PROFILE_DATA?.socials)
    ? PROFILE_DATA.socials.filter((s) => s?.name && s?.url)
    : [];

  const handleCopyEmail = async () => {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      onShowToast?.(`Email ${email} berhasil disalin.`);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onShowToast?.("Gagal menyalin email secara otomatis.");
    }
  };

  const revealStyle = (delayMs) => ({
    transitionDelay: heroVisible ? `${delayMs}ms` : "0ms",
  });

  const revealClass = () =>
    `transition-all duration-700 ease-out ${
      heroVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
    }`;

  const scrollOutY = Math.round((1 - scrollFade) * -28);

  return (
    <section
      id="hero"
      style={{
        opacity: scrollFade,
        transform: `translateY(${scrollOutY}px)`,
      }}
      className="relative mx-auto max-w-6xl overflow-x-clip px-5 pb-20 pt-14 transition-[opacity,transform] duration-150 ease-out sm:px-8 sm:pt-20 lg:pb-28"
    >
      {/* Aksen cahaya ambient rapi: hangat di kiri-atas, hijau tipis & terukur di area kanan-bawah */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/4 -z-10 h-80 w-80 rounded-full bg-[radial-gradient(circle,rgba(245,158,11,0.11)_0%,transparent_70%)] dark:bg-[radial-gradient(circle,rgba(251,191,36,0.09)_0%,transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-8 -z-10 h-72 w-72 rounded-full bg-[radial-gradient(circle,rgba(16,185,129,0.06)_0%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(52,211,153,0.06)_0%,transparent_72%)]"
      />

      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Kolom Kiri: Editorial Headline, Deskripsi & CTA */}
        <div className="space-y-7 lg:col-span-7">
          <div
            style={revealStyle(0)}
            className={`${revealClass()} inline-flex items-center gap-2.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-secondary)] transition-colors duration-200 hover:border-emerald-500/40`}
          >
            <span
              className="h-2 w-2 rounded-full bg-emerald-500"
              aria-hidden="true"
            />
            <span>{availabilityText}</span>
          </div>

          <div style={revealStyle(90)} className={`${revealClass()} space-y-4`}>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
              {PROFILE_DATA.role}
            </p>
            <h1 className="text-4xl font-bold leading-[1.12] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.35rem]">
              Merancang antarmuka web yang{" "}
              <span className="font-editorial text-5xl font-normal italic text-amber-700 dark:text-amber-400 sm:text-6xl">
                presisi, bersih, & berkarakter.
              </span>
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-[var(--text-secondary)] sm:text-[17px]">
              {heroDescription}
            </p>
          </div>

          <div
            style={revealStyle(180)}
            className={`${revealClass()} flex flex-wrap items-center gap-3.5 pt-1`}
          >
            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("projects")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="group/cta inline-flex cursor-pointer items-center gap-2.5 rounded-full bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-stone-800 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 dark:bg-amber-400 dark:text-stone-950 dark:hover:bg-amber-300"
            >
              <span>Eksplorasi Proyek</span>
              <FiArrowRight
                className="h-4 w-4 transition-transform duration-200 group-hover/cta:translate-x-1"
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-3.5 text-sm font-semibold text-[var(--text-primary)] transition-all duration-200 hover:-translate-y-0.5 hover:border-amber-600/50 active:scale-[0.98] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
            >
              <span>Hubungi Saya</span>
            </button>
          </div>

          {socials.length > 0 && (
            <div
              style={revealStyle(250)}
              className={`${revealClass()} flex flex-wrap items-center gap-4 border-t border-[var(--border-hairline)] pt-5`}
            >
              <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Kanal
              </span>
              {socials.map((social, idx) => (
                <a
                  key={`${social.name}-${idx}`}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group/link inline-flex cursor-pointer items-center gap-1 text-xs font-semibold text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-500"
                >
                  <span>{social.name}</span>
                  <FiArrowUpRight
                    className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          )}
        </div>

        {/* Kolom Kanan: Bingkai Visual + Kartu Status Mengambang */}
        <div
          style={revealStyle(160)}
          className={`${revealClass()} relative pb-8 sm:pb-10 lg:col-span-5`}
        >
          <div className="group/frame overflow-hidden rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-2.5 shadow-xs transition-colors duration-250 hover:border-amber-600/35 sm:p-3">
            <div className="aspect-[4/4.3] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)]/70 bg-[var(--bg-subtle)]">
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={PROFILE_DATA?.name || "Foto Profil"}
                  className="h-full w-full object-[75%_5%] object-cover transition-transform duration-500 ease-out group-hover/frame:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-amber-500/12 via-[var(--bg-surface)] to-[var(--bg-subtle)] p-6 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-500/25 bg-amber-400/15 font-editorial text-4xl italic text-amber-700 dark:text-amber-400">
                    {initials || "AH"}
                  </div>
                  <p className="text-base font-bold tracking-tight text-[var(--text-primary)]">
                    {PROFILE_DATA?.name}
                  </p>
                  <p className="max-w-[230px] text-xs leading-relaxed text-[var(--text-secondary)]">
                    {PROFILE_DATA?.role || "Frontend Developer & UI/UX Enthusiast"}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Kartu Ringkas Mengambang di Pojok Bawah */}
          <div className="animate-float-slow mt-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/95 p-5 shadow-lg backdrop-blur-xs transition-colors duration-200 hover:border-amber-600/35 sm:absolute sm:-bottom-10 sm:-right-5 sm:mt-0 sm:w-76">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-3">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-700 dark:text-emerald-400">
                <span
                  className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                  aria-hidden="true"
                />
                <span>{availabilityText}</span>
              </span>
            </div>

            <dl className="mt-2.5 divide-y divide-[var(--border-hairline)]/80 text-xs">
              <div className="flex items-center gap-3 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-amber-700 dark:text-amber-400">
                  <FiMapPin className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]/80">
                    Domisili
                  </dt>
                  <dd className="truncate font-medium text-[var(--text-primary)]">
                    {PROFILE_DATA?.location || "Indonesia"}
                  </dd>
                </div>
              </div>

              <div className="flex items-center gap-3 py-2.5">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-amber-700 dark:text-amber-400">
                  <FiClock className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]/80">
                    Waktu Balas
                  </dt>
                  <dd className="truncate font-medium text-[var(--text-primary)]">
                    Respons dalam 24 jam
                  </dd>
                </div>
              </div>

              {email && (
                <div className="flex items-center justify-between gap-2 pt-2.5 pb-0.5">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-amber-700 dark:text-amber-400">
                      <FiMail className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <dt className="text-[10px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]/80">
                        Email
                      </dt>
                      <dd className="truncate font-medium text-[var(--text-primary)]">
                        <a
                          href={`mailto:${email}`}
                          className="underline-offset-4 transition-colors hover:text-amber-700 hover:underline dark:hover:text-amber-400"
                        >
                          {email}
                        </a>
                      </dd>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Salin alamat email"
                    title="Salin email"
                    className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--text-secondary)] transition-colors hover:border-amber-500/40 hover:text-[var(--text-primary)]"
                  >
                    {copied ? (
                      <FiCheck
                        className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                    ) : (
                      <FiCopy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>
              )}
            </dl>

            {PROFILE_DATA?.signature && (
              <p className="mt-3 border-t border-[var(--border-hairline)] pt-2.5 text-right font-editorial text-xl italic text-[var(--text-secondary)]">
                {PROFILE_DATA.signature}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}