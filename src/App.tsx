// src/App.tsx
import { useState, useMemo, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchLogs, createLog } from './services/mockApi';
import type { Log } from './types/log';

type FiltreTipi = 'all' | 'error' | 'warning' | 'performance';

function App() {
  const [aktifFiltre, setAktifFiltre] = useState<FiltreTipi>('all');
  const queryClient = useQueryClient();

  // Veri çekme katmanı (TanStack Query)
  const { data: logs, isLoading, error } = useQuery({
    queryKey: ['logs'],
    queryFn: fetchLogs,
  });

  // Yeni log kayıt mutasyonu
  const mutation = useMutation({
    mutationFn: createLog,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['logs'] });
    },
  });

  // Metrik istatistiklerinin memoize edilmesi
  const istatistikler = useMemo(() => {
    return logs?.reduce(
      (acc, log) => {
        if (log.type === 'error') acc.hatalar++;
        if (log.type === 'warning') acc.uyarilar++;
        if (log.type === 'performance') acc.performans++;
        return acc;
      },
      { hatalar: 0, uyarilar: 0, performans: 0 }
    ) ?? { hatalar: 0, uyarilar: 0, performans: 0 };
  }, [logs]);

  // Aktif filtreye göre listenin optimize edilerek filtrelenmesi
  const filtrelenmisLoglar = useMemo(() => {
    const hamLoglar = logs ?? [];
    if (aktifFiltre === 'all') return hamLoglar;
    return hamLoglar.filter(log => log.type === aktifFiltre);
  }, [logs, aktifFiltre]);

  // Canlı veri akış simülasyonu (Veritabanı besleme tetikleyicisi)
  const handleCanliVeriUret = () => {
    const tarayicilar = ['Zen Browser', 'Thorium', 'Floorp'];
    const tipler: ('error' | 'warning' | 'performance')[] = ['error', 'warning', 'performance'];
    
    const rastgeleTip = tipler[Math.floor(Math.random() * tipler.length)];
    const rastgeleTarayici = tarayicilar[Math.floor(Math.random() * tarayicilar.length)];
    
    // HATA DÜZELTİLDİ: Değişken adı birleştirildi
    const mesajHavuzu = {
      error: `VeritabaniBaglantiHatasi: Küme-0 üzerinde 5000ms işlem zaman aşımı oluştu.`,
      warning: `KullanimdanKaldirmaUyarisi: Express bodyParser() artık desteklenmiyor.`,
      performance: `ArayuzUyumsuzlugu: Sunucudan gelen HTML şablonu tarayıcı ile eşleşmedi.`
    };

    const yeniLog: Log = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      type: rastgeleTip,
      message: mesajHavuzu[rastgeleTip],
      browser: rastgeleTarayici,
      ...(rastgeleTip === 'performance' && { duration: Math.floor(Math.random() * 2000) + 500 })
    };

    mutation.mutate(yeniLog);
  };

  // Gerçek zamanlı veri akışı için polling mekanizması
  useEffect(() => {
    const akisInterval = setInterval(() => {
      handleCanliVeriUret();
    }, 4000);

    return () => clearInterval(akisInterval);
  }, []);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-emerald-400 mx-auto mb-4"></div>
          <p className="text-slate-400 font-medium">Sistem logları taranıyor...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-950 text-slate-100 flex items-center justify-center p-4">
        <div className="bg-red-950/40 border border-red-500/30 p-6 rounded-xl max-w-md text-center">
          <h2 className="text-red-400 font-bold text-xl mb-2">Sistem Hatası</h2>
          <p className="text-slate-300">{(error as Error).message}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 font-sans selection:bg-emerald-500/30">
      <div className="max-w-6xl mx-auto">
        
        {/* PANEL HEADER */}
        <header className="mb-8 border-b border-slate-800 pb-6 flex flex-col sm:flex-row gap-4 justify-between sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-100 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>
              Merkezi Güvenlik Paneli
            </h1>
            <p className="text-sm text-slate-400 mt-1">Gerçek zamanlı sistem sağlık ve performans izleme arayüzü.</p>
          </div>
          
          <div className="flex items-center gap-3">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
            </span>
            <span className="text-xs font-mono text-sky-400 uppercase tracking-wider animate-pulse">
              CANLI VERİ AKIŞI AKTİF
            </span>
          </div>
        </header>

        {/* METRİK KARTLARI */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center justify-between shadow-lg">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Kritik Hatalar</p>
              <h3 className="text-3xl font-bold text-red-400 mt-1 font-mono">{istatistikler.hatalar}</h3>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-red-500/10 text-red-400 border border-red-500/20 font-mono">KRİTİK</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center justify-between shadow-lg">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Yavaş Sayfa Yüklenmesi</p>
              <h3 className="text-3xl font-bold text-emerald-400 mt-1 font-mono">{istatistikler.performans}</h3>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-mono">GECİKME</span>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-5 flex items-center justify-between shadow-lg">
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-400">Sistem Uyarıları</p>
              <h3 className="text-3xl font-bold text-amber-400 mt-1 font-mono">{istatistikler.uyarilar}</h3>
            </div>
            <span className="text-xs px-2 py-1 rounded bg-amber-500/10 text-amber-400 border border-amber-500/20 font-mono">UYARI</span>
          </div>
        </section>

        {/* VERİ TABLOSU */}
        <main>
          <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden shadow-2xl">
            <div className="px-6 py-4 border-b border-slate-800 bg-slate-900/50 flex flex-col sm:flex-row gap-4 justify-between sm:items-center">
              <div>
                <h2 className="font-semibold text-slate-200">Gelen Son Sinyaller (Log Akışı)</h2>
                <span className="text-xs text-slate-500 font-mono">Gösterilen: {filtrelenmisLoglar.length} / {logs?.length ?? 0} Kayıt</span>
              </div>
              
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {(['all', 'error', 'performance', 'warning'] as FiltreTipi[]).map((type) => (
                  <button
                    key={type}
                    onClick={() => setAktifFiltre(type)}
                    className={`px-3 py-1.5 rounded-md uppercase border transition-all duration-200 cursor-pointer ${
                      aktifFiltre === type
                        ? 'bg-slate-800 text-emerald-400 border-emerald-500/40 shadow-[0_0_10px_rgba(52,211,153,0.1)]'
                        : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200 hover:border-slate-700'
                    }`}
                  >
                    {type === 'all' ? 'HEPSİ' : type === 'error' ? 'HATA' : type === 'performance' ? 'PERFORMANS' : 'UYARI'}
                  </button>
                ))}
              </div>
            </div>

            <div className="divide-y divide-slate-800/60 max-h-[500px] overflow-y-auto font-mono text-sm">
              {filtrelenmisLoglar.length === 0 ? (
                <div className="p-8 text-center text-slate-500">Bu filtreye uygun herhangi bir sinyal bulunamadı.</div>
              ) : (
                filtrelenmisLoglar.map((log) => (
                  <div key={log.id} className="p-4 hover:bg-slate-850/40 transition-colors flex items-start gap-4">
                    <span className={`text-xs px-2.5 py-1 rounded font-bold uppercase tracking-wider text-center min-w-[100px] ${
                      log.type === 'error' ? 'bg-red-500/10 text-red-400 border border-red-500/20' :
                      log.type === 'performance' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                    }`}>
                      {log.type === 'error' ? 'HATA' : log.type === 'performance' ? 'HIZ' : 'UYARI'}
                    </span>

                    <div className="flex-1 space-y-1">
                      <p className="text-slate-200 leading-relaxed break-all">{log.message}</p>
                      <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span>{new Date(log.timestamp).toLocaleTimeString()}</span>
                        <span>•</span>
                        <span className="text-slate-400 bg-slate-800/60 px-1.5 py-0.5 rounded text-[11px]">{log.browser}</span>
                        {log.duration && (
                          <>
                            <span>•</span>
                            <span className="text-amber-400">Gecikme: {log.duration}ms</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </main>

      </div>
    </div>
  );
}

export default App;