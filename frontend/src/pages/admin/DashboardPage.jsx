import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import {
  AdminLayout,
  Button,
  ConfirmModal,
  BackupHelpModal,
  useToast
} from '../../components';
import { VISUAL_THEMES } from '../../utils/visualThemes';
import { Icon, MaterialIcon } from '../../utils/icons';
import { curriculumService } from '../../services/curriculumService';

export const DashboardPage = () => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const fileInputRef = useRef(null);
  const [isResetConfirmOpen, setIsResetConfirmOpen] = useState(false);
  const [isBackupHelpOpen, setIsBackupHelpOpen] = useState(false);
  const [savingThemeId, setSavingThemeId] = useState(null);

  const { data: statsData } = useQuery({
    queryKey: ['adminStats'],
    queryFn: () => curriculumService.getStats()
  });

  const { data: siteConfigData } = useQuery({
    queryKey: ['siteConfig'],
    queryFn: () => curriculumService.getSiteConfig()
  });

  const activeVisualThemeId = siteConfigData?.data?.visual_theme || 'default';

  const handleSelectVisualTheme = async (theme) => {
    if (savingThemeId || theme.id === activeVisualThemeId) return;
    setSavingThemeId(theme.id);
    try {
      const res = await curriculumService.saveSiteConfig({ visual_theme: theme.id });
      if (res.success) {
        queryClient.setQueryData(['siteConfig'], (old) => ({
          ...(old || { success: true }),
          data: { ...(old?.data || {}), visual_theme: theme.id }
        }));
        queryClient.invalidateQueries({ queryKey: ['siteConfig'] });
        showToast(`Tema suasana layar anak diubah ke "${theme.label}".`, 'success');
      } else {
        showToast(res.message || 'Gagal mengubah tema tampilan.', 'error');
      }
    } finally {
      setSavingThemeId(null);
    }
  };

  const { data: themesData } = useQuery({
    queryKey: ['themes', false],
    queryFn: () => curriculumService.getThemes(false)
  });

  const stats = statsData?.data || {
    totalThemes: 0,
    totalSubthemeGroups: 0,
    totalVideos: 0,
    totalCuePoints: 0
  };

  const handleExportBackup = () => {
    curriculumService.exportCurriculumJson();
    showToast('Cadangan seluruh materi berhasil diunduh ke komputer Anda!', 'success');
  };

  const handleImportFile = (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async (evt) => {
      const res = await curriculumService.importCurriculumJson(evt.target.result);
      if (res.success) {
        showToast(res.message, 'success');
        queryClient.invalidateQueries();
      } else {
        showToast(res.message, 'error');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleConfirmReset = async () => {
    const res = await curriculumService.resetSeedData();
    if (res.success) {
      showToast('Seluruh materi dan tampilan berhasil dikembalikan ke pengaturan awal!', 'success');
      queryClient.invalidateQueries();
    } else {
      showToast(res.message, 'error');
    }
  };

  return (
    <AdminLayout>
      {/* 1. Studio Header Banner - Simetris & Adaptif di HP, Tablet, dan Laptop */}
      <div className="bg-[#214337] text-white rounded-2xl p-5 sm:p-7 mb-6 shadow-xs border border-[#18342B] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="flex items-center gap-4 min-w-0">
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-white/10 border border-white/20 text-white flex items-center justify-center shrink-0 shadow-xs">
            <Icon name="teacher" className="w-9 h-9 sm:w-10 sm:h-10" animated={false} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="text-xs font-semibold text-emerald-100/80">
                Ruang Kerja Guru • TKIT Al Madani
              </span>
            </div>
            <h1 className="font-duo-display text-xl sm:text-2xl lg:text-3xl font-bold text-white tracking-tight leading-snug">
              Studio Kurikulum & Bank Materi Bersama
            </h1>
            <p className="text-xs sm:text-sm font-medium text-emerald-100/85 mt-1.5 max-w-xl leading-relaxed">
              Seluruh tema, subtema, video, dan kuis tersimpan terpusat agar dapat dipakai ulang bersama oleh semua guru.
            </p>
          </div>
        </div>

        {/* Tombol Aksi Cepat Header */}
        <div className="grid grid-cols-1 sm:flex sm:flex-wrap items-center gap-2.5 shrink-0 w-full lg:w-auto">
          <Link to="/admin/tema" className="w-full sm:w-auto">
            <Button
              size="md"
              variant="yellow"
              fullWidth
              icon={<MaterialIcon name="folder_special" className="text-lg shrink-0" />}
              className="sm:w-auto"
            >
              Kelola Tema & Video
            </Button>
          </Link>
          <Link to="/" target="_blank" className="w-full sm:w-auto">
            <Button
              size="md"
              variant="white"
              fullWidth
              icon={<MaterialIcon name="visibility" className="text-base text-stone-700 shrink-0" />}
              className="sm:w-auto"
            >
              Lihat Tampilan Siswa
            </Button>
          </Link>
        </div>
      </div>

      {/* 2. Empat Kartu Metrik Utama yang Ditegaskan (High-Craft Highlighted Information Cards) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* Metrik 1: Tema Pembelajaran */}
        <div className="bg-sky-50/70 border border-sky-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-bold text-sky-800 uppercase tracking-wider">
              Tema Pembelajaran
            </span>
            <div className="w-9 h-9 rounded-xl bg-white text-sky-600 border border-sky-100 shadow-xs flex items-center justify-center shrink-0">
              <MaterialIcon name="folder_special" className="text-lg" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-sky-950 font-mono tabular-nums tracking-tight">
                {stats.totalThemes}
              </span>
              <span className="text-xs font-bold text-sky-800">Tema Aktif</span>
            </div>
            <p className="text-xs font-medium text-sky-700/80 mt-1">
              Sentra & materi siap tayang
            </p>
          </div>
        </div>

        {/* Metrik 2: Subtema */}
        <div className="bg-purple-50/70 border border-purple-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-bold text-purple-800 uppercase tracking-wider">
              Subtema Pembelajaran
            </span>
            <div className="w-9 h-9 rounded-xl bg-white text-purple-600 border border-purple-100 shadow-xs flex items-center justify-center shrink-0">
              <MaterialIcon name="category" className="text-lg" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-purple-950 font-mono tabular-nums tracking-tight">
                {stats.totalSubthemeGroups || 0}
              </span>
              <span className="text-xs font-bold text-purple-800">Subtema</span>
            </div>
            <p className="text-xs font-medium text-purple-700/80 mt-1">
              Topik & bahasan per pekan
            </p>
          </div>
        </div>

        {/* Metrik 3: Koleksi Video */}
        <div className="bg-emerald-50/70 border border-emerald-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-bold text-emerald-800 uppercase tracking-wider">
              Koleksi Video
            </span>
            <div className="w-9 h-9 rounded-xl bg-white text-emerald-600 border border-emerald-100 shadow-xs flex items-center justify-center shrink-0">
              <MaterialIcon name="smart_display" className="text-lg" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-emerald-950 font-mono tabular-nums tracking-tight">
                {stats.totalVideos || stats.totalSubthemes || 0}
              </span>
              <span className="text-xs font-bold text-emerald-800">Video</span>
            </div>
            <p className="text-xs font-medium text-emerald-700/80 mt-1">
              Tayangan edukasi resmi YouTube
            </p>
          </div>
        </div>

        {/* Metrik 4: Pertanyaan Kuis */}
        <div className="bg-amber-50/70 border border-amber-200/90 rounded-2xl p-5 shadow-xs flex flex-col justify-between">
          <div className="flex items-center justify-between gap-2 mb-3">
            <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider">
              Pertanyaan Kuis
            </span>
            <div className="w-9 h-9 rounded-xl bg-white text-amber-600 border border-amber-100 shadow-xs flex items-center justify-center shrink-0">
              <MaterialIcon name="quiz" className="text-lg" />
            </div>
          </div>
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-3xl sm:text-4xl font-black text-amber-950 font-mono tabular-nums tracking-tight">
                {stats.totalCuePoints}
              </span>
              <span className="text-xs font-bold text-amber-800">Titik Kuis</span>
            </div>
            <p className="text-xs font-medium text-amber-700/80 mt-1">
              Kuis interaktif di dalam video
            </p>
          </div>
        </div>
      </div>

      {/* 3. Pemilih Tema Suasana Layar Anak (Sesuai Semester) */}
      <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 mb-6 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div className="flex items-start gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 border border-indigo-200/70">
              <MaterialIcon name="palette" className="text-xl" />
            </div>
            <div className="min-w-0">
              <h3 className="font-duo-display text-base font-bold text-[#1C1917]">
                Tema Suasana Dunia Madani
              </h3>
              <p className="text-xs text-[#78716C] mt-0.5 leading-relaxed">
                Ganti suasana & hiasan latar belakang bergerak lembut secara selaras di halaman anak, ruang tonton video, login, hingga Ruang Studio Guru.
              </p>
            </div>
          </div>
          <Link to="/" target="_blank" className="shrink-0">
            <Button size="sm" variant="outline" icon={<MaterialIcon name="open_in_new" className="text-sm text-stone-600" />}>
              Pratinjau Layar Anak
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {VISUAL_THEMES.map((theme) => {
            const isActive = activeVisualThemeId === theme.id;
            const isBusy = savingThemeId === theme.id;
            return (
              <button
                key={theme.id}
                type="button"
                disabled={Boolean(savingThemeId)}
                onClick={() => handleSelectVisualTheme(theme)}
                className={`text-left rounded-xl border p-3.5 transition-colors cursor-pointer flex flex-col justify-between gap-2.5 ${
                  isActive
                    ? 'border-emerald-500 bg-emerald-50/50 ring-2 ring-emerald-500/20'
                    : 'border-stone-200 bg-white hover:border-stone-300 hover:bg-stone-50/60'
                } ${savingThemeId && !isBusy ? 'opacity-65' : ''}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-9 h-9 rounded-lg border border-black/10 flex items-center justify-center shrink-0"
                      style={{ background: theme.previewGradient }}
                    >
                      <MaterialIcon name={theme.icon} className="text-lg text-slate-700" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="font-duo-display text-sm font-bold text-stone-900 truncate">
                          {theme.label}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200/80">
                          {theme.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                  {isActive && (
                    <span className="inline-flex items-center gap-0.5 text-[10px] font-extrabold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full shrink-0">
                      <MaterialIcon name="check_circle" className="text-xs" />
                      Aktif
                    </span>
                  )}
                  {isBusy && !isActive && (
                    <span className="text-[10px] font-bold text-amber-700 shrink-0">
                      Menyimpan...
                    </span>
                  )}
                </div>

                <p className="text-[11px] text-stone-600 leading-snug">
                  {theme.description}
                </p>

                <div className="flex items-center gap-1.5 pt-1">
                  {theme.swatches.map((hex, i) => (
                    <span
                      key={i}
                      className="w-4 h-4 rounded-full border border-black/10"
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. Baris Pintasan Utilitas Ramping (Tampilan & Cadangan Materi) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Utilitas 1: Pengaturan Tampilan & Sambutan */}
        <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 border border-amber-200/60">
              <MaterialIcon name="edit_note" className="text-2xl" />
            </div>
            <div className="min-w-0">
              <h3 className="font-duo-display text-base font-bold text-[#1C1917]">
                Tampilan, Sambutan & Kelas PJJ
              </h3>
              <p className="text-xs text-[#78716C] mt-1 leading-relaxed">
                Atur kalimat sapaan, pesan maskot Madani, ucapan pujian, serta daftar pilihan kelas PJJ.
              </p>
            </div>
          </div>
          <div className="flex items-center justify-end pt-2 border-t border-stone-100">
            <Link to="/admin/pengaturan" className="shrink-0">
              <Button size="sm" variant="outline" icon={<MaterialIcon name="tune" className="text-base text-[#78716C]" />}>
                Atur Tampilan & PJJ
              </Button>
            </Link>
          </div>
        </div>

        {/* Utilitas 2: Cadangan & Sinkronisasi Materi */}
        <div className="bg-white rounded-2xl border border-[#E7E5E4] p-5 flex flex-col justify-between gap-4 shadow-xs">
          <div className="flex items-start gap-3.5 min-w-0">
            <div className="w-11 h-11 rounded-xl bg-stone-100 text-stone-700 flex items-center justify-center shrink-0 border border-stone-200">
              <MaterialIcon name="sync_alt" className="text-2xl" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-1.5">
                <h3 className="font-duo-display text-base font-bold text-[#1C1917]">
                  Cadangan Materi Belajar
                </h3>
                <button
                  type="button"
                  onClick={() => setIsBackupHelpOpen(true)}
                  className="text-stone-400 hover:text-stone-700 transition cursor-pointer shrink-0"
                  title="Pelajari fungsi dan cara pakai cadangan materi"
                >
                  <MaterialIcon name="help_outline" className="text-base" />
                </button>
              </div>
              <p className="text-xs text-[#78716C] mt-1 leading-relaxed">
                Unduh berkas JSON atau unggah materi ke laptop kelas lain.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-end gap-2 pt-2 border-t border-stone-100 shrink-0">
            <Button
              size="sm"
              variant="outline"
              onClick={handleExportBackup}
              title="Unduh cadangan materi JSON"
              icon={<MaterialIcon name="download" className="text-base" />}
            >
              Unduh
            </Button>

            <label className="cursor-pointer">
              <input
                ref={fileInputRef}
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
              <span
                className="duo-btn duo-btn-outline duo-btn-sm !px-3 inline-flex items-center gap-1.5 cursor-pointer"
                title="Unggah berkas cadangan JSON dari komputer"
              >
                <MaterialIcon name="upload_file" className="text-base text-emerald-600" />
                <span>Unggah</span>
              </span>
            </label>

            <Button
              size="sm"
              variant="outline"
              onClick={() => setIsResetConfirmOpen(true)}
              title="Kosongkan seluruh materi & kembalikan pengaturan tampilan ke awal"
              icon={<MaterialIcon name="restart_alt" className="text-base text-amber-600" />}
            />
          </div>
        </div>
      </div>

      {/* 4. Panel Pusat Akses Kelola Materi & Rekap Belajar PJJ */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-2xl border border-[#E7E5E4] p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200/80 flex items-center justify-center shrink-0">
              <MaterialIcon name="auto_stories" className="text-2xl" />
            </div>
            <div>
              <h2 className="font-duo-display text-lg font-bold text-stone-900 tracking-tight">
                Pusat Manajemen Tema & Video
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                Tambah tema, subtema mingguan, video YouTube, kuis timeline, hingga permainan penutup dan saklar Mode PJJ.
              </p>
            </div>
          </div>

          <div>
            <Link to="/admin/tema">
              <Button
                size="md"
                variant="primary"
                icon={<MaterialIcon name="arrow_forward" className="text-lg" />}
              >
                Buka Kelola Materi
              </Button>
            </Link>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-[#E7E5E4] p-6 shadow-xs flex flex-col justify-between gap-4">
          <div className="flex items-start gap-4 min-w-0">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 border border-sky-200/80 flex items-center justify-center shrink-0">
              <MaterialIcon name="assignment_ind" className="text-2xl" />
            </div>
            <div>
              <h2 className="font-duo-display text-lg font-bold text-stone-900 tracking-tight">
                Rekap Aktivitas Belajar PJJ ({stats.totalPjjVideos || 0} Materi Aktif)
              </h2>
              <p className="text-xs sm:text-sm text-stone-600 mt-1 leading-relaxed">
                Lihat catatan nama, kelas, serta apresiasi simbol <strong>Bintang Emas (Excellent)</strong> dan <strong>Jempol Ceria (Good)</strong> khusus guru.
              </p>
            </div>
          </div>

          <div>
            <Link to="/admin/rekap-pjj">
              <Button
                size="md"
                variant="outline"
                icon={<MaterialIcon name="lock" className="text-base text-sky-700" />}
              >
                Buka Rekap Belajar PJJ
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Modal Panduan & Tutorial Cadangan Materi Belajar */}
      <BackupHelpModal
        isOpen={isBackupHelpOpen}
        onClose={() => setIsBackupHelpOpen(false)}
      />

      {/* Modal Konfirmasi Reset Data */}
      <ConfirmModal
        isOpen={isResetConfirmOpen}
        onClose={() => setIsResetConfirmOpen(false)}
        onConfirm={handleConfirmReset}
        title="Kosongkan Materi & Reset Tampilan?"
        message="Seluruh tema, subtema, video, dan kuis saat ini akan dikosongkan dan teks sambutan dikembalikan ke pengaturan awal. Lanjutkan?"
        confirmText="Ya, Kosongkan & Reset"
        cancelText="Batal"
        variant="danger"
        icon="restart_alt"
      />
    </AdminLayout>
  );
};
