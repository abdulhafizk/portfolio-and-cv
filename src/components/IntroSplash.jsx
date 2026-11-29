import { useEffect, useState } from "react";
import { GlassIconReveal } from "./LiquidGlassLogoReveal";

// Ganti string di bawah dengan kode <svg>...</svg> milikmu,
// atau ganti dengan path gambar logo di folder public/ (misal: "/logo.png")
const MY_LOGO = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100">
  <rect x="18" y="18" width="64" height="64" rx="18" fill="none" stroke="currentColor" stroke-width="10"/>
  <circle cx="50" cy="50" r="14" fill="currentColor"/>
</svg>`;

export default function IntroSplash({ isDark, onFinish }) {
  const [fadingOut, setFadingOut] = useState(false);

  useEffect(() => {
    // Kunci scroll halaman utama selama animasi intro tampil
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  const handleClose = () => {
    if (fadingOut) return;
    setFadingOut(true);
    setTimeout(() => {
      onFinish?.();
    }, 550);
  };

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center transition-opacity duration-500 ${
        fadingOut ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <GlassIconReveal
        logo={"/logo.png"}
        label="Logo Portofolio"
        look={isDark ? "dark" : "light"}
        // Samakan warna latar dengan --bg-canvas proyekmu
        background={isDark ? "#16171d" : "#faf9f6"}
        // Warna logo (akan diabaikan jika originalColors={true})
        logoColor={isDark ? "#fbbf24" : "#b45309"}
        // Ubah menjadi true jika logo PNG/SVG kamu punya banyak warna asli
        originalColors={true}
        loop={false}
        speed={0.8 } // Naikin angkanya biar lebih cepat selesai
        tuning={{
          glide: 1.5,   // Durasi logo membesar & dibiaskan kaca (default: 2.3 detik)
          present: 1.6, // Total waktu hingga kaca melepaskan logo (default: 2.4 detik)
        }}
        logoScale={0.62}
        finalScale={0.82}
        onComplete={handleClose}
        className="h-svh w-full"
      />

      <button
        type="button"
        onClick={handleClose}
        className="fixed bottom-8 right-8 z-10 cursor-pointer rounded-full border border-stone-400/30 bg-black/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-stone-600 backdrop-blur-xs transition-colors hover:border-amber-500/60 hover:text-stone-900 dark:bg-white/10 dark:text-stone-300 dark:hover:text-white"
      >
        Lewati Intro →
      </button>
    </div>
  );
}