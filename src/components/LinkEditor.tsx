import React, { useState } from 'react';
import { GeoLink } from '../types';
import { Edit3, Save, RotateCcw, Lock, Unlock, Link2, CheckCircle2 } from 'lucide-react';

interface LinkEditorProps {
  links: GeoLink[];
  onSave: (updatedLinks: GeoLink[]) => void;
  onReset: () => void;
}

export default function LinkEditor({ links, onSave, onReset }: LinkEditorProps) {
  const [isLocked, setIsLocked] = useState(true);
  const [editedLinks, setEditedLinks] = useState<GeoLink[]>(links);
  const [showNotification, setShowNotification] = useState(false);

  // Sync edits if parent prop updates outside
  React.useEffect(() => {
    setEditedLinks(links);
  }, [links]);

  const handleChange = (index: number, newUrl: string) => {
    const updated = [...editedLinks];
    updated[index] = { ...updated[index], url: newUrl };
    setEditedLinks(updated);
  };

  const handleSave = () => {
    onSave(editedLinks);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 3000);
    setIsLocked(true);
  };

  const handleResetWithAlert = () => {
    if (window.confirm('Apakah Anda yakin ingin menyetel ulang semua tautan ke nilai bawaan?')) {
      onReset();
      setShowNotification(true);
      setTimeout(() => setShowNotification(false), 3000);
      setIsLocked(true);
    }
  };

  return (
    <div className="p-5 sm:p-6 rounded-3xl bg-slate-900/80 border border-indigo-950/80 shadow-2xl backdrop-blur-xl">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 pb-4 mb-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-indigo-500 animate-ping"></span>
            <h4 className="font-bold text-white text-base">Konsol Konfigurasi Tautan Navigasi</h4>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Sesuaikan tautan modul GeoConnect agar sesuai dengan portofolio lomba INOBEL Anda.
          </p>
        </div>

        {/* Lock / Unlock Toggle to prevent accidental edits */}
        <button
          onClick={() => setIsLocked(!isLocked)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
            isLocked
              ? 'bg-slate-950 text-indigo-400 border border-slate-800 hover:bg-slate-900'
              : 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
          }`}
        >
          {isLocked ? (
            <>
              <Lock className="w-3.5 h-3.5" /> Kunci Terpasang
            </>
          ) : (
            <>
              <Unlock className="w-3.5 h-3.5" /> Mode Edit Aktif
            </>
          )}
        </button>
      </div>

      {isLocked ? (
        <div className="py-4 px-5 text-center bg-slate-950/50 rounded-2xl border border-slate-800/60">
          <p className="text-xs text-slate-400 mb-2">
            Daftar tautan saat ini sedang terproteksi. Klik tombol <strong className="text-indigo-400 font-medium">Mode Edit Aktif</strong> di atas untuk menyesuaikan portofolio tautan Google Drive, Video, Aplikasi, atau Kontak Anda.
          </p>
          <div className="flex items-center justify-center gap-4 text-[10px] text-slate-500 font-mono mt-3">
            <span>✓ Pengganti Linktree Premium</span>
            <span>•</span>
            <span>✓ URL Live Interaktif</span>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {editedLinks.map((link, idx) => (
              <div key={link.id} className="p-3 bg-slate-950/60 rounded-xl border border-slate-800/80 space-y-1.5">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-slate-200">
                    {idx + 1}. {link.title}
                  </span>
                  <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-mono">
                    {link.category}
                  </span>
                </div>
                <div className="flex items-center bg-slate-900 border border-slate-800 rounded-lg overflow-hidden group focus-within:border-indigo-500 transition">
                  <div className="p-1.5 bg-slate-950 border-r border-slate-800 text-slate-500">
                    <Link2 className="w-3.5 h-3.5" />
                  </div>
                  <input
                    type="text"
                    value={link.url}
                    onChange={(e) => handleChange(idx, e.target.value)}
                    placeholder="Masukkan URL kustom (misal: https://drive.google.com/...)"
                    className="w-full bg-transparent px-3 py-1.5 text-xs text-indigo-300 font-mono focus:outline-none placeholder-slate-600"
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-800/60">
            <button
              onClick={handleResetWithAlert}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-white transition"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Kembalikan Bawaan
            </button>

            <button
              onClick={handleSave}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-lg shadow-indigo-600/10 cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-all"
            >
              <Save className="w-4 h-4" /> Simpan Perubahan Tautan
            </button>
          </div>
        </div>
      )}

      {showNotification && (
        <div className="mt-4 flex items-center gap-2 p-3 bg-emerald-900/30 border border-emerald-500/30 rounded-xl text-emerald-400 animate-fade-in">
          <CheckCircle2 className="w-4 h-4 shrink-0" />
          <span className="text-xs font-semibold">Tautan navigasi GeoConnect berhasil disimpan dan diperbarui!</span>
        </div>
      )}
    </div>
  );
}
