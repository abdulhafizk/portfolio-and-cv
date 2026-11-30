import {
  FiBriefcase,
  FiBookOpen,
  FiMapPin,
  FiCheck,
  FiCompass,
  FiLayers,
  FiActivity,
  FiStar,
} from "react-icons/fi";
import {
  PROFILE_DATA,
  EXPERIENCE_DATA,
  EDUCATION_DATA,
} from "../data/portfolioData";
import Reveal from "./Reveal";

function isCurrentPeriod(period = "") {
  return /sekarang|present|now/i.test(period);
}

function hasMeaningfulText(value = "") {
  const cleaned = String(value).trim();
  return cleaned.length > 0 && cleaned !== "-" && cleaned !== "—";
}

export default function About() {
  const experienceList = Array.isArray(EXPERIENCE_DATA) ? EXPERIENCE_DATA : [];
  const educationList = Array.isArray(EDUCATION_DATA) ? EDUCATION_DATA : [];

  const experienceCount = experienceList.length;
  const educationCount = educationList.length;
  const activeExperienceCount = experienceList.filter((item) =>
    isCurrentPeriod(item?.period)
  ).length;

  const focusAreas = Array.isArray(PROFILE_DATA?.focusAreas)
    ? PROFILE_DATA.focusAreas.filter(Boolean)
    : ["Frontend Development", "UI/UX & Visual", "Organisasi & Dakwah"];

  const additionalRoles = Array.isArray(PROFILE_DATA?.additionalRoles)
    ? PROFILE_DATA.additionalRoles.filter(Boolean)
    : Array.isArray(PROFILE_DATA?.extraRoles)
      ? PROFILE_DATA.extraRoles.filter(Boolean)
      : [
          "Audio & Live Stream Kajian",
          "Khatib Jum'at & Imam Masjid",
          "Kultum Ramadhan",
        ];

  const summaryText = hasMeaningfulText(PROFILE_DATA?.aboutSummary)
    ? PROFILE_DATA.aboutSummary
    : "Frontend developer dan antusias UI/UX yang berfokus menciptakan pengalaman digital yang mulus. Dengan kepekaan desain dan fondasi teknologi frontend yang kuat, saya berupaya mewujudkan ide-ide inovatif melalui antarmuka yang intuitif dan interaksi pengguna yang menarik.";

return (
    <section
      id="about"
      className="border-t border-[var(--border-hairline)] bg-[var(--bg-subtle)]/55 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header Bagian */}
        <Reveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700 dark:text-amber-400">
              Tentang & Riwayat
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
              Perjalanan akademik dan{" "}
              <span className="font-editorial text-4xl font-normal italic text-amber-700 dark:text-amber-400 sm:text-5xl">
                pengalaman praktik
              </span>
            </h2>
          </div>

          {hasMeaningfulText(PROFILE_DATA?.location) && (
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-primary)] shadow-2xs">
              <FiMapPin
                className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400"
                aria-hidden="true"
              />
              <span>{PROFILE_DATA.location}</span>
            </div>
          )}
        </Reveal>

        {/* Baris Atas: Ringkasan Profil + Rekam Jejak */}
        <div className="mt-10 grid gap-5 lg:grid-cols-12">
          <Reveal
            delay={40}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-amber-600/40 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-amber-700 dark:text-amber-400">
                  <FiCompass className="h-4 w-4" aria-hidden="true" />
                  <span>Ringkasan Profil</span>
                </div>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
                  Pendekatan Terstruktur
                </span>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
                {summaryText}
              </p>
            </div>

            <div className="mt-6 space-y-3 border-t border-[var(--border-hairline)] pt-4">
              {focusAreas.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <FiLayers
                      className="h-3.5 w-3.5 text-amber-700 dark:text-amber-400"
                      aria-hidden="true"
                    />
                    <span>Fokus:</span>
                  </span>
                  {focusAreas.map((area, idx) => (
                    <span
                      key={`focus-${idx}`}
                      className="rounded-xl border border-amber-500/25 bg-amber-500/10 px-3 py-1 text-xs font-medium text-amber-800 dark:text-amber-300"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              )}

              {additionalRoles.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="mr-1 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                    <FiStar
                      className="h-3.5 w-3.5 text-[var(--text-secondary)]"
                      aria-hidden="true"
                    />
                    <span>Peran & Skill Tambahan:</span>
                  </span>
                  {additionalRoles.map((roleItem, idx) => (
                    <span
                      key={`extra-${idx}`}
                      className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/80 px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {roleItem}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </Reveal>

          <Reveal
            delay={80}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-amber-600/40 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2 border-b border-[var(--border-hairline)] pb-4">
                <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
                  <FiActivity
                    className="h-4 w-4 text-amber-700 dark:text-amber-400"
                    aria-hidden="true"
                  />
                  <span>Rekam Jejak</span>
                </div>
                <span className="rounded-full border border-amber-500/25 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                  Overview
                </span>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                Kombinasi pengalaman teknis, kegiatan lapangan/komunitas, serta
                pendidikan formal dan pesantren.
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <div className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 px-4 py-3">
                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  Pengalaman
                </span>
                <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {String(experienceCount).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/65 px-4 py-3">
                <span className="text-sm font-medium text-[var(--text-secondary)]">
                  Pendidikan
                </span>
                <span className="text-2xl font-bold tracking-tight text-[var(--text-primary)]">
                  {String(educationCount).padStart(2, "0")}
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-amber-500/35 bg-amber-500/10 px-4 py-3">
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-amber-800 dark:text-amber-300">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-amber-500"
                  />
                  <span>Aktif</span>
                </span>
                <span className="text-2xl font-bold tracking-tight text-amber-700 dark:text-amber-400">
                  {String(activeExperienceCount).padStart(2, "0")}
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        {/* Bagian Bawah 50% : 50% -> Kiri Pendidikan | Kanan Pengalaman */}
        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          {/* Kolom Kiri (50%): Pendidikan */}
          <Reveal
            delay={120}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-emerald-600/40 sm:p-7"
          >
            <div>
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-emerald-700 dark:text-emerald-400">
                    <FiBookOpen className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      Pendidikan
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Riwayat studi formal & pesantren
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                  {educationCount} Jenjang
                </span>
              </div>

              <div>
                {educationList.map((edu, index) => {
                  const active = isCurrentPeriod(edu.period);
                  const isLast = index === educationList.length - 1;
                  const highlights = edu.highlights?.filter(Boolean) ?? [];
                  const hasLocation = hasMeaningfulText(edu.location);
                  const hasDesc = hasMeaningfulText(edu.description);

                  return (
                    <div
                      key={edu.id || `edu-${index}`}
                      className="group flex gap-3.5 sm:gap-4"
                    >
                      {/* Jalur Titik & Garis Simetris (Item Terakhir Tetap Ada Garisnya) */}
                      <div className="flex w-5 shrink-0 flex-col items-center">
                        <div className="relative mt-1 flex h-4 w-4 items-center justify-center">
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/50"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className={`relative z-10 h-3 w-3 rounded-full transition-all duration-300 group-hover:scale-125 ${
                              active
                                ? "bg-emerald-500 shadow-[0_0_12px_rgba(16,185,129,0.75)]"
                                : "border-2 border-stone-500/70 bg-[var(--bg-surface)] group-hover:border-emerald-400 group-hover:bg-emerald-400/20"
                            }`}
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className={`my-1.5 w-[2px] rounded-full transition-colors duration-300 ${
                            isLast
                              ? "h-12 bg-gradient-to-b from-emerald-500/55 via-[var(--border-hairline)] to-transparent"
                              : active
                                ? "flex-1 bg-gradient-to-b from-emerald-500/80 via-emerald-500/25 to-[var(--border-hairline)]"
                                : "flex-1 bg-[var(--border-hairline)] group-hover:bg-emerald-500/35"
                          }`}
                        />
                      </div>

                      {/* Konten Tanpa Kotak */}
                      <article className={`min-w-0 flex-1 ${isLast ? "pb-2" : "pb-6"}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${
                              active
                                ? "text-emerald-700 dark:text-emerald-400"
                                : "text-[var(--text-secondary)]"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-emerald-500"
                              />
                            )}
                            <span>{edu.period}</span>
                          </span>

                          {hasMeaningfulText(edu.gpa) && (
                            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-primary)]">
                              {edu.gpa}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-1.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                          {edu.degree}
                        </h4>
                        <p className="mt-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                          {edu.institution}
                          {hasLocation ? ` · ${edu.location}` : ""}
                        </p>

                        {hasDesc && (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                            {edu.description}
                          </p>
                        )}

                        {highlights.length > 0 && (
                          <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                            {highlights.map((point, idx) => (
                              <li
                                key={`${edu.id || index}-hl-${idx}`}
                                className="flex items-start gap-2"
                              >
                                <FiCheck
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-700 dark:text-emerald-400"
                                  aria-hidden="true"
                                />
                                <span className="leading-relaxed">{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-secondary)]">
              <span>Disiplin akademik, tahfidz & karakter</span>
              <span className="font-semibold text-[var(--text-primary)]">
                Terverifikasi
              </span>
            </div>
          </Reveal>

          {/* Kolom Kanan (50%): Pengalaman */}
          <Reveal
            delay={160}
            className="flex flex-col justify-between rounded-3xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 transition-colors duration-200 hover:border-amber-600/40 sm:p-7"
          >
            <div>
              <div className="mb-6 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-amber-700 dark:text-amber-400">
                    <FiBriefcase className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--text-primary)]">
                      Pengalaman
                    </h3>
                    <p className="text-xs text-[var(--text-secondary)]">
                      Peran organisasi, tim & proyek
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-3 py-1 text-[11px] font-semibold text-[var(--text-secondary)]">
                  {experienceCount} Peran
                </span>
              </div>

              <div>
                {experienceList.map((item, index) => {
                  const active = isCurrentPeriod(item.period);
                  const isLast = index === experienceList.length - 1;
                  const highlights = item.highlights?.filter(Boolean) ?? [];
                  const hasOrg = hasMeaningfulText(item.organization);
                  const hasLocation = hasMeaningfulText(item.location);
                  const hasDesc = hasMeaningfulText(item.description);

                  return (
                    <div
                      key={item.id || `exp-${index}`}
                      className="group flex gap-3.5 sm:gap-4"
                    >
                      {/* Jalur Titik & Garis Simetris (Item Terakhir Tetap Ada Garisnya) */}
                      <div className="flex w-5 shrink-0 flex-col items-center">
                        <div className="relative mt-1 flex h-4 w-4 items-center justify-center">
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400/50"
                            />
                          )}
                          <span
                            aria-hidden="true"
                            className={`relative z-10 h-3 w-3 rounded-full transition-all duration-300 group-hover:scale-125 ${
                              active
                                ? "bg-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.8)]"
                                : "border-2 border-stone-500/70 bg-[var(--bg-surface)] group-hover:border-amber-400 group-hover:bg-amber-400/20"
                            }`}
                          />
                        </div>

                        <div
                          aria-hidden="true"
                          className={`my-1.5 w-[2px] rounded-full transition-colors duration-300 ${
                            isLast
                              ? "h-12 bg-gradient-to-b from-amber-400/55 via-[var(--border-hairline)] to-transparent"
                              : active
                                ? "flex-1 bg-gradient-to-b from-amber-400/85 via-amber-400/25 to-[var(--border-hairline)]"
                                : "flex-1 bg-[var(--border-hairline)] group-hover:bg-amber-400/35"
                          }`}
                        />
                      </div>

                      {/* Konten Tanpa Kotak */}
                      <article className={`min-w-0 flex-1 ${isLast ? "pb-2" : "pb-6"}`}>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider ${
                              active
                                ? "text-amber-700 dark:text-amber-400"
                                : "text-[var(--text-secondary)]"
                            }`}
                          >
                            {active && (
                              <span
                                aria-hidden="true"
                                className="h-1.5 w-1.5 rounded-full bg-amber-400"
                              />
                            )}
                            <span>{item.period}</span>
                          </span>

                          {hasLocation && (
                            <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
                              {item.location}
                            </span>
                          )}
                        </div>

                        <h4 className="mt-1.5 text-sm font-bold text-[var(--text-primary)] sm:text-base">
                          {item.role}
                        </h4>

                        {hasOrg && (
                          <p className="mt-0.5 text-xs font-semibold text-amber-700 dark:text-amber-400">
                            {item.organization}
                          </p>
                        )}

                        {hasDesc && (
                          <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)] sm:text-sm">
                            {item.description}
                          </p>
                        )}

                        {highlights.length > 0 && (
                          <ul className="mt-2.5 space-y-1.5 text-xs text-[var(--text-secondary)]">
                            {highlights.map((point, idx) => (
                              <li
                                key={`${item.id || index}-hl-${idx}`}
                                className="flex items-start gap-2"
                              >
                                <FiCheck
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700 dark:text-amber-400"
                                  aria-hidden="true"
                                />
                                <span className="leading-relaxed">{point}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </article>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between gap-4 border-t border-[var(--border-hairline)] pt-4 text-xs text-[var(--text-secondary)]">
              <span>Kolaborasi, kepemimpinan & eksekusi</span>
              <span className="font-semibold text-[var(--text-primary)]">
                Lini Masa Aktif
              </span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}