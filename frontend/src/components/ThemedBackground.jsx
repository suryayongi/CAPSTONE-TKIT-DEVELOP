import React from 'react';

const CloudSvg = ({ className = '', fill = '#FFFFFF', cute = false }) => (
  <svg viewBox="0 0 180 86" fill="none" className={className} aria-hidden="true">
    <path
      d="M42 70H142C158.6 70 172 56.6 172 40C172 24.8 160.6 12.2 145.9 10.3C140.4 5.1 132.9 2 124.7 2C111.7 2 100.6 10.2 96.3 21.7C92.4 19.5 87.9 18.2 83 18.2C68.6 18.2 56.9 29.9 56.9 44.3C56.9 45.3 57 46.3 57.1 47.2C53.2 45.2 48.7 44 44 44C28.5 44 16 55.5 16 70H42Z"
      fill={fill}
    />
    {cute && (
      <>
        <circle cx="88" cy="46" r="3" fill="#475569" />
        <circle cx="112" cy="46" r="3" fill="#475569" />
        <circle cx="81" cy="52" r="4" fill="#FDA4AF" fillOpacity="0.65" />
        <circle cx="119" cy="52" r="4" fill="#FDA4AF" fillOpacity="0.65" />
        <path d="M95 51Q100 56 105 51" stroke="#475569" strokeWidth="2.4" strokeLinecap="round" />
      </>
    )}
  </svg>
);

const SmilingSunSvg = ({ className = '' }) => (
  <div className={className} aria-hidden="true">
    <div className="relative w-full h-full">
      <svg viewBox="0 0 130 130" fill="none" className="w-full h-full madani-bg-spin-slow">
        {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
          <rect
            key={deg}
            x="60"
            y="4"
            width="10"
            height="20"
            rx="5"
            fill="#FACC15"
            transform={`rotate(${deg} 65 65)`}
          />
        ))}
      </svg>
      <svg viewBox="0 0 130 130" fill="none" className="absolute inset-0 w-full h-full">
        <circle cx="65" cy="65" r="34" fill="#FDE047" stroke="#F59E0B" strokeWidth="3" />
        <circle cx="53" cy="61" r="3.6" fill="#78350F" />
        <circle cx="77" cy="61" r="3.6" fill="#78350F" />
        <circle cx="46" cy="68" r="5" fill="#FB7185" fillOpacity="0.55" />
        <circle cx="84" cy="68" r="5" fill="#FB7185" fillOpacity="0.55" />
        <path d="M56 71Q65 80 74 71" stroke="#78350F" strokeWidth="3" strokeLinecap="round" />
      </svg>
    </div>
  </div>
);

