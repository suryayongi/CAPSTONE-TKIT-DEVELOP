export const VISUAL_THEMES = [
  {
    id: 'default',
    label: 'Klasik Polos',
    badge: 'Default',
    description: 'Latar krem bersih & tenang seperti tampilan awal.',
    bgClass: 'bg-[#FBF9F5]',
    headerClass: 'bg-[#FBF9F5]/95 border-[#E7E5E4]',
    headerSubtitleClass: 'text-[#78716C]',
    footerClass: 'bg-white border-[#E5E5E5]',
    previewGradient: 'linear-gradient(135deg, #FBF9F5 0%, #FFF5D6 100%)',
    swatches: ['#FBF9F5', '#FFC800', '#10B981'],
    icon: 'check_box_outline_blank'
  },
  {
    id: 'langit_ceria',
    label: 'Langit Ceria',
    badge: 'Umum',
    description: 'Pelangi, matahari tersenyum, awan jalan, burung & balon.',
    bgClass: 'bg-gradient-to-b from-[#BCE7FF] via-[#E5F6FF] to-[#FFF7D6]',
    headerClass: 'bg-[#BCE7FF]/90 border-sky-300/50',
    headerSubtitleClass: 'text-sky-900/75',
    footerClass: 'bg-[#FFFDF5]/85 backdrop-blur-sm border-amber-200/80',
    previewGradient: 'linear-gradient(135deg, #7DD3FC 0%, #BAE6FD 50%, #FDE68A 100%)',
    swatches: ['#38BDF8', '#FACC15', '#F472B6'],
    icon: 'wb_sunny'
  },
  {
    id: 'taman_hewan',
    label: 'Taman & Alam',
    badge: 'Sem. Ganjil',
    description: 'Bukit hijau, kupu-kupu mengepak, lebah, bunga & kincir.',
    bgClass: 'bg-gradient-to-b from-[#C7F9EC] via-[#E9FDEC] to-[#FEF9C3]',
    headerClass: 'bg-[#C7F9EC]/90 border-emerald-300/50',
    headerSubtitleClass: 'text-emerald-950/75',
    footerClass: 'bg-[#FEFCE8]/85 backdrop-blur-sm border-emerald-200/80',
    previewGradient: 'linear-gradient(135deg, #6EE7B7 0%, #BBF7D0 55%, #FEF08A 100%)',
    swatches: ['#10B981', '#84CC16', '#F472B6'],
    icon: 'park'
  },
  {
    id: 'kota_profesi',
    label: 'Kota & Cita-Cita',
    badge: 'Sem. Genap',
    description: 'Balon udara melayang, pesawat melintas & kota warna-warni.',
    bgClass: 'bg-gradient-to-b from-[#FED7AA] via-[#FFF6EB] to-[#DBEAFE]',
    headerClass: 'bg-[#FED7AA]/90 border-orange-300/50',
    headerSubtitleClass: 'text-orange-950/75',
    footerClass: 'bg-[#EFF6FF]/85 backdrop-blur-sm border-sky-200/80',
    previewGradient: 'linear-gradient(135deg, #FDBA74 0%, #FDE68A 50%, #93C5FD 100%)',
    swatches: ['#FB923C', '#38BDF8', '#A855F7'],
    icon: 'flight'
  },
  {
    id: 'bawah_laut',
    label: 'Bawah Laut',
    badge: 'Tematik',
    description: 'Ikan berenang, ubur-ubur, gelembung naik & rumput laut.',
    bgClass: 'bg-gradient-to-b from-[#99F0FC] via-[#CFFAFE] to-[#BAE6FD]',
    headerClass: 'bg-[#99F0FC]/90 border-cyan-300/60',
    headerSubtitleClass: 'text-cyan-950/75',
    footerClass: 'bg-[#E0F2FE]/85 backdrop-blur-sm border-cyan-200/80',
    previewGradient: 'linear-gradient(135deg, #22D3EE 0%, #7DD3FC 55%, #5EEAD4 100%)',
    swatches: ['#06B6D4', '#FB923C', '#2DD4BF'],
    icon: 'waves'
  },
  {
    id: 'islami_ramadhan',
    label: 'Nuansa Islami',
    badge: 'Ramadhan',
    description: 'Lentera berayun bercahaya, bulan sabit, bintang & kubah.',
    bgClass: 'bg-gradient-to-b from-[#A7F3D0] via-[#ECFDF5] to-[#FEF3C7]',
    headerClass: 'bg-[#A7F3D0]/90 border-emerald-300/60',
    headerSubtitleClass: 'text-emerald-950/75',
    footerClass: 'bg-[#FFFBEB]/85 backdrop-blur-sm border-emerald-200/80',
    previewGradient: 'linear-gradient(135deg, #34D399 0%, #A7F3D0 50%, #FCD34D 100%)',
    swatches: ['#059669', '#F59E0B', '#FDE68A'],
    icon: 'nights_stay'
  }
];

export const getVisualThemeMeta = (themeId) =>
  VISUAL_THEMES.find((t) => t.id === themeId) || VISUAL_THEMES[0];
