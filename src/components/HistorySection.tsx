import { ArrowUpRight, Download, History, Trash2 } from 'lucide-react';
import { ConsultationRecord, FuzzyInputs } from '../types';

interface HistorySectionProps {
  records: ConsultationRecord[];
  onLoadRecord: (inputs: FuzzyInputs) => void;
  onDeleteRecord: (id: string) => void;
  onClearAll: () => void;
  onStartConsultation: () => void;
}

export function HistorySection({
  records,
  onLoadRecord,
  onDeleteRecord,
  onClearAll,
  onStartConsultation,
}: HistorySectionProps) {
  const handleExportCsv = () => {
    const header = [
      'Tanggal',
      'Nama',
      'Bentuk Wajah',
      'Rasio Wajah',
      'Rahang',
      'Tekstur',
      'Volume',
      'Perawatan',
      'Indeks Centroid',
      'Kategori',
      'Rekomendasi Utama',
      'Skor (%)',
    ];
    const rows = records.map((r) => [
      new Date(r.createdAt).toLocaleString('id-ID'),
      `"${(r.inputs.userName || 'Pengunjung').replace(/"/g, '""')}"`,
      r.faceShapeLabel,
      r.inputs.faceRatio.toFixed(2),
      r.inputs.jawSharpness.toFixed(1),
      r.inputs.hairTexture.toFixed(1),
      r.inputs.hairVolume.toFixed(1),
      r.inputs.maintenance.toFixed(1),
      r.centroid.toFixed(2),
      `"${r.outputCategoryLabel}"`,
      `"${r.topStyleName}"`,
      r.topScore,
    ]);
    const csv = [header.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'riwayat-konsultasi-rambutpakar.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-16 animate-editorial-in">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DDD7C9] dark:border-[#2E2B26] pb-5">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 dark:text-[#F5F1E8] tracking-tight">
            Riwayat Konsultasi
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1">
            Catatan hasil analisis tersimpan secara lokal di peramban Anda dan dapat
            dibuka kembali kapan saja.
          </p>
        </div>

        {records.length > 0 && (
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-lg hover:bg-[#F0ECE2] dark:hover:bg-[#24221D] transition-colors whitespace-nowrap cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" aria-hidden="true" />
              Unduh CSV
            </button>
            <button
              type="button"
              onClick={onClearAll}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-red-700 dark:text-red-400 bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-lg hover:bg-red-500/10 dark:hover:bg-red-400/10 transition-colors whitespace-nowrap cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
              Hapus Semua
            </button>
          </div>
        )}
      </div>

      {records.length === 0 ? (
        <div className="bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-xl p-12 text-center space-y-4">
          <div className="w-11 h-11 rounded-full bg-[#ECE7DC] dark:bg-[#25231E] text-stone-500 dark:text-stone-400 flex items-center justify-center mx-auto">
            <History className="w-5 h-5" aria-hidden="true" />
          </div>
          <div className="space-y-1">
            <h2 className="text-lg font-semibold text-stone-950 dark:text-[#F5F1E8]">Belum ada riwayat tersimpan</h2>
            <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto">
              Jalankan simulasi pada menu Forward lalu tekan tombol Simpan Riwayat
              untuk menyimpan hasil perhitungan fuzzy.
            </p>
          </div>
          <button
            type="button"
            onClick={onStartConsultation}
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#FAF8F4] bg-[#1B4D3E] hover:bg-[#143B2F] dark:bg-[#3FA382] dark:hover:bg-[#52BD99] dark:text-[#0F1412] rounded-lg transition-colors cursor-pointer"
          >
            Mulai Forward Pertama
          </button>
        </div>
      ) : (
        <div className="bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F3EFE6] dark:bg-[#22201C] border-b border-[#DDD7C9] dark:border-[#2E2B26] text-stone-600 dark:text-stone-400">
              <tr>
                <th className="py-3 px-4 font-semibold">Waktu</th>
                <th className="py-3 px-4 font-semibold">Pengguna</th>
                <th className="py-3 px-4 font-semibold">Bentuk Wajah</th>
                <th className="py-3 px-4 font-semibold">Rekomendasi Utama</th>
                <th className="py-3 px-4 font-semibold text-right">Centroid z*</th>
                <th className="py-3 px-4 font-semibold text-right">Skor</th>
                <th className="py-3 px-4 font-semibold text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8E2D6] dark:divide-[#26231F]">
              {records.map((rec) => (
                <tr key={rec.id} className="hover:bg-[#F3EFE6]/70 dark:bg-[#22201C]/70">
                  <td className="py-3.5 px-4 text-stone-500 dark:text-stone-400 whitespace-nowrap tabular-nums">
                    {new Date(rec.createdAt).toLocaleString('id-ID', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </td>
                  <td className="py-3.5 px-4 font-medium text-stone-950 dark:text-[#F5F1E8] whitespace-nowrap">
                    {rec.inputs.userName || 'Pengunjung'}
                  </td>
                  <td className="py-3.5 px-4 text-stone-700 dark:text-stone-300 whitespace-nowrap">
                    {rec.faceShapeLabel}
                  </td>
                  <td className="py-3.5 px-4 text-stone-950 dark:text-[#F5F1E8]">
                    <div className="font-medium">{rec.topStyleName}</div>
                    <div className="text-[11px] text-stone-500 dark:text-stone-400">{rec.outputCategoryLabel}</div>
                  </td>
                  <td className="py-3.5 px-4 font-mono text-right tabular-nums text-[#1B4D3E] dark:text-[#52BD99] whitespace-nowrap">
                    {rec.centroid.toFixed(2)}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-right tabular-nums text-stone-950 dark:text-[#F5F1E8] whitespace-nowrap">
                    {rec.topScore}%
                  </td>
                  <td className="py-3.5 px-4 text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onLoadRecord(rec.inputs)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium text-[#1B4D3E] dark:text-[#52BD99] hover:bg-[#1B4D3E]/10 dark:hover:bg-[#3FA382]/15 rounded-md transition-colors cursor-pointer"
                        title="Buka kembali parameter ini"
                      >
                        Buka
                        <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteRecord(rec.id)}
                        className="p-1.5 text-stone-400 dark:text-stone-500 hover:text-red-700 dark:hover:text-red-400 dark:text-red-400 hover:bg-red-500/10 dark:hover:bg-red-400/10 rounded-md transition-colors cursor-pointer"
                        aria-label={`Hapus riwayat ${rec.topStyleName}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