const StarSvg = ({ className = '', fill = '#FBBF24' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M18 2L21.9 12.1L32.8 13L24.4 20.1L27 30.8L18 25L9 30.8L11.6 20.1L3.2 13L14.1 12.1L18 2Z"
      fill={fill}
    />
  </svg>
);

const BirdSvg = ({ className = '', color = '#38BDF8', wingColor = '#0284C7', flip = false }) => (
  <svg
    viewBox="0 0 70 50"
    fill="none"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <ellipse cx="36" cy="28" rx="18" ry="12" fill={color} />
    <path d="M52 25L64 28L52 32Z" fill="#F59E0B" />
    <path d="M18 27L6 20L10 32Z" fill={wingColor} />
    <circle cx="46" cy="24" r="2.6" fill="#0F172A" />
    <path
      d="M25 25Q36 4 47 22Q36 27 25 25Z"
      fill={wingColor}
      className="madani-wing-flap"
    />
  </svg>
);

const BalloonSvg = ({ className = '', color = '#F472B6', highlight = '#FBCFE8' }) => (
  <svg viewBox="0 0 64 110" fill="none" className={className} aria-hidden="true">
    <ellipse cx="32" cy="34" rx="24" ry="29" fill={color} />
    <ellipse cx="23" cy="24" rx="6" ry="10" transform="rotate(-18 23 24)" fill={highlight} fillOpacity="0.7" />
    <path d="M28 63L36 63L32 69Z" fill={color} />
    <path d="M32 69Q25 83 34 94Q40 102 31 108" stroke="#94A3B8" strokeWidth="2.2" strokeLinecap="round" fill="none" />
  </svg>
);

const HotAirBalloonSvg = ({ className = '', topColor = '#FB923C', stripeColor = '#FDE047' }) => (
  <svg viewBox="0 0 96 126" fill="none" className={className} aria-hidden="true">
    <ellipse cx="48" cy="46" rx="36" ry="40" fill={topColor} />
    <ellipse cx="48" cy="46" rx="20" ry="40" fill={stripeColor} fillOpacity="0.9" />
    <ellipse cx="48" cy="46" rx="8" ry="40" fill="#FFFFFF" fillOpacity="0.45" />
    <path d="M30 81L37 95H59L66 81H30Z" fill={topColor} />
    <line x1="39" y1="95" x2="41" y2="105" stroke="#78350F" strokeWidth="2.2" />
    <line x1="57" y1="95" x2="55" y2="105" stroke="#78350F" strokeWidth="2.2" />
    <rect x="36" y="105" width="24" height="16" rx="5" fill="#B45309" />
  </svg>
);

const PlaneSvg = ({ className = '' }) => (
  <svg viewBox="0 0 110 54" fill="none" className={className} aria-hidden="true">
    <path d="M16 30H82C94 30 104 26 104 22C104 17 95 14 82 14H34L18 4H10L18 18H10L6 24L16 30Z" fill="#EF4444" />
    <path d="M44 26L68 44H56L36 28Z" fill="#FACC15" />
    <circle cx="56" cy="21" r="3" fill="#E0F2FE" />
    <circle cx="66" cy="21" r="3" fill="#E0F2FE" />
    <circle cx="76" cy="21" r="3" fill="#E0F2FE" />
  </svg>
);

const ButterflySvg = ({ className = '', wingColor = '#F472B6', accentColor = '#FDE047' }) => (
  <svg viewBox="0 0 76 60" fill="none" className={className} aria-hidden="true">
    <g className="madani-wing-flap">
      <ellipse cx="21" cy="22" rx="18" ry="14" transform="rotate(-18 21 22)" fill={wingColor} />
      <ellipse cx="55" cy="22" rx="18" ry="14" transform="rotate(18 55 22)" fill={wingColor} />
      <ellipse cx="24" cy="40" rx="12" ry="10" transform="rotate(16 24 40)" fill={accentColor} />
      <ellipse cx="52" cy="40" rx="12" ry="10" transform="rotate(-16 52 40)" fill={accentColor} />
      <circle cx="20" cy="20" r="4" fill="#FFFFFF" fillOpacity="0.65" />
      <circle cx="56" cy="20" r="4" fill="#FFFFFF" fillOpacity="0.65" />
    </g>
    <rect x="35.5" y="14" width="5" height="32" rx="2.5" fill="#334155" />
    <path d="M36 14Q31 6 27 8" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
    <path d="M40 14Q45 6 49 8" stroke="#334155" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const BeeSvg = ({ className = '' }) => (
  <svg viewBox="0 0 70 54" fill="none" className={className} aria-hidden="true">
    <g className="madani-wing-flap">
      <ellipse cx="32" cy="14" rx="10" ry="7" transform="rotate(-18 32 14)" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
      <ellipse cx="44" cy="14" rx="10" ry="7" transform="rotate(18 44 14)" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
    </g>
    <ellipse cx="36" cy="31" rx="20" ry="13" fill="#FACC15" />
    <rect x="27" y="18" width="5" height="26" fill="#1E293B" />
    <rect x="37" y="18" width="5" height="26" fill="#1E293B" />
    <circle cx="49" cy="28" r="2.4" fill="#1E293B" />
    <path d="M48 34Q52 37 55 34" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M16 31L9 31" stroke="#1E293B" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const FlowerSvg = ({ className = '', petalColor = '#FB7185', centerColor = '#FACC15' }) => (
  <svg viewBox="0 0 64 90" fill="none" className={className} aria-hidden="true">
    <path d="M32 42V88" stroke="#16A34A" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="22" cy="68" rx="10" ry="5" transform="rotate(-25 22 68)" fill="#22C55E" />
    <ellipse cx="42" cy="64" rx="10" ry="5" transform="rotate(25 42 64)" fill="#22C55E" />
    {[0, 60, 120, 180, 240, 300].map((deg) => (
      <circle
        key={deg}
        cx="32"
        cy="17"
        r="10"
        fill={petalColor}
        transform={`rotate(${deg} 32 32)`}
      />
    ))}
    <circle cx="32" cy="32" r="10" fill={centerColor} />
  </svg>
);

const LanternSvg = ({ className = '', bodyColor = '#059669' }) => (
  <svg viewBox="0 0 64 132" fill="none" className={className} aria-hidden="true">
    <line x1="32" y1="0" x2="32" y2="34" stroke="#D97706" strokeWidth="2.8" />
    <path d="M23 34H41L48 48H16L23 34Z" fill={bodyColor} />
    <rect x="16" y="48" width="32" height="50" rx="10" fill="#FEF08A" stroke={bodyColor} strokeWidth="3.5" />
    <ellipse cx="32" cy="73" rx="10" ry="16" fill="#F59E0B" className="madani-lantern-glow" />
    <path d="M18 98H46L39 110H25L18 98Z" fill={bodyColor} />
    <line x1="32" y1="110" x2="32" y2="122" stroke="#D97706" strokeWidth="2.5" />
    <circle cx="32" cy="125" r="4.5" fill="#F59E0B" />
  </svg>
);

const FishSvg = ({ className = '', bodyColor = '#FB923C', stripeColor = '#FFFFFF', finColor = '#FACC15', flip = false }) => (
  <svg
    viewBox="0 0 92 54"
    fill="none"
    className={className}
    style={flip ? { transform: 'scaleX(-1)' } : undefined}
    aria-hidden="true"
  >
    <path d="M22 27L4 11V43L22 27Z" fill={finColor} />
    <ellipse cx="52" cy="27" rx="31" ry="18" fill={bodyColor} />
    <path d="M44 10C52 1 63 3 66 11L44 10Z" fill={finColor} />
    <rect x="44" y="10" width="6" height="34" rx="3" fill={stripeColor} fillOpacity="0.8" />
    <circle cx="68" cy="23" r="4" fill="#FFFFFF" />
    <circle cx="69.5" cy="23" r="2" fill="#0F172A" />
    <path d="M74 31Q78 34 81 31" stroke="#7C2D12" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const JellyfishSvg = ({ className = '', color = '#F472B6' }) => (
  <svg viewBox="0 0 66 84" fill="none" className={className} aria-hidden="true">
    <path d="M10 38C10 18 20 8 33 8C46 8 56 18 56 38H10Z" fill={color} fillOpacity="0.8" />
    <circle cx="25" cy="26" r="2.5" fill="#1E293B" />
    <circle cx="41" cy="26" r="2.5" fill="#1E293B" />
    <path d="M29 31Q33 35 37 31" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
    <path d="M18 38Q14 55 20 74" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M28 38Q32 58 26 78" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M38 38Q34 58 40 78" stroke={color} strokeWidth="3" strokeLinecap="round" />
    <path d="M48 38Q52 55 46 74" stroke={color} strokeWidth="3" strokeLinecap="round" />
  </svg>
);

export const ThemedBackground = ({ themeId = 'default', opacityClass = '' }) => {
  if (!themeId || themeId === 'default') return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none overflow-hidden select-none z-0 ${opacityClass}`}
      aria-hidden="true"
    >
      {/* 1. LANGIT CERIA — Pelangi, matahari tersenyum, awan jalan, burung mengepak & balon */}
      {themeId === 'langit_ceria' && (
        <>
          {/* Pelangi cerah pojok kiri atas */}
          <svg
            viewBox="0 0 280 170"
            className="absolute -left-16 top-14 w-56 sm:w-72 opacity-65"
            fill="none"
          >
            <path d="M10 160 A130 130 0 0 1 270 160" stroke="#FB7185" strokeWidth="14" strokeLinecap="round" />
            <path d="M26 160 A114 114 0 0 1 254 160" stroke="#FB923C" strokeWidth="14" strokeLinecap="round" />
            <path d="M42 160 A98 98 0 0 1 238 160" stroke="#FACC15" strokeWidth="14" strokeLinecap="round" />
            <path d="M58 160 A82 82 0 0 1 222 160" stroke="#34D399" strokeWidth="14" strokeLinecap="round" />
            <path d="M74 160 A66 66 0 0 1 206 160" stroke="#38BDF8" strokeWidth="14" strokeLinecap="round" />
          </svg>

          {/* Matahari tersenyum berputar ceria di pojok kanan atas */}
          <SmilingSunSvg className="absolute right-4 sm:right-8 top-20 w-20 sm:w-24 opacity-90" />

          {/* Awan melintas langit (tersebar rapi di beberapa ketinggian) */}
          <CloudSvg cute className="absolute top-24 left-0 w-36 sm:w-44 opacity-90 madani-cruise-right" />
          <CloudSvg className="absolute top-64 left-0 w-32 sm:w-40 opacity-85 madani-cruise-left" />
          <CloudSvg cute className="absolute bottom-32 left-0 w-36 opacity-85 madani-cruise-right-slow" />

          {/* Burung kecil mengepakkan sayap terbang melintas */}
          <BirdSvg className="absolute top-40 left-0 w-12 sm:w-14 opacity-85 madani-cruise-right-slow" color="#38BDF8" wingColor="#0284C7" />
          <BirdSvg className="absolute top-[55%] left-0 w-11 sm:w-13 opacity-80 madani-cruise-left-fast" color="#F472B6" wingColor="#DB2777" flip />

          {/* Balon warna-warni melayang naik-turun di kiri & kanan */}
          <BalloonSvg className="hidden sm:block absolute left-4 lg:left-8 top-[46%] w-12 lg:w-14 opacity-85 madani-bg-float" color="#F472B6" highlight="#FBCFE8" />
          <BalloonSvg className="hidden sm:block absolute right-4 lg:right-8 top-[40%] w-12 lg:w-14 opacity-85 madani-bg-float-delay" color="#38BDF8" highlight="#BAE6FD" />
          <BalloonSvg className="hidden md:block absolute left-10 bottom-24 w-11 opacity-80 madani-bg-float-delay" color="#FACC15" highlight="#FEF9C3" />

          {/* Bintang berkilau */}
          <StarSvg className="absolute left-6 top-[32%] w-7 opacity-85 madani-bg-twinkle" fill="#F59E0B" />
          <StarSvg className="absolute right-8 top-[64%] w-7 opacity-85 madani-bg-twinkle-delay" fill="#EC4899" />
          <StarSvg className="hidden md:block absolute right-14 top-[30%] w-6 opacity-80 madani-bg-twinkle" fill="#38BDF8" />

          {/* Rumput ceria & bunga bergoyang di bagian bawah */}
          <svg viewBox="0 0 1440 160" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-20 sm:h-28 opacity-75" fill="none">
            <path d="M0 105 Q360 30 720 95 T1440 85 L1440 160 L0 160 Z" fill="#86EFAC" />
            <path d="M0 130 Q480 65 960 120 T1440 110 L1440 160 L0 160 Z" fill="#4ADE80" fillOpacity="0.8" />
          </svg>
          <FlowerSvg className="hidden sm:block absolute left-5 bottom-4 w-11 origin-bottom madani-bg-sway" petalColor="#FB7185" />
          <FlowerSvg className="hidden sm:block absolute right-6 bottom-4 w-11 origin-bottom madani-bg-sway-delay" petalColor="#A855F7" />
        </>
      )}

      {/* 2. TAMAN & ALAM (SEMESTER GANJIL) — Kupu-kupu mengepak, lebah, bunga & bukit */}
      {themeId === 'taman_hewan' && (
        <>
          <SmilingSunSvg className="absolute right-4 sm:right-8 top-20 w-20 sm:w-24 opacity-85" />
          <CloudSvg className="absolute top-24 left-0 w-36 opacity-90 madani-cruise-right-slow" />
          <CloudSvg cute className="absolute top-44 left-0 w-32 opacity-85 madani-cruise-left" />

          {/* Kupu-kupu mengepakkan sayap & terbang ceria */}
          <ButterflySvg className="absolute left-3 sm:left-7 top-[36%] w-14 sm:w-16 opacity-90 madani-bg-float" wingColor="#F472B6" accentColor="#FDE047" />
          <ButterflySvg className="absolute right-3 sm:right-8 top-[32%] w-14 sm:w-16 opacity-90 madani-bg-float-delay" wingColor="#38BDF8" accentColor="#A7F3D0" />
          <ButterflySvg className="hidden md:block absolute left-10 bottom-36 w-12 opacity-85 madani-bee-bob" wingColor="#FB923C" accentColor="#FEF08A" />

          {/* Lebah lucu melenggok di tepi kanan */}
          <BeeSvg className="hidden sm:block absolute right-6 lg:right-12 top-[58%] w-13 sm:w-14 opacity-90 madani-bee-bob" />

          {/* Daun berguguran lembut di tepi */}
          <svg viewBox="0 0 40 40" className="hidden sm:block absolute left-[8%] top-0 w-7 opacity-75 madani-leaf-fall" fill="none">
            <path d="M6 34C8 14 20 6 34 6C32 22 22 32 6 34Z" fill="#22C55E" />
          </svg>
          <svg viewBox="0 0 40 40" className="hidden sm:block absolute right-[9%] top-0 w-7 opacity-75 madani-leaf-fall-2" fill="none">
            <path d="M34 34C32 14 20 6 6 6C8 22 18 32 34 34Z" fill="#84CC16" />
          </svg>

          {/* Bukit hijau berlapis & bunga bergoyang */}
          <svg viewBox="0 0 1440 180" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-24 sm:h-32 opacity-80" fill="none">
            <path d="M0 105 Q320 20 720 95 T1440 75 L1440 180 L0 180 Z" fill="#86EFAC" />
            <path d="M0 135 Q420 60 900 128 T1440 110 L1440 180 L0 180 Z" fill="#34D399" fillOpacity="0.85" />
          </svg>
          <FlowerSvg className="absolute left-3 sm:left-7 bottom-3 w-12 sm:w-14 origin-bottom madani-bg-sway" petalColor="#F472B6" />
          <FlowerSvg className="hidden sm:block absolute left-20 bottom-2 w-10 origin-bottom madani-bg-sway-delay" petalColor="#FACC15" centerColor="#F97316" />
          <FlowerSvg className="absolute right-3 sm:right-8 bottom-3 w-12 sm:w-14 origin-bottom madani-bg-sway-delay" petalColor="#FB923C" />
          <FlowerSvg className="hidden sm:block absolute right-20 bottom-2 w-10 origin-bottom madani-bg-sway" petalColor="#38BDF8" />
        </>
      )}

      {/* 3. KOTA & CITA-CITA (SEMESTER GENAP) — Balon udara, pesawat melintas, kota ceria */}
      {themeId === 'kota_profesi' && (
        <>
          <CloudSvg className="absolute top-24 left-0 w-36 opacity-90 madani-cruise-right" />
          <CloudSvg cute className="absolute top-48 left-0 w-32 opacity-85 madani-cruise-left" />

          {/* Pesawat merah ceria melintas langit */}
          <PlaneSvg className="absolute top-28 left-0 w-20 sm:w-24 opacity-90 madani-cruise-right" />

          {/* Balon udara melayang naik-turun di kiri & kanan */}
          <HotAirBalloonSvg
            className="absolute left-2 sm:left-6 lg:left-10 top-[34%] w-16 sm:w-20 opacity-90 madani-bg-float"
            topColor="#FB923C"
            stripeColor="#FDE047"
          />
          <HotAirBalloonSvg
            className="absolute right-2 sm:right-6 lg:right-10 top-[26%] w-16 sm:w-20 opacity-90 madani-bg-float-delay"
            topColor="#38BDF8"
            stripeColor="#C4B5FD"
          />
          <HotAirBalloonSvg
            className="hidden md:block absolute left-8 bottom-28 w-14 opacity-85 madani-bg-float-delay"
            topColor="#EC4899"
            stripeColor="#FEF08A"
          />
          <HotAirBalloonSvg
            className="hidden md:block absolute right-10 bottom-32 w-14 opacity-85 madani-bg-float"
            topColor="#10B981"
            stripeColor="#FDE68A"
          />

          <StarSvg className="hidden sm:block absolute left-14 top-28 w-6 opacity-80 madani-bg-twinkle" fill="#F59E0B" />
          <StarSvg className="hidden sm:block absolute right-16 top-[56%] w-6 opacity-80 madani-bg-twinkle-delay" fill="#38BDF8" />

          {/* Siluet kota warna-warni di bagian bawah */}
          <svg viewBox="0 0 1440 165" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-24 sm:h-32 opacity-65" fill="none">
            <rect x="24" y="65" width="78" height="100" rx="10" fill="#60A5FA" />
            <rect x="40" y="82" width="14" height="14" rx="3" fill="#FEF08A" />
            <rect x="66" y="82" width="14" height="14" rx="3" fill="#FEF08A" />
            <rect x="40" y="106" width="14" height="14" rx="3" fill="#FEF08A" />
            <rect x="66" y="106" width="14" height="14" rx="3" fill="#FEF08A" />

            <rect x="114" y="40" width="90" height="125" rx="10" fill="#FB923C" />
            <rect x="132" y="58" width="16" height="16" rx="3" fill="#FFFBEB" />
            <rect x="166" y="58" width="16" height="16" rx="3" fill="#FFFBEB" />
            <rect x="132" y="86" width="16" height="16" rx="3" fill="#FFFBEB" />
            <rect x="166" y="86" width="16" height="16" rx="3" fill="#FFFBEB" />

            <rect x="216" y="78" width="74" height="87" rx="10" fill="#A78BFA" />
            <rect x="1140" y="70" width="78" height="95" rx="10" fill="#34D399" />
            <rect x="1230" y="38" width="92" height="127" rx="10" fill="#38BDF8" />
            <rect x="1248" y="56" width="16" height="16" rx="3" fill="#FEF08A" />
            <rect x="1282" y="56" width="16" height="16" rx="3" fill="#FEF08A" />
            <rect x="1248" y="84" width="16" height="16" rx="3" fill="#FEF08A" />
            <rect x="1282" y="84" width="16" height="16" rx="3" fill="#FEF08A" />

            <rect x="1334" y="68" width="80" height="97" rx="10" fill="#F472B6" />
            <rect x="0" y="142" width="1440" height="23" fill="#94A3B8" fillOpacity="0.45" />
          </svg>
        </>
      )}

      {/* 4. BAWAH LAUT — Ikan berenang melintas, ubur-ubur, gelembung naik penuh & rumput laut */}
      {themeId === 'bawah_laut' && (
        <>
          {/* Gelembung naik dari bawah ke atas layar secara kontinu */}
          <div className="absolute left-[4%] bottom-0 w-7 h-7 rounded-full border-2 border-cyan-500/70 bg-white/60 madani-bubble-rise" />
          <div className="absolute left-[9%] bottom-0 w-4 h-4 rounded-full border-2 border-sky-500/70 bg-white/65 madani-bubble-rise-2" />
          <div className="hidden sm:block absolute left-[14%] bottom-0 w-6 h-6 rounded-full border-2 border-teal-500/65 bg-white/55 madani-bubble-rise-3" />

          <div className="absolute right-[4%] bottom-0 w-8 h-8 rounded-full border-2 border-sky-500/70 bg-white/60 madani-bubble-rise-2" />
          <div className="absolute right-[10%] bottom-0 w-5 h-5 rounded-full border-2 border-cyan-500/70 bg-white/65 madani-bubble-rise" />
          <div className="hidden sm:block absolute right-[15%] bottom-0 w-6 h-6 rounded-full border-2 border-teal-500/65 bg-white/55 madani-bubble-rise-3" />

          {/* Ikan berenang melintasi layar */}
          <FishSvg className="absolute top-28 left-0 w-18 sm:w-20 opacity-90 madani-cruise-right" bodyColor="#FB923C" finColor="#FACC15" />
          <FishSvg className="absolute top-[52%] left-0 w-16 sm:w-18 opacity-85 madani-cruise-left" bodyColor="#0EA5E9" finColor="#2DD4BF" flip />
          <FishSvg className="absolute bottom-32 left-0 w-14 sm:w-16 opacity-85 madani-cruise-right-slow" bodyColor="#F472B6" finColor="#FDE047" />

          {/* Ubur-ubur ceria mengapung di sisi kiri & kanan */}
          <JellyfishSvg className="hidden sm:block absolute left-4 lg:left-8 top-[38%] w-14 opacity-85 madani-bg-float" color="#F472B6" />
          <JellyfishSvg className="hidden sm:block absolute right-4 lg:right-8 top-[34%] w-14 opacity-85 madani-bg-float-delay" color="#A78BFA" />

          {/* Ombak bergerak + rumput laut bergoyang di bawah */}
          <svg viewBox="0 0 1520 165" preserveAspectRatio="none" className="absolute bottom-0 -left-8 w-[108%] h-24 sm:h-32 opacity-75 madani-wave-slide" fill="none">
            <path d="M0 85 Q190 30 380 85 T760 85 T1140 85 T1520 85 L1520 165 L0 165 Z" fill="#67E8F9" />
            <path d="M0 115 Q220 70 440 115 T880 115 T1320 115 T1520 115 L1520 165 L0 165 Z" fill="#38BDF8" fillOpacity="0.65" />
          </svg>
          <svg viewBox="0 0 50 110" className="absolute left-5 bottom-0 w-10 sm:w-12 opacity-80 origin-bottom madani-bg-sway" fill="none">
            <path d="M24 110Q10 78 26 52Q38 26 20 4" stroke="#10B981" strokeWidth="9" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 50 110" className="absolute right-6 bottom-0 w-10 sm:w-12 opacity-80 origin-bottom madani-bg-sway-delay" fill="none">
            <path d="M24 110Q38 78 22 52Q10 26 28 4" stroke="#14B8A6" strokeWidth="9" strokeLinecap="round" />
          </svg>
        </>
      )}

      {/* 5. NUANSA ISLAMI & RAMADHAN — 4 lentera berayun bercahaya, bulan sabit, bintang & kubah */}
      {themeId === 'islami_ramadhan' && (
        <>
          {/* 4 lentera gantung berayun lembut di pojok kiri & kanan atas */}
          <LanternSvg className="absolute left-3 sm:left-7 top-12 w-11 sm:w-13 opacity-90 origin-top madani-bg-sway" bodyColor="#059669" />
          <LanternSvg className="hidden md:block absolute left-18 top-12 w-9 opacity-80 origin-top madani-bg-sway-delay" bodyColor="#0D9488" />
          <LanternSvg className="absolute right-3 sm:right-7 top-12 w-11 sm:w-13 opacity-90 origin-top madani-bg-sway-delay" bodyColor="#059669" />
          <LanternSvg className="hidden md:block absolute right-18 top-12 w-9 opacity-80 origin-top madani-bg-sway" bodyColor="#0D9488" />

          {/* Awan lembut melintas */}
          <CloudSvg className="absolute top-36 left-0 w-36 opacity-75 madani-cruise-right-slow" fill="#FFFFFF" />

          {/* Bulan sabit emas bercahaya */}
          <svg
            viewBox="0 0 90 90"
            className="hidden sm:block absolute left-5 lg:left-10 top-[46%] w-16 lg:w-20 opacity-90 madani-bg-float"
            fill="none"
          >
            <path
              d="M58 14C39 14 24 29 24 48C24 67 39 82 58 82C64 82 69.5 80.3 74 77.3C59.5 76.2 48 64 48 48C48 32 59.5 19.8 74 18.7C69.5 15.7 64 14 58 14Z"
              fill="#F59E0B"
            />
          </svg>

          {/* Bintang emas & zamrud berkilau */}
          <StarSvg className="absolute right-6 lg:right-12 top-[44%] w-8 opacity-90 madani-bg-twinkle" fill="#F59E0B" />
          <StarSvg className="hidden sm:block absolute left-14 bottom-36 w-7 opacity-85 madani-bg-twinkle-delay" fill="#10B981" />
          <StarSvg className="hidden sm:block absolute right-14 bottom-32 w-7 opacity-85 madani-bg-twinkle" fill="#FBBF24" />
          <StarSvg className="hidden lg:block absolute left-24 top-[34%] w-5 opacity-80 madani-bg-twinkle-delay" fill="#F59E0B" />

          {/* Siluet kubah masjid hijau-emas lembut di bagian bawah */}
          <svg viewBox="0 0 1440 165" preserveAspectRatio="none" className="absolute bottom-0 left-0 w-full h-22 sm:h-28 opacity-65" fill="none">
            <path
              d="M0 165 L0 120 Q120 48 240 120 Q360 55 480 120 Q720 60 960 120 Q1080 55 1200 120 Q1320 48 1440 120 L1440 165 Z"
              fill="#6EE7B7"
            />
            <path
              d="M0 165 L0 138 Q180 88 360 138 Q720 96 1080 138 Q1260 88 1440 138 L1440 165 Z"
              fill="#34D399"
              fillOpacity="0.65"
            />
          </svg>
        </>
      )}
    </div>
  );
};
