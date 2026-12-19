import React, { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { AdminSidebar } from './AdminSidebar';
import { AdminHeader } from './AdminHeader';
import { ThemedBackground } from './ThemedBackground';
import { curriculumService } from '../services/curriculumService';
import { getVisualThemeMeta } from '../utils/visualThemes';

export const AdminLayout = ({ children, maxWidth = 'max-w-6xl' }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(() => {
    try {
      const saved = localStorage.getItem('madani_sidebar_collapsed');
      if (saved !== null) return saved === 'true';
      // Auto-collapse awal jika layar laptop / ter-zoom >100% (< 1366px) agar studio lapang
      return typeof window !== 'undefined' && window.innerWidth < 1366;
    } catch {
      return false;
    }
  });

  const { data: configRes } = useQuery({
    queryKey: ['siteConfig'],
    queryFn: () => curriculumService.getSiteConfig()
  });
  const activeTheme = getVisualThemeMeta(configRes?.data?.visual_theme);

  useEffect(() => {
    try {
      localStorage.setItem('madani_sidebar_collapsed', String(isCollapsed));
    } catch {}
  }, [isCollapsed]);

  const toggleDesktopCollapse = () => {
    setIsCollapsed((prev) => !prev);
  };

  return (
    <div className={`min-h-screen relative ${activeTheme.bgClass} transition-colors duration-500 flex flex-col lg:flex-row`}>
      <ThemedBackground themeId={activeTheme.id} opacityClass="opacity-45" />

      {/* Taskbar Kiri (Sidebar Navigasi Admin) */}
      <AdminSidebar
        isMobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
        isCollapsed={isCollapsed}
        onToggleCollapse={toggleDesktopCollapse}
        activeTheme={activeTheme}
      />

      {/* Main Content Area */}
      <div
        className={`${
          isCollapsed ? 'lg:pl-20' : 'lg:pl-72'
        } relative flex-1 flex flex-col min-h-screen min-w-0 transition-[padding] duration-200`}
      >
        <AdminHeader
          onToggleMobileSidebar={() => setMobileOpen((prev) => !prev)}
          isSidebarCollapsed={isCollapsed}
          onToggleDesktopSidebar={toggleDesktopCollapse}
          activeTheme={activeTheme}
        />
        <main className={`flex-1 p-3 sm:p-5 lg:p-6 xl:p-8 ${maxWidth} w-full mx-auto min-w-0`}>
          {children}
        </main>
      </div>
    </div>
  );
};
