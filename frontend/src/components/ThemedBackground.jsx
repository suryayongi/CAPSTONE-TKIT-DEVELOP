import React from 'react';

const CloudSvg = ({ className = '', fill = '#FFFFFF' }) => (
  <svg viewBox="0 0 180 80" fill="none" className={className} aria-hidden="true">
    <path
      d="M42 68H142C158.569 68 172 54.5685 172 38C172 22.8 160.6 10.2 145.9 8.3C140.4 3.1 132.9 0 124.7 0C111.7 0 100.6 8.2 96.3 19.7C92.4 17.5 87.9 16.2 83 16.2C68.6 16.2 56.9 27.9 56.9 42.3C56.9 43.3 57 44.3 57.1 45.2C53.2 43.2 48.7 42 44 42C28.5 42 16 53.5 16 68H42Z"
      fill={fill}
    />
  </svg>
);

const StarSvg = ({ className = '', fill = '#FBBF24' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 2L21.9 12.1L32.8 13L24.4 20.1L27 30.8L18 25L9 30.8L11.6 20.1L3.2 13L14.1 12.1L18 2Z"
      fill={fill}
    />
  </svg>
);

const HotAirBalloonSvg = ({ className = '', topColor = '#FB923C', stripeColor = '#FACC15' }) => (
  <svg viewBox="0 0 90 120" fill="none" className={className} aria-hidden="true">
    <ellipse cx="45" cy="44" rx="34" ry="38" fill={topColor} />
    <ellipse cx="45" cy="44" rx="18" ry="38" fill={stripeColor} fillOpacity="0.85" />
    <path d="M29 77L35 90H55L61 77H29Z" fill={topColor} />
    <line x1="36" y1="90" x2="38" y2="100" stroke="#92400E" strokeWidth="2" />
    <line x1="54" y1="90" x2="52" y2="100" stroke="#92400E" strokeWidth="2" />
    <rect x="34" y="100" width="22" height="14" rx="4" fill="#D97706" />
  </svg>
);

const ButterflySvg = ({ className = '', wingColor = '#F472B6', accentColor = '#FACC15' }) => (
  <svg viewBox="0 0 70 54" fill="none" className={className} aria-hidden="true">
    <ellipse cx="20" cy="20" rx="16" ry="13" transform="rotate(-18 20 20)" fill={wingColor} />
    <ellipse cx="50" cy="20" rx="16" ry="13" transform="rotate(18 50 20)" fill={wingColor} />
    <ellipse cx="23" cy="36" rx="11" ry="9" transform="rotate(16 23 36)" fill={accentColor} />
    <ellipse cx="47" cy="36" rx="11" ry="9" transform="rotate(-16 47 36)" fill={accentColor} />
    <rect x="33" y="14" width="4" height="28" rx="2" fill="#475569" />
  </svg>
);

const LanternSvg = ({ className = '' }) => (
  <svg viewBox="0 0 60 115" fill="none" className={className} aria-hidden="true">
    <line x1="30" y1="0" x2="30" y2="28" stroke="#D97706" strokeWidth="2.5" />
    <path d="M22 28H38L44 40H16L22 28Z" fill="#059669" />
    <rect x="16" y="40" width="28" height="44" rx="8" fill="#FDE68A" stroke="#059669" strokeWidth="3" />
    <ellipse cx="30" cy="62" rx="7" ry="12" fill="#F59E0B" fillOpacity="0.65" />
    <path d="M18 84H42L36 94H24L18 84Z" fill="#059669" />
    <circle cx="30" cy="100" r="3.5" fill="#D97706" />
  </svg>
);

const FishSvg = ({ className = '', bodyColor = '#38BDF8', finColor = '#F59E0B', flip = false }) => (
  <svg
    viewBox="0 0 84 48"
    fill="none"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <path d="M18 24L2 10V38L18 24Z" fill={finColor} />
    <ellipse cx="46" cy="24" rx="28" ry="16" fill={bodyColor} />
    <path d="M40 9C46 2 56 3 58 10L40 9Z" fill={finColor} />
    <circle cx="60" cy="21" r="3.2" fill="#FFFFFF" />
    <circle cx="61" cy="21" r="1.6" fill="#0F172A" />
  </svg>
);

export const ThemedBackground = ({ themeId = 'default' }) => {
  if (!themeId || themeId === 'default') return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none overflow-hidden select-none z-0"
      aria-hidden="true"
    >
      {/* 1. LANGIT CERIA */}
      {themeId === 'langit_ceria' && (
        <>
          {/* Pelangi lembut pojok kiri atas */}
          <svg
            viewBox="0 0 260 160"
            className="hidden sm:block absolute -left-14 top-14 w-64 opacity-45"
            fill="none"
          >
            <path d="M10 150 A120 120 0 0 1 250 150" stroke="#F87171" strokeWidth="12" strokeLinecap="round" />
            <path d="M26 150 A104 104 0 0 1 234 150" stroke="#FBBF24" strokeWidth="12" strokeLinecap="round" />
            <path d="M42 150 A88 88 0 0 1 218 150" stroke="#34D399" strokeWidth="12" strokeLinecap="round" />
            <path d="M58 150 A72 72 0 0 1 202 150" stroke="#38BDF8" strokeWidth="12" strokeLinecap="round" />
          </svg>

          {/* Matahari lembut berputar pelan di kanan atas */}
          <svg
            viewBox="0 0 120 120"
            className="absolute right-4 sm:right-10 top-20 w-20 sm:w-28 opacity-55 madani-bg-spin-slow"
            fill="none"
          >
            <circle cx="60" cy="60" r="28" fill="#FDE047" />
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
              <rect
                key={deg}
                x="56"
                y="8"
                width="8"
                height="18"
                rx="4"
                fill="#FACC15"
                transform={`rotate(${deg} 60 60)`}
              />
            ))}
          </svg>

          {/* Awan melayang pelan kiri & kanan */}
          <CloudSvg className="absolute left-2 sm:left-8 top-44 w-32 sm:w-44 opacity-85 madani-bg-drift-slow" />
          <CloudSvg className="hidden lg:block absolute right-6 top-72 w-40 opacity-80 madani-bg-drift-reverse" />
          <CloudSvg className="hidden xl:block absolute left-10 bottom-36 w-36 opacity-75 madani-bg-drift-slow" />
          <CloudSvg className="absolute right-4 bottom-24 w-32 sm:w-44 opacity-80 madani-bg-drift-reverse" />

          {/* Bintang berkelip lembut di pinggir */}
          <StarSvg className="hidden md:block absolute left-12 top-[52%] w-7 opacity-65 madani-bg-twinkle" fill="#F59E0B" />
          <StarSvg className="hidden md:block absolute right-14 top-[42%] w-6 opacity-60 madani-bg-twinkle-delay" fill="#38BDF8" />
          <StarSvg className="hidden lg:block absolute left-24 bottom-20 w-5 opacity-55 madani-bg-twinkle-delay" fill="#F472B6" />
        </>
      )}

      {/* 2. TAMAN & ALAM (SEMESTER GANJIL) */}
      {themeId === 'taman_hewan' && (
        <>
          <CloudSvg className="absolute left-4 top-24 w-32 sm:w-40 opacity-80 madani-bg-drift-slow" />
          <CloudSvg className="hidden md:block absolute right-8 top-28 w-36 opacity-75 madani-bg-drift-reverse" />

          {/* Kupu-kupu di tepi kiri & kanan */}
          <ButterflySvg
            className="hidden md:block absolute left-8 top-[42%] w-12 opacity-75 madani-bg-float"
            wingColor="#F472B6"
            accentColor="#FDE047"
          />
          <ButterflySvg
            className="hidden md:block absolute right-10 top-[34%] w-11 opacity-75 madani-bg-float-delay"
            wingColor="#38BDF8"
            accentColor="#A7F3D0"
          />

          {/* Daun lembut bergoyang di margin */}
          <svg
            viewBox="0 0 60 60"
            className="hidden lg:block absolute left-10 bottom-40 w-12 opacity-60 madani-bg-sway"
            fill="none"
          >
            <path d="M12 48C14 22 32 10 50 10C48 30 34 46 12 48Z" fill="#34D399" />
            <path d="M12 48L44 16" stroke="#059669" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <svg
            viewBox="0 0 60 60"
            className="hidden lg:block absolute right-12 bottom-44 w-11 opacity-60 madani-bg-sway-delay"
            fill="none"
          >
            <path d="M48 48C46 22 28 10 10 10C12 30 26 46 48 48Z" fill="#84CC16" />
            <path d="M48 48L16 16" stroke="#4D7C0F" strokeWidth="2.5" strokeLinecap="round" />
          </svg>

          {/* Bukit hijau pastel lembut di bagian bawah */}
          <svg
            viewBox="0 0 1440 180"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-24 sm:h-32 opacity-55"
            fill="none"
          >
            <path d="M0 110 Q320 20 720 95 T1440 80 L1440 180 L0 180 Z" fill="#A7F3D0" />
            <path d="M0 140 Q420 65 900 130 T1440 115 L1440 180 L0 180 Z" fill="#6EE7B7" fillOpacity="0.7" />
          </svg>
        </>
      )}

      {/* 3. KOTA & CITA-CITA / PROFESI (SEMESTER GENAP) */}
      {themeId === 'kota_profesi' && (
        <>
          <CloudSvg className="absolute left-6 top-24 w-32 sm:w-40 opacity-80 madani-bg-drift-slow" />
          <CloudSvg className="hidden md:block absolute right-10 top-24 w-36 opacity-80 madani-bg-drift-reverse" />

          {/* Balon udara melayang lembut di margin kiri & kanan */}
          <HotAirBalloonSvg
            className="hidden md:block absolute left-6 xl:left-12 top-[36%] w-14 xl:w-16 opacity-80 madani-bg-float"
            topColor="#FB923C"
            stripeColor="#FDE047"
          />
          <HotAirBalloonSvg
            className="hidden md:block absolute right-6 xl:right-12 top-[28%] w-12 xl:w-14 opacity-80 madani-bg-float-delay"
            topColor="#38BDF8"
            stripeColor="#C4B5FD"
          />
          <HotAirBalloonSvg
            className="hidden xl:block absolute left-16 bottom-32 w-11 opacity-65 madani-bg-float-delay"
            topColor="#F472B6"
            stripeColor="#FDE68A"
          />

          {/* Siluet kota pastel ceria di bawah */}
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-20 sm:h-28 opacity-40"
            fill="none"
          >
            <rect x="40" y="65" width="75" height="85" rx="8" fill="#93C5FD" />
            <rect x="130" y="45" width="90" height="105" rx="8" fill="#FDBA74" />
            <rect x="235" y="75" width="70" height="75" rx="8" fill="#C4B5FD" />
            <rect x="1120" y="60" width="85" height="90" rx="8" fill="#6EE7B7" />
            <rect x="1220" y="40" width="95" height="110" rx="8" fill="#93C5FD" />
            <rect x="1330" y="70" width="75" height="80" rx="8" fill="#FDBA74" />
            <rect x="0" y="128" width="1440" height="22" fill="#E2E8F0" />
          </svg>
        </>
      )}

      {/* 4. BAWAH LAUT */}
      {themeId === 'bawah_laut' && (
        <>
          {/* Gelembung naik perlahan di pinggir kiri & kanan */}
          <div className="absolute left-8 bottom-24 w-7 h-7 rounded-full border-2 border-cyan-400/60 bg-white/50 madani-bg-bubble" />
          <div className="hidden sm:block absolute left-16 bottom-44 w-4 h-4 rounded-full border-2 border-sky-400/60 bg-white/50 madani-bg-bubble-delay" />
          <div className="hidden md:block absolute left-10 top-[42%] w-6 h-6 rounded-full border-2 border-teal-400/50 bg-white/45 madani-bg-bubble" />

          <div className="absolute right-8 bottom-28 w-8 h-8 rounded-full border-2 border-sky-400/60 bg-white/50 madani-bg-bubble-delay" />
          <div className="hidden sm:block absolute right-16 bottom-52 w-5 h-5 rounded-full border-2 border-cyan-400/60 bg-white/50 madani-bg-bubble" />
          <div className="hidden md:block absolute right-12 top-[38%] w-6 h-6 rounded-full border-2 border-sky-400/50 bg-white/45 madani-bg-bubble-delay" />

          {/* Ikan kecil ramah di tepi */}
          <FishSvg
            className="hidden lg:block absolute left-6 top-[28%] w-16 opacity-65 madani-bg-drift-slow"
            bodyColor="#FB923C"
            finColor="#FACC15"
          />
          <FishSvg
            className="hidden lg:block absolute right-6 top-[56%] w-14 opacity-60 madani-bg-drift-reverse"
            bodyColor="#38BDF8"
            finColor="#2DD4BF"
            flip
          />

          {/* Ombak pastel lembut di bawah */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-24 sm:h-28 opacity-55"
            fill="none"
          >
            <path d="M0 90 Q180 40 360 90 T720 90 T1080 90 T1440 90 L1440 160 L0 160 Z" fill="#A5F3FC" />
            <path d="M0 118 Q220 75 440 118 T880 118 T1320 118 T1440 118 L1440 160 L0 160 Z" fill="#7DD3FC" fillOpacity="0.6" />
          </svg>
        </>
      )}

      {/* 5. NUANSA ISLAMI & RAMADHAN */}
      {themeId === 'islami_ramadhan' && (
        <>
          {/* Lentera bergoyang halus di pojok kiri & kanan atas */}
          <LanternSvg className="hidden md:block absolute left-8 xl:left-14 top-14 w-11 xl:w-12 opacity-75 origin-top madani-bg-sway" />
          <LanternSvg className="hidden md:block absolute right-8 xl:right-14 top-14 w-11 xl:w-12 opacity-75 origin-top madani-bg-sway-delay" />

          {/* Bulan sabit emas lembut */}
          <svg
            viewBox="0 0 80 80"
            className="hidden lg:block absolute left-10 top-[48%] w-14 opacity-65 madani-bg-float"
            fill="none"
          >
            <path
              d="M52 12C35 12 22 25 22 42C22 59 35 72 52 72C57 72 62 70.6 66 68C53 67 43 56 43 42C43 28 53 17 66 16C62 13.4 57 12 52 12Z"
              fill="#F59E0B"
            />
          </svg>

          {/* Bintang berkelip lembut */}
          <StarSvg className="hidden sm:block absolute right-14 top-[44%] w-7 opacity-65 madani-bg-twinkle" fill="#F59E0B" />
          <StarSvg className="hidden lg:block absolute left-20 bottom-36 w-5 opacity-55 madani-bg-twinkle-delay" fill="#10B981" />
          <StarSvg className="hidden lg:block absolute right-20 bottom-32 w-6 opacity-55 madani-bg-twinkle" fill="#FBBF24" />

          {/* Siluet kubah lembut di bagian bawah */}
          <svg
            viewBox="0 0 1440 150"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-20 sm:h-24 opacity-40"
            fill="none"
          >
            <path d="M0 150 L0 115 Q120 55 240 115 Q360 55 480 115 Q720 65 960 115 Q1080 55 1200 115 Q1320 55 1440 115 L1440 150 Z" fill="#A7F3D0" />
          </svg>
        </>
      )}
    </div>
  );
};
