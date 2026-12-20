import { useState } from 'react';
import { Check, Copy, Download, Terminal } from 'lucide-react';
import { STREAMLIT_FILES } from '../data/streamlitCode';

export function StreamlitCodeSection() {
  const [selectedId, setSelectedId] = useState<string>(STREAMLIT_FILES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile =
    STREAMLIT_FILES.find((file) => file.id === selectedId) ?? STREAMLIT_FILES[0];

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
  };

  const handleDownload = (filename: string, content: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8 pb-16 animate-editorial-in">
      {/* Page Heading */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DDD7C9] dark:border-[#2E2B26] pb-5">
        <div>
          <p className="text-xs font-medium text-[#1B4D3E] dark:text-[#52BD99] mb-1">
            Versi Python · Siap Tempel ke Streamlit Cloud
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-950 dark:text-[#F5F1E8] tracking-tight">
            Kode Streamlit
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 mt-1 max-w-[66ch]">
            Salin atau unduh satu file <span className="font-mono text-stone-900 dark:text-[#F3EFE6]">streamlit_app.py</span>{' '}
            mandiri untuk langsung dijalankan lokal maupun di Streamlit Community Cloud. Sudah
            mencakup Fuzzy Mamdani, Forward, Backward, 4 bentuk wajah, dan 12 model pria.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => handleDownload(activeFile.filename, activeFile.content)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium text-stone-700 dark:text-stone-300 bg-[#FAF8F4] dark:bg-[#1A1916] border border-[#DDD7C9] dark:border-[#2E2B26] rounded-lg hover:bg-[#F0ECE2] dark:hover:bg-[#24221D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            Unduh {activeFile.filename}
          </button>
          <button
            type="button"
            onClick={() => handleCopy(activeFile.id, activeFile.content)}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-[#FAF8F4] bg-[#1B4D3E] dark:bg-[#3FA382] dark:text-[#0F1412] rounded-lg hover:bg-[#143B2F] dark:hover:bg-[#52BD99] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copiedId === activeFile.id ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                Tersalin
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                Salin Kode
              </>
            )}
          </button>
        </div>
      </div>

      {/* Quick Deployment Steps */}
      <section
        aria-label="Langkah deploy ke Streamlit Cloud"
        className="grid grid-cols-1 md:grid-cols-3 gap-6 border-b border-[#DDD7C9] dark:border-[#2E2B26] pb-8"
      >
        <div className="space-y-1.5">
          <div className="font-mono text-xs text-[#9A6B2F] dark:text-[#D4A359]">01</div>
          <h2 className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
            Buat file di GitHub
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Buat repositori publik baru di GitHub, lalu tambahkan file{' '}
            <span className="font-mono text-stone-800 dark:text-stone-200">streamlit_app.py</span>{' '}
            dan <span className="font-mono text-stone-800 dark:text-stone-200">requirements.txt</span>{' '}
            menggunakan tombol Salin atau Unduh di bawah.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="font-mono text-xs text-[#9A6B2F] dark:text-[#D4A359]">02</div>
          <h2 className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
            Deploy di share.streamlit.io
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Pilih <span className="font-medium text-stone-800 dark:text-stone-200">Deploy a public app from GitHub</span>,
            arahkan ke repositori tersebut, isi main file path{' '}
            <span className="font-mono text-stone-800 dark:text-stone-200">streamlit_app.py</span>, lalu klik Deploy.
          </p>
        </div>

        <div className="space-y-1.5">
          <div className="font-mono text-xs text-[#9A6B2F] dark:text-[#D4A359]">03</div>
          <h2 className="text-sm font-semibold text-stone-950 dark:text-[#F5F1E8]">
            Atau jalankan di komputer
          </h2>
          <p className="text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
            Jalankan{' '}
            <span className="font-mono text-stone-800 dark:text-stone-200">
              pip install -r requirements.txt
            </span>{' '}
            kemudian{' '}
            <span className="font-mono text-stone-800 dark:text-stone-200">
              streamlit run streamlit_app.py
            </span>
            .
          </p>
        </div>
      </section>

      {/* File Tabs & Code Viewer */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-1 p-1 bg-[#E7E1D4]/80 dark:bg-[#26241F] rounded-lg w-fit">
            {STREAMLIT_FILES.map((file) => (
              <button
                key={file.id}
                type="button"
                onClick={() => setSelectedId(file.id)}
                className={`px-3.5 py-2 text-xs font-mono font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedId === file.id
                    ? 'bg-[#FAF8F4] dark:bg-[#141310] text-stone-950 dark:text-[#F5F1E8] shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-950 dark:hover:text-[#F5F1E8]'
                }`}
              >
                {file.label}
              </button>
            ))}
          </div>

          <p className="text-xs text-stone-600 dark:text-stone-400 max-w-[54ch]">
            {activeFile.description}
          </p>
        </div>

        <div className="bg-[#171614] dark:bg-[#0D0D0B] border border-[#2E2B26] rounded-xl overflow-hidden">
          <div className="px-4 py-2.5 bg-[#201E1B] dark:bg-[#151412] border-b border-[#2E2B26] flex items-center justify-between gap-3 text-xs text-stone-300">
            <div className="flex items-center gap-2 font-mono">
              <Terminal className="w-3.5 h-3.5 text-[#52BD99]" aria-hidden="true" />
              <span>{activeFile.filename}</span>
            </div>
            <span className="font-mono text-[11px] text-stone-400 tabular-nums">
              {activeFile.content.split('\n').length} baris
            </span>
          </div>
          <pre className="p-4 sm:p-5 overflow-x-auto max-h-[620px] text-[12px] leading-relaxed font-mono text-[#EDE8DC] selection:bg-[#3FA382]/35">
            <code>{activeFile.content}</code>
          </pre>
        </div>
      </section>
    </div>
  );
}
