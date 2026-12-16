import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { curriculumService } from '../services/curriculumService';
import {
  PublicHeader,
  PublicFooter,
  EpisodeCard,
  Button,
  BackButton,
  Breadcrumb,
  SubthemeFilterTabs,
  EmptyState,
  ThemedBackground
} from '../components';
import { getVisualThemeMeta } from '../utils/visualThemes';
import { Icon, MaterialIcon } from '../utils/icons';

export const ThemeDetailPage = () => {
  const { slug } = useParams();
  const [selectedSubthemeId, setSelectedSubthemeId] = useState('ALL');

  const { data: configRes } = useQuery({
    queryKey: ['siteConfig'],
    queryFn: () => curriculumService.getSiteConfig()
  });

  const { data: themeRes, isLoading } = useQuery({
    queryKey: ['theme', slug],
    queryFn: () => curriculumService.getThemeBySlug(slug)
  });

  const siteConfig = configRes?.data || {};
  const activeVisualTheme = getVisualThemeMeta(siteConfig.visual_theme);
  const theme = themeRes?.data;
  const subGroups = (theme && theme.subthemes) || [];
  const bgHex = theme?.warna_tema || theme?.warna_hex || '#0EA5E9';

  const totalVideos = subGroups.reduce(
    (acc, g) => acc + ((g.videos && g.videos.length) || 0),
    0
  );
  const totalQuizzes = subGroups.reduce(
    (acc, g) =>
      acc +
      (g.videos || []).reduce(
        (vAcc, v) => vAcc + ((v.cue_points && v.cue_points.length) || 0),
        0
      ),
    0
  );

  const visibleGroups =
    selectedSubthemeId === 'ALL'
      ? subGroups
      : subGroups.filter((g) => g.id === selectedSubthemeId);

  return (
    <div className={`min-h-screen flex flex-col justify-between relative ${activeVisualTheme.bgClass} transition-colors duration-500`}>
      <ThemedBackground themeId={activeVisualTheme.id} />

      <div className="relative z-10">
        <PublicHeader siteConfig={siteConfig} />

        <main className="flex-1 max-w-6xl w-full mx-auto px-4 sm:px-8 py-6 sm:py-8">
          {/* Bar Navigasi Atas (Konsisten: Tombol Back Pintar + Breadcrumb) */}
          <div className="flex flex-wrap items-center justify-between gap-3 sm:gap-4 mb-6 min-w-0">
            <BackButton
              fallbackTo="/"
              fallbackLabel={siteConfig.theme_back_label || 'Kembali ke Katalog Tema'}
              className="max-w-full"
            />

            {theme && (
              <Breadcrumb
                className="min-w-0 max-w-full"
                items={[
                  { label: 'Beranda', to: '/' },
                  { label: theme.judul_tema }
                ]}
              />
            )}
          </div>

          {isLoading ? (
            <div className="space-y-4">
              <div className="duo-card h-48 animate-pulse bg-slate-100" />
              <div className="duo-card h-32 animate-pulse bg-slate-100" />
            </div>
          ) : !theme ? (
            <EmptyState
              materialIcon="error_outline"
              title="Tema Tidak Ditemukan"
              description="Tema yang Anda cari mungkin belum tersedia atau telah dipindahkan."
              action={
                <Link to="/">
                  <Button variant="primary">Kembali ke Beranda</Button>
                </Link>
              }
            />
          ) : (
            <>
              {/* Unit Header Banner Tema (Responsif Portrait & Landscape HP hingga Layar Lebar) */}
              <div
                className="duo-unit-banner mb-6 sm:mb-8 p-5 sm:p-7 md:p-8 relative overflow-hidden"
                style={{ backgroundColor: bgHex }}
              >
                <div className="relative z-10 flex flex-col sm:flex-row items-center justify-between gap-5 sm:gap-6 min-w-0">
                  <div className="w-full sm:flex-1 min-w-0 max-w-xl text-center sm:text-left">
                    <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-2xl bg-black/15 text-white text-[11px] sm:text-xs font-extrabold uppercase tracking-wider mb-3 max-w-full">
                      <span className="inline-flex items-center gap-1.5">
                        <MaterialIcon name="school" className="text-sm shrink-0" />
                        <span>Tema Pembelajaran</span>
                      </span>
                      {theme.rentang_usia && (
                        <>
                          <span className="hidden sm:inline opacity-75" aria-hidden="true">•</span>
                          <span className="px-2 py-0.5 rounded-full bg-white/15 sm:bg-transparent sm:p-0 text-[10px] sm:text-xs">
                            {theme.rentang_usia}
                          </span>
                        </>
                      )}
                    </div>
                    <h1 className="font-duo-display text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight break-words">
                      {theme.judul_tema}
                    </h1>
                    <p className="text-sm sm:text-base font-bold text-white/95 mt-2 leading-relaxed break-words">
                      {theme.deskripsi}
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2.5 gap-y-1 mt-3 text-xs font-bold text-white/90">
                      <span>{subGroups.length} Sub Tema</span>
                      <span aria-hidden="true">•</span>
                      <span>{totalVideos} Video Pembelajaran</span>
                      <span aria-hidden="true">•</span>
                      <span>{totalQuizzes} Kuis Interaktif</span>
                    </div>
                  </div>

                  {/* Ikon Tema Berkarakter dengan Kanvas Geometris Halus */}
                  <div className="relative z-10 shrink-0 self-center my-auto flex items-center justify-center pointer-events-none">
                    <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-3xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shadow-lg transition-transform duration-300">
                      <Icon name={theme.ikon_emoji || 'star'} className="w-16 h-16 sm:w-24 sm:h-24 md:w-32 md:h-32 drop-shadow-sm" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Subtema Selector Tab Bar (Komponen Ekstraksi Reusable) */}
              <SubthemeFilterTabs
                subGroups={subGroups}
                selectedSubthemeId={selectedSubthemeId}
                onSelectSubtheme={setSelectedSubthemeId}
                totalVideos={totalVideos}
              />

              {/* Daftar Subtema & Koleksi Video (Hierarki Bersih & Langsung) */}
              <div className="space-y-8">
                {visibleGroups.length === 0 ? (
                  <EmptyState
                    compact
                    materialIcon="inbox"
                    title="Belum Ada Subtema"
                    description="Belum ada subtema dan video pada tema ini."
                  />
                ) : (
                  visibleGroups.map((group, gIdx) => {
                    const videos = group.videos || [];
                    return (
                      <section key={group.id} className="space-y-4">
                        {/* Header Kelompok Subtema yang Rapi (Tanpa Nested Box Luar yang Berat) */}
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b-2 border-[#E5E5E5] min-w-0">
                          <div className="min-w-0 flex-1">
                            <span className="text-xs font-extrabold uppercase tracking-wider text-[#0EA5E9] block mb-0.5">
                              Subtema {group.urutan || gIdx + 1}
                            </span>
                            <h3 className="font-duo-display text-xl sm:text-3xl font-bold text-[#1E293B] break-words">
                              {group.judul_subtema}
                            </h3>
                            {group.deskripsi_subtema && (
                              <p className="text-xs sm:text-sm font-bold text-[#64748B] mt-1 leading-relaxed break-words">
                                {group.deskripsi_subtema}
                              </p>
                            )}
                          </div>

                          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-[#F7F7F7] border-2 border-[#E5E5E5] text-xs font-extrabold text-[#4B4B4B] self-start sm:self-center shrink-0">
                            <MaterialIcon name="smart_display" className="text-sm text-[#0EA5E9]" />
                            <span>{videos.length} Video</span>
                          </span>
                        </div>

                        {/* Daftar Video Taktil (.duo-tile) */}
                        {videos.length === 0 ? (
                          <EmptyState
                            compact
                            materialIcon="smart_display"
                            title="Belum Ada Video"
                            description="Belum ada video pada subtema ini."
                          />
                        ) : (
                          <div className="space-y-4">
                            {videos.map((vid, vIdx) => (
                              <EpisodeCard
                                key={vid.id}
                                episode={vid}
                                subthemeTitle={group.judul_subtema}
                                showSubthemeBadge={selectedSubthemeId === 'ALL' && subGroups.length > 1}
                                playLabel={siteConfig.episode_play_label || 'Putar Video'}
                                index={vIdx}
                              />
                            ))}
                          </div>
                        )}
                      </section>
                    );
                  })
                )}
              </div>
            </>
          )}
        </main>
      </div>

      <div className="relative z-10">
        <PublicFooter siteConfig={siteConfig} />
      </div>
    </div>
  );
};
