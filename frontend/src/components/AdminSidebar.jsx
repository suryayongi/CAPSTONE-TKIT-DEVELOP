import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { Icon, MaterialIcon } from '../utils/icons';
import { authService } from '../services/authService';
import { curriculumService } from '../services/curriculumService';
import { getVisualThemeMeta } from '../utils/visualThemes';

export const AdminSidebar = ({
  isMobileOpen,
  onCloseMobile,
  isCollapsed = false,
  onToggleCollapse,
  activeTheme
}) => {
  const theme = activeTheme || getVisualThemeMeta('default');
  const currentUser = authService.getCurrentUser();
  const isSuperAdmin = currentUser?.role === 'SUPER_ADMIN';

  const { data: resetReqRes } = useQuery({
    queryKey: ['resetRequests', currentUser?.id || currentUser?.username || 'anon', currentUser?.role || 'GURU'],
    queryFn: () => curriculumService.listResetRequests(),
    enabled: Boolean(isSuperAdmin),
    staleTime: 0,
    refetchInterval: 15000
  });
  const pendingResetCount = isSuperAdmin ? Number(resetReqRes?.pendingCount || 0) : 0;

  const navItems = [
    ...(isSuperAdmin
      ? [{ to: '/admin/akun-guru', label: 'Kelola Akun Guru', icon: 'manage_accounts' }]
      : []),
    { to: '/admin/dashboard', label: 'Beranda Studio', icon: 'space_dashboard' },
    { to: '/admin/tema', label: 'Bank Materi Bersama', icon: 'folder_special' },
    { to: '/admin/rekap-pjj', label: 'Rekap Belajar PJJ', icon: 'assignment_ind' },
    { to: '/admin/pengaturan', label: 'Pengaturan Tampilan', icon: 'tune' }
  ];

  const renderSidebarBody = (collapsedMode = false) => (
    <div
      className={`h-full flex flex-col justify-between ${
        collapsedMode ? 'p-3 items-center' : 'p-3.5 sm:p-4'
      }`}
    >
      <div className="w-full min-w-0">
        {/* Brand Header Kuning Al Madani + Emerald (1 Baris Penuh) */}
        <div
          className={`flex items-center ${
            collapsedMode ? 'justify-center mb-6' : 'justify-between gap-2 px-1 mb-6'
          }`}
        >
          <Link
            to="/"
            className="flex items-center gap-2.5 group min-w-0"
            title="Dunia Madani — Ruang Studio Guru"
          >
            <div className="shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3">
              <Icon name="mascot" className="w-10 h-10" />
            </div>
            {!collapsedMode && (
              <div className="min-w-0">
                <span className="font-duo-display text-xl xl:text-2xl font-bold block leading-tight truncate">
                  <span className="text-[#B45309]">Dunia</span>{' '}
                  <span className="text-[#2D6A4F]">Madani</span>
                </span>
                <span className="text-[11px] font-bold text-slate-500 block mt-0.5 truncate">
                  {isSuperAdmin ? 'Portal Super Admin' : 'Ruang Studio Guru'}
                </span>
              </div>
            )}
          </Link>
        </div>

        {/* Navigation Pills */}
        <nav className="flex flex-col gap-1.5">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={onCloseMobile}
              title={item.label}
              className={({ isActive }) =>
                `duo-nav-pill ${
                  collapsedMode ? '!px-0 !py-3 w-12 h-12 justify-center mx-auto' : 'w-full'
                } ${isActive ? 'active' : ''}`
              }
            >
              <MaterialIcon name={item.icon} className="text-xl shrink-0" />
              {!collapsedMode && (
                <span className="min-w-0 flex-1 text-left leading-snug">{item.label}</span>
              )}
              {!collapsedMode && (item.to === '/admin/tema' || item.to === '/admin/akun-guru') && pendingResetCount > 0 && (
                <span
                  className="ml-auto px-1.5 py-0.5 min-w-[20px] text-center rounded-full bg-amber-400 text-amber-950 text-[10px] font-black leading-none"
                  title={`${pendingResetCount} permintaan reset materi menunggu persetujuan`}
                >
                  {pendingResetCount}
                </span>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Tombol Minimalkan / Munculkan Taskbar Kiri (Khusus Desktop) */}
      {onToggleCollapse && (
        <div className={`hidden lg:block w-full pt-4 border-t-2 ${theme.id === 'default' ? 'border-[#E5E5E5]' : 'border-black/10'}`}>
          <button
            type="button"
            onClick={onToggleCollapse}
            title={collapsedMode ? 'Munculkan Taskbar Menu' : 'Minimalkan Taskbar Menu'}
            className={`duo-nav-pill w-full text-[#777777] hover:text-[#4B4B4B] ${
              collapsedMode ? '!px-0 justify-center' : 'justify-between'
            }`}
          >
            {!collapsedMode && (
              <span className="min-w-0 text-left text-xs font-extrabold uppercase tracking-wide">
                Minimalkan Menu
              </span>
            )}
            <MaterialIcon
              name={collapsedMode ? 'keyboard_double_arrow_right' : 'keyboard_double_arrow_left'}
              className="text-xl shrink-0"
            />
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Sidebar Desktop (Lebar w-72 agar muat lega, atau w-20 saat diminimalkan) */}
      <aside
        className={`hidden lg:block ${
          isCollapsed ? 'w-20' : 'w-72'
        } ${theme.sidebarClass} border-r fixed inset-y-0 left-0 z-30 overflow-y-auto overflow-x-hidden transition-[width,background-color,border-color] duration-300`}
      >
        {renderSidebarBody(isCollapsed)}
      </aside>

      {/* Sidebar Mobile Overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            onClick={onCloseMobile}
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
          />
          <aside className={`relative w-72 max-w-[85vw] ${theme.mobileSidebarClass} h-full shadow-2xl z-10 overflow-y-auto overflow-x-hidden transition-colors duration-300`}>
            {renderSidebarBody(false)}
          </aside>
        </div>
      )}
    </>
  );
};
