export const VISUAL_THEMES = [
  {
    id: 'default',
    label: 'Klasik Polos',
    badge: 'Default',
    description: 'Latar krem bersih & tenang seperti tampilan awal.',
    bgClass: 'bg-[#FBF9F5]',
    previewGradient: 'linear-gradient(135deg, #FBF9F5 0%, #FFF5D6 100%)',
    swatches: ['#FBF9F5', '#FFC800', '#10B981'],
    icon: 'check_box_outline_blank'
  },
  {
    id: 'langit_ceria',
    label: 'Langit Ceria',
    badge: 'Umum',
    description: 'Awan melayang pelan, matahari & bintang ceria.',
    bgClass: 'bg-gradient-to-b from-[#E6F6FF] via-[#F5FBFF] to-[#FFFDF5]',
    previewGradient: 'linear-gradient(135deg, #BAE6FD 0%, #E0F2FE 55%, #FEF3C7 100%)',
    swatches: ['#38BDF8', '#FACC15', '#F472B6'],
    icon: 'wb_sunny'
  },
  {
    id: 'taman_hewan',
    label: 'Taman & Alam',
    badge: 'Sem. Ganjil',
    description: 'Bukit hijau pastel, daun & kupu-kupu lembut.',
    bgClass: 'bg-gradient-to-b from-[#E8FBF0] via-[#F6FEF9] to-[#FEFCE8]',
    previewGradient: 'linear-gradient(135deg, #A7F3D0 0%, #DCFCE7 55%, #FEF9C3 100%)',
    swatches: ['#10B981', '#84CC16', '#F59E0B'],
    icon: 'park'
  },
  {
    id: 'kota_profesi',
    label: 'Kota & Cita-Cita',
    badge: 'Sem. Genap',
    description: 'Balon udara naik turun, awan & siluet kota pastel.',
    bgClass: 'bg-gradient-to-b from-[#FFF3E6] via-[#FFFBF5] to-[#EEF8FF]',
    previewGradient: 'linear-gradient(135deg, #FED7AA 0%, #FEF3C7 55%, #BAE6FD 100%)',
    swatches: ['#FB923C', '#38BDF8', '#A855F7'],
    icon: 'flight'
  },
  {
    id: 'bawah_laut',
    label: 'Bawah Laut',
    badge: 'Tematik',
    description: 'Gelembung naik perlahan, ikan kecil & ombak.',
    bgClass: 'bg-gradient-to-b from-[#DCF7FA] via-[#EFFDFF] to-[#E0F2FE]',
    previewGradient: 'linear-gradient(135deg, #67E8F9 0%, #BAE6FD 60%, #99F6E4 100%)',
    swatches: ['#06B6D4', '#0EA5E9', '#2DD4BF'],
    icon: 'waves'
  },
  {
    id: 'islami_ramadhan',
    label: 'Nuansa Islami',
    badge: 'Ramadhan',
    description: 'Bulan sabit, bintang berkelip & lentera bergoyang.',
    bgClass: 'bg-gradient-to-b from-[#E7F8F0] via-[#F8FCF9] to-[#FEF8E7]',
    previewGradient: 'linear-gradient(135deg, #6EE7B7 0%, #D1FAE5 55%, #FDE68A 100%)',
    swatches: ['#059669', '#F59E0B', '#FDE68A'],
    icon: 'nights_stay'
  }
];

export const getVisualThemeMeta = (themeId) =>
  VISUAL_THEMES.find((t) => t.id === themeId) || VISUAL_THEMES[0];
