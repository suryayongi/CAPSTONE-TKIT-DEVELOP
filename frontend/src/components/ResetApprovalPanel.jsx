import React, { useState } from 'react';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Modal } from './Modal';
import { Button } from './Button';
import { Textarea } from './Textarea';
import { ConfirmModal } from './ConfirmModal';
import { useToast } from './Toast';
import { MaterialIcon } from '../utils/icons';
import { curriculumService } from '../services/curriculumService';
import { authService } from '../services/authService';

const ACTION_LABEL = {
  CLEAR_ALL: 'Kosongkan Semua Materi',
  RESET_SEED: 'Kosongkan & Reset Materi + Tampilan'
};

const formatDateTime = (iso) => {
  if (!iso) return '-';
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(new Date(iso));
  } catch {
    return iso;
  }
};

/**
 * Modal 2-tahap untuk Guru (kirim permintaan persetujuan Super Admin)
 * atau konfirmasi langsung untuk Super Admin.
 */
export const ResetRequestModal = ({
  isOpen,
  onClose,
  actionType = 'CLEAR_ALL', // 'CLEAR_ALL' | 'RESET_SEED'
  title,
  message,
  confirmText,
  icon = 'delete_sweep',
  onExecuted
}) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const user = authService.getCurrentUser();
  const isSuperAdmin = user?.role === 'SUPER_ADMIN';

  const [reason, setReason] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleClose = () => {
    setReason('');
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      if (isSuperAdmin) {
        const res =
          actionType === 'RESET_SEED'
            ? await curriculumService.resetSeedData()
            : await curriculumService.clearAllThemes();
        if (res.success) {
          queryClient.invalidateQueries();
          showToast(res.message || 'Tindakan berhasil dijalankan.', 'success');
          if (onExecuted) onExecuted(res);
          handleClose();
        } else {
          showToast(res.message || 'Gagal menjalankan tindakan.', 'error');
        }
      } else {
        const res = await curriculumService.requestReset(actionType, reason);
        if (res.success) {
          await queryClient.invalidateQueries({ queryKey: ['resetRequests'] });
          showToast(
            res.message || 'Permintaan telah dikirim untuk disetujui Super Admin.',
            'success'
          );
          handleClose();
          if (typeof window !== 'undefined') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }
        } else {
          showToast(res.message || 'Gagal mengajukan permintaan.', 'warning');
        }
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title={title} maxWidth="max-w-md">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div
          className={`flex items-start gap-3.5 p-3.5 rounded-xl border ${
            isSuperAdmin
              ? 'bg-amber-50/80 border-amber-200/80'
              : 'bg-sky-50/80 border-sky-200/80'
          }`}
        >
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
              isSuperAdmin
                ? 'bg-amber-100 text-amber-700'
                : 'bg-sky-100 text-sky-700'
            }`}
          >
            <MaterialIcon
              name={isSuperAdmin ? icon : 'admin_panel_settings'}
              className="text-2xl"
            />
          </div>
          <div className="space-y-1 min-w-0">
            <p className="text-sm font-bold text-[#4B4B4B] leading-relaxed">
              {message}
            </p>
            {!isSuperAdmin && (
              <p className="text-xs font-semibold text-sky-800 leading-relaxed">
                Demi keamanan Bank Materi Bersama, penghapusan seluruh materi memerlukan{' '}
                <b>persetujuan Super Admin</b> sebelum dijalankan.
              </p>
            )}
          </div>
        </div>

        {!isSuperAdmin && (
          <Textarea
            label="Alasan Permintaan (Opsional)"
            rows={2}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="Contoh: Memasuki tahun ajaran baru, seluruh tema semester lalu akan diganti."
          />
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
          <Button type="button" size="md" variant="outline" onClick={handleClose}>
            Batal
          </Button>
          <Button
            type="submit"
            size="md"
            variant={isSuperAdmin ? 'danger' : 'blue'}
            loading={isSubmitting}
            icon={
              <MaterialIcon
                name={isSuperAdmin ? icon : 'send'}
                className="text-lg shrink-0"
              />
            }
          >
            {isSuperAdmin ? confirmText : 'Ajukan ke Super Admin'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

/**
 * Panel status permintaan reset / hapus seluruh materi.
 * - Super Admin: dapat Menyetujui & Mengeksekusi atau Menolak permintaan guru.
 * - Guru: melihat status permintaan miliknya & dapat membatalkan jika masih PENDING.
 */
export const ResetApprovalPanel = ({ className = 'mb-6' }) => {
  const queryClient = useQueryClient();
  const { showToast } = useToast();
  const user = authService.getCurrentUser();
  const isSuperAdmin = user?.role === 'SUPER_ADMIN';

  const [approveTarget, setApproveTarget] = useState(null);
  const [rejectTarget, setRejectTarget] = useState(null);
  const [rejectNote, setRejectNote] = useState('');
  const [busyId, setBusyId] = useState(null);

  const dismissStorageKey = `madani_dismissed_reset_notices_${user?.id || user?.username || 'anon'}`;
  const [dismissedIds, setDismissedIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(dismissStorageKey) || '[]');
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const handleDismissNotice = (requestId) => {
    setDismissedIds((prev) => {
      if (prev.includes(requestId)) return prev;
      const next = [...prev, requestId].slice(-20);
      try {
        localStorage.setItem(dismissStorageKey, JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const { data: reqRes } = useQuery({
    queryKey: ['resetRequests', user?.id || user?.username || 'anon', user?.role || 'GURU'],
    queryFn: () => curriculumService.listResetRequests(),
    enabled: Boolean(user),
    staleTime: 0,
    refetchInterval: 15000
  });

  const requests = Array.isArray(reqRes?.data) ? reqRes.data : [];
  const pendingRequests = requests.filter((r) => r.status === 'PENDING');
  // Guru tetap lihat keputusan terbaru bila belum ditutup (dismiss)
  const visibleRequests = isSuperAdmin
    ? pendingRequests
    : pendingRequests.length > 0
    ? pendingRequests
    : requests
        .filter(
          (r) =>
            (r.status === 'REJECTED' || r.status === 'APPROVED') &&
            !dismissedIds.includes(r.id)
        )
        .slice(0, 1);

  if (visibleRequests.length === 0) return null;

  const handleCancel = async (requestId) => {
    setBusyId(requestId);
    const res = await curriculumService.cancelResetRequest(requestId);
    setBusyId(null);
    if (res.success) {
      queryClient.invalidateQueries({ queryKey: ['resetRequests'] });
      showToast(res.message, 'info');
    } else {
      showToast(res.message || 'Gagal membatalkan permintaan.', 'error');
    }
  };

  const handleApproveConfirm = async () => {
    if (!approveTarget) return;
    setBusyId(approveTarget.id);
    const res = await curriculumService.decideResetRequest(approveTarget.id, 'APPROVE', '');
    setBusyId(null);
    setApproveTarget(null);
    if (res.success) {
      queryClient.invalidateQueries();
      showToast(res.message, 'success');
    } else {
      showToast(res.message || 'Gagal menyetujui permintaan.', 'error');
    }
  };

  const handleRejectSubmit = async (e) => {
    e.preventDefault();
    if (!rejectTarget) return;
    setBusyId(rejectTarget.id);
    const res = await curriculumService.decideResetRequest(
      rejectTarget.id,
      'REJECT',
      rejectNote
    );
    setBusyId(null);
    setRejectTarget(null);
    setRejectNote('');
    if (res.success) {
      queryClient.invalidateQueries({ queryKey: ['resetRequests'] });
      showToast(res.message, 'info');
    } else {
      showToast(res.message || 'Gagal menolak permintaan.', 'error');
    }
  };

  return (
    <section className={className}>
      <div
        className={`rounded-2xl border p-4 sm:p-5 shadow-xs space-y-3 ${
          pendingRequests.length > 0
            ? 'bg-amber-50/90 backdrop-blur-xs border-amber-300'
            : 'bg-white/95 border-slate-200'
        }`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                pendingRequests.length > 0
                  ? 'bg-amber-100 text-amber-800 border border-amber-300'
                  : 'bg-slate-100 text-slate-600'
              }`}
            >
              <MaterialIcon
                name={isSuperAdmin ? 'verified_user' : 'hourglass_top'}
                className="text-xl"
              />
            </div>
            <div className="min-w-0">
              <h3 className="font-duo-display text-sm sm:text-base font-bold text-slate-900">
                {isSuperAdmin
                  ? `Permintaan Persetujuan Hapus/Reset Materi (${pendingRequests.length})`
                  : pendingRequests.length > 0
                  ? 'Permintaan Reset Materi Menunggu Persetujuan'
                  : 'Status Terakhir Permintaan Reset Materi'}
              </h3>
              <p className="text-xs text-slate-600">
                {isSuperAdmin
                  ? 'Tinjau permintaan guru sebelum seluruh tema, subtema, video, dan kuis dihapus.'
                  : pendingRequests.length > 0
                  ? 'Materi tidak akan terhapus sebelum Super Admin menyetujui permintaan Anda.'
                  : 'Riwayat keputusan terbaru dari Super Admin.'}
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          {visibleRequests.map((req) => {
            const isPending = req.status === 'PENDING';
            const isApproved = req.status === 'APPROVED';
            return (
              <div
                key={req.id}
                className="bg-white rounded-xl border border-amber-200/80 p-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3"
              >
                <div className="space-y-1 min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-50 text-rose-700 border border-rose-200">
                      {ACTION_LABEL[req.action_type] || req.action_type}
                    </span>
                    <span
                      className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${
                        isPending
                          ? 'bg-amber-100 text-amber-800 border-amber-300'
                          : isApproved
                          ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          : 'bg-slate-100 text-slate-700 border-slate-300'
                      }`}
                    >
                      {isPending ? 'Menunggu' : isApproved ? 'Disetujui' : 'Ditolak'}
                    </span>
                    <span className="text-xs font-semibold text-slate-500">
                      {formatDateTime(req.created_at)}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm font-bold text-slate-800">
                    Pemohon: {req.requested_by_name}
                    {req.requested_by_class ? ` (${req.requested_by_class})` : ''}
                  </p>

                  {req.reason && (
                    <p className="text-xs text-slate-600 leading-relaxed">
                      Alasan: “{req.reason}”
                    </p>
                  )}

                  {!isPending && req.decision_note && (
                    <p className="text-xs font-semibold text-slate-700">
                      Catatan Super Admin: {req.decision_note}
                    </p>
                  )}
                </div>

                {isPending ? (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {isSuperAdmin ? (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          disabled={busyId === req.id}
                          onClick={() => {
                            setRejectTarget(req);
                            setRejectNote('');
                          }}
                          icon={<MaterialIcon name="close" className="text-base text-slate-600" />}
                        >
                          Tolak
                        </Button>
                        <Button
                          size="sm"
                          variant="danger"
                          loading={busyId === req.id}
                          onClick={() => setApproveTarget(req)}
                          icon={<MaterialIcon name="check_circle" className="text-base" />}
                        >
                          Setujui & Eksekusi
                        </Button>
                      </>
                    ) : (
                      <Button
                        size="sm"
                        variant="outline"
                        loading={busyId === req.id}
                        onClick={() => handleCancel(req.id)}
                        icon={<MaterialIcon name="cancel" className="text-base text-rose-600" />}
                      >
                        Batalkan Permintaan
                      </Button>
                    )}
                  </div>
                ) : (
                  <div className="flex items-center shrink-0">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDismissNotice(req.id)}
                      icon={<MaterialIcon name="close" className="text-base text-slate-600" />}
                    >
                      Tutup
                    </Button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Confirm Approve (Double Guard untuk Super Admin) */}
      <ConfirmModal
        isOpen={Boolean(approveTarget)}
        onClose={() => setApproveTarget(null)}
        onConfirm={handleApproveConfirm}
        title="Setujui & Eksekusi Reset Materi?"
        message={
          approveTarget
            ? `Menyetujui permintaan ${approveTarget.requested_by_name} untuk "${ACTION_LABEL[approveTarget.action_type] || approveTarget.action_type}". Seluruh tema, subtema, video, dan kuis saat ini akan langsung dihapus/direset. Lanjutkan?`
            : ''
        }
        confirmText="Ya, Setujui & Jalankan"
        cancelText="Batal"
        variant="danger"
        icon="delete_forever"
      />

      {/* Reject Modal with Optional Reason */}
      <Modal
        isOpen={Boolean(rejectTarget)}
        onClose={() => {
          setRejectTarget(null);
          setRejectNote('');
        }}
        title="Tolak Permintaan Reset?"
        maxWidth="max-w-md"
      >
        <form onSubmit={handleRejectSubmit} className="space-y-4">
          <p className="text-sm font-semibold text-slate-700 leading-relaxed">
            Permintaan dari <b>{rejectTarget?.requested_by_name}</b> akan ditolak dan tidak ada materi yang dihapus.
          </p>
          <Textarea
            label="Catatan untuk Guru (Opsional)"
            rows={2}
            value={rejectNote}
            onChange={(e) => setRejectNote(e.target.value)}
            placeholder="Contoh: Materi semester berjalan masih dipakai kelas B2."
          />
          <div className="flex items-center justify-end gap-2.5 pt-3 border-t border-slate-100">
            <Button
              type="button"
              size="md"
              variant="outline"
              onClick={() => {
                setRejectTarget(null);
                setRejectNote('');
              }}
            >
              Batal
            </Button>
            <Button
              type="submit"
              size="md"
              variant="danger"
              loading={Boolean(rejectTarget && busyId === rejectTarget.id)}
            >
              Tolak Permintaan
            </Button>
          </div>
        </form>
      </Modal>
    </section>
  );
};
