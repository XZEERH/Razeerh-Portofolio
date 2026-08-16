"use client";

/**
 * Poster statis premium sebagai pengganti scene 3D.
 * Dipakai saat: quality === "fallback", model GLB gagal dimuat, atau
 * sebagai lapisan "muncul instan" sebelum Canvas 3D siap (lihat bagian 16, 30, 34 prompt).
 *
 * Sengaja dibuat sebagai vektor SVG (bukan file WebP/AVIF) karena environment build ini
 * tidak memiliki akses render/foto nyata dari model robot. Siluet ini dirancang untuk
 * meniru komposisi head+chest dari RobotScene (glossy monokrom, visor menyala, grid tipis)
 * sehingga transisi ke versi 3D terasa mulus. Untuk hasil terbaik, ganti nanti dengan
 * render WebP/AVIF asli dari model tesla-robot.glb (export screenshot dari Canvas).
 */
export default function RobotFallback({ className = "" }: { className?: string }) {
  return (
    <div
      className={`absolute inset-0 flex items-center justify-center pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <div className="relative w-full h-full max-w-[720px] mx-auto motion-safe:animate-robot-float">
        {/* Ambient glow di belakang robot, senada dengan glow bulat yang sudah ada di Hero */}
        <div className="absolute top-[18%] left-1/2 -translate-x-1/2 w-[420px] h-[420px] bg-white/[0.06] rounded-full blur-[90px]" />

        <svg
          viewBox="0 0 600 700"
          className="absolute top-[6%] left-1/2 -translate-x-1/2 w-[70%] max-w-[420px] h-auto drop-shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="shellGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5f5f5" />
              <stop offset="35%" stopColor="#b8b8bc" />
              <stop offset="60%" stopColor="#3a3a3f" />
              <stop offset="100%" stopColor="#0c0c0e" />
            </linearGradient>
            <linearGradient id="shellGradSoft" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e8e8ea" />
              <stop offset="100%" stopColor="#1a1a1d" />
            </linearGradient>
            <linearGradient id="visorGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.15" />
              <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0.15" />
            </linearGradient>
            <radialGradient id="jointGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Bahu / dada */}
          <path
            d="M110 700 L110 480 Q110 380 200 350 L400 350 Q490 380 490 480 L490 700 Z"
            fill="url(#shellGradSoft)"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.5"
          />
          {/* Panel dada tengah */}
          <path
            d="M255 420 L345 420 L360 620 L300 660 L240 620 Z"
            fill="url(#shellGrad)"
            stroke="rgba(255,255,255,0.15)"
            strokeWidth="1"
          />
          {/* Lampu indikator dada */}
          <circle cx="300" cy="470" r="7" fill="url(#jointGlow)" />
          <circle cx="300" cy="470" r="3" fill="#ffffff" />

          {/* Leher */}
          <rect x="272" y="320" width="56" height="60" rx="10" fill="url(#shellGrad)" />

          {/* Kepala */}
          <path
            d="M220 220 Q220 130 300 130 Q380 130 380 220 L378 260 Q378 305 300 305 Q222 305 222 260 Z"
            fill="url(#shellGrad)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1.5"
          />
          {/* Visor */}
          <rect x="245" y="205" width="110" height="26" rx="13" fill="#0a0a0b" />
          <rect x="255" y="213" width="90" height="10" rx="5" fill="url(#visorGrad)" />

          {/* Aksen sisi kepala */}
          <circle cx="222" cy="220" r="5" fill="url(#jointGlow)" />
          <circle cx="378" cy="220" r="5" fill="url(#jointGlow)" />
        </svg>

        {/* Grid tipis sebagai atmosfer teknikal, senada dengan background situs */}
        <div
          className="absolute inset-0 opacity-[0.15]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px",
            maskImage:
              "radial-gradient(ellipse 50% 40% at 50% 30%, black 0%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 50% 40% at 50% 30%, black 0%, transparent 75%)",
          }}
        />
      </div>
    </div>
  );
}
