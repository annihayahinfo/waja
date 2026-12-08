// Peran yang boleh membuka tiap menu (dicek juga di server — ini hanya untuk tampilan)
const SEMUA = ['admin', 'kepsek', 'guru', 'bendahara', 'orangtua'];
const PENGELOLA = ['admin', 'kepsek'];

const MENU = [
  { id: 'dashboard', label: 'Dashboard', ikon: 'fa-tachometer-alt', judul: 'Dashboard Utama', Komponen: DashboardUtama, peran: ['admin', 'kepsek', 'guru', 'bendahara'] },
  { id: 'informasi', label: 'Pusat Informasi', ikon: 'fa-bullhorn', judul: 'Pusat Informasi & Pengumuman', Komponen: PusatInformasi, peran: SEMUA },
  { id: 'agenda', label: 'Agenda Kegiatan', ikon: 'fa-calendar-alt', judul: 'Agenda Kegiatan Sekolah', Komponen: AgendaKegiatan, peran: SEMUA },
  { id: 'prestasi', label: 'Prestasi Siswa', ikon: 'fa-trophy', judul: 'Prestasi Siswa', Komponen: PrestasiSiswa, peran: SEMUA },
  { id: 'absensi', label: 'Absensi QR / Manual', ikon: 'fa-camera', judul: 'Absensi Siswa', Komponen: AbsensiWebcam, peran: ['admin', 'kepsek', 'guru', 'bendahara'] },
  { id: 'absensiguru', label: 'Absensi Guru', ikon: 'fa-user-clock', judul: 'Absensi Harian Guru', Komponen: AbsensiGuru, peran: ['admin', 'kepsek', 'guru'] },
  { id: 'kartuqr', label: 'Kartu QR Absensi', ikon: 'fa-qrcode', judul: 'Kartu QR Siswa & Guru', Komponen: KartuQR, peran: PENGELOLA },
  { id: 'kartupelajar', label: 'Cetak Kartu Pelajar', ikon: 'fa-id-card', judul: 'Cetak Kartu Pelajar (8,56 × 5,4 cm)', Komponen: KartuPelajar, peran: PENGELOLA },
  { id: 'wajah', label: 'Pendaftaran Wajah', ikon: 'fa-face-smile', judul: 'Pendaftaran Wajah untuk Absensi', Komponen: PendaftaranWajah, peran: PENGELOLA },
  { id: 'surat', label: 'Manajemen Surat', ikon: 'fa-envelope-open-text', judul: 'Manajemen Surat Masuk & Keluar', Komponen: ManajemenSurat, peran: PENGELOLA },
  { id: 'keuangan', label: 'Keuangan Sekolah', ikon: 'fa-money-check-alt', judul: 'Keuangan Sekolah', Komponen: Keuangan, peran: ['admin', 'kepsek', 'bendahara', 'orangtua'] },
  { grup: 'Akademik & Pengguna', peran: PENGELOLA },
  { id: 'datasiswa', label: 'Data Siswa', ikon: 'fa-user-graduate', judul: 'Data Induk Siswa', Komponen: DataSiswa, peran: PENGELOLA },
  { id: 'naikkelas', label: 'Naik Kelas & Kelulusan', ikon: 'fa-stairs', judul: 'Naik Kelas & Kelulusan Siswa', Komponen: NaikKelasKelulusan, peran: PENGELOLA },
  { id: 'pengampu', label: 'Guru Mata Pelajaran', ikon: 'fa-chalkboard', judul: 'Guru Mata Pelajaran & Rombel yang Diampu', Komponen: PengampuMapel, peran: PENGELOLA },
  { id: 'dataguru', label: 'Data Guru', ikon: 'fa-chalkboard-teacher', judul: 'Data Pendidik & Tenaga Kependidikan', Komponen: DataGuru, peran: PENGELOLA },
  { grup: 'Penilaian & Kelulusan', peran: SEMUA },
  { id: 'inputnilai', label: 'Input Nilai Akademik', ikon: 'fa-edit', judul: 'Input Nilai Akademik Siswa', Komponen: InputNilai, peran: ['admin', 'kepsek', 'guru'] },
  { id: 'cptp', label: 'Kelola CP / TP', ikon: 'fa-bullseye', judul: 'Kelola CP / TP per Jenjang & Periode', Komponen: KelolaCPTP, peran: ['admin', 'kepsek', 'guru'] },
  { id: 'leger', label: 'Leger Nilai', ikon: 'fa-clipboard-list', judul: 'Leger Nilai Akademik', Komponen: Leger, peran: PENGELOLA },
  { id: 'cetakrapor', label: 'Cetak Rapor', ikon: 'fa-file-alt', judul: 'Pusat Cetak Rapor Resmi', Komponen: CetakRapor, peran: ['admin', 'kepsek', 'orangtua'] },
  { id: 'inputnilaiijazah', label: 'Input Nilai Ijazah', ikon: 'fa-file-signature', judul: 'Input Komponen Nilai Ijazah', Komponen: InputNilaiIjazah, peran: PENGELOLA, guruK6: true },
  { id: 'arsipberkas', label: 'Arsip Berkas Lulusan', ikon: 'fa-folder-open', judul: 'Arsip Berkas Lulusan (KK, Akte, Ijazah, SKL, Rapor)', Komponen: ArsipBerkasLulusan, peran: ['admin', 'kepsek', 'orangtua'], guruK6: true },
  { id: 'arsiplulusan', label: 'Arsip & Cetak Ijazah', ikon: 'fa-graduation-cap', judul: 'Arsip Lulusan & Transkrip Ijazah', Komponen: ArsipLulusan, peran: ['admin', 'kepsek', 'orangtua'], guruK6: true },
  { grup: 'Laporan', peran: PENGELOLA },
  { id: 'daftarsatu', label: 'Daftar I (Laporan Bulanan)', ikon: 'fa-file-invoice', judul: 'Daftar I — Laporan Bulanan Sekolah', Komponen: DaftarSatu, peran: PENGELOLA },
  { grup: 'Sistem', peran: PENGELOLA },
  { id: 'pengguna', label: 'Manajemen Pengguna', ikon: 'fa-users-cog', judul: 'Manajemen Pengguna & Hak Akses', Komponen: ManajemenPengguna, peran: PENGELOLA },
  { id: 'pengaturan', label: 'Pengaturan Sistem', ikon: 'fa-cog', judul: 'Pengaturan Sistem Sekolah', Komponen: Pengaturan, peran: PENGELOLA }
];

const App = ({ onKeluar }) => {
  const DB = useDB();
  const sekolah = DB.pengaturan;
  const role = DB.user.role;

  // Mode scanner (?mode=scanner): hanya pemindai absensi layar penuh
  if (window.APP_MODE === 'scanner') return <><ModeScanner onKeluar={onKeluar} /><EfekLatar /></>;

  // Guru yang menjadi wali kelas 6 juga mengelola arsip lulusan, cetak ijazah, dan nilai ijazah
  const guruK6 = role === 'guru' && DB.rows('Rombel').some((r) => tingkatDariKelas(r.kelas) === 6 && r.wali === DB.user.guru);
  const menuTampil = MENU.filter((m) => m.peran.includes(role) || (m.guruK6 && guruK6)).filter((m, i, arr) => !m.grup || (arr[i + 1] && !arr[i + 1].grup));
  const [activeMenu, setActiveMenu] = useState(() => (menuTampil.find((m) => m.id) || {}).id);
  const [menuBuka, setMenuBuka] = useState(() => window.innerWidth >= 768);   // terbuka di layar lebar saat awal; tertutup otomatis setelah memilih fitur
  const [menuUser, setMenuUser] = useState(false);
  const [gantiSandi, setGantiSandi] = useState(false);
  const aktif = menuTampil.find((m) => m.id === activeMenu) || menuTampil.find((m) => m.id);
  const Halaman = aktif.Komponen;
  const pilih = (id) => { setActiveMenu(id); setMenuBuka(false); };

  return (
    <div className="min-h-screen bg-gray-100 flex font-sans">
      {menuBuka && <div className="fixed inset-0 bg-black/40 z-20 md:hidden no-print" onClick={() => setMenuBuka(false)}></div>}

      <aside className={`w-64 bg-green-800 text-white flex-col no-print shadow-xl z-30 h-screen fixed md:sticky top-0 ${menuBuka ? 'flex' : 'hidden'}`}>
        <div className="p-5 flex items-center gap-3 border-b border-green-700">
          <img src={sekolah.logoUrl} alt="Logo" className="w-12 h-12 object-contain bg-white rounded-full p-0.5 shadow-sm" />
          <div><h2 className="font-extrabold text-lg tracking-wide leading-tight">SIM {sekolah.namaSekolah}</h2><p className="text-xs text-green-200">Sistem Informasi Sekolah</p></div>
        </div>
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {menuTampil.map((m, i) => m.grup ? (
            <div key={i} className="pt-2 pb-1"><p className="text-[10px] uppercase text-green-300 font-bold px-2">{m.grup}</p></div>
          ) : (
            <button key={m.id} onClick={() => pilih(m.id)}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm text-left transition-colors font-medium ${aktif.id === m.id ? 'bg-green-900 border-l-4 border-white' : 'hover:bg-green-700'}`}>
              <i className={`fas ${m.ikon} w-5 text-center`}></i> {m.label}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-green-700 text-xs text-center text-green-200">Versi 3.0 <br /> &copy; {new Date().getFullYear()} {sekolah.namaSekolah}</div>
      </aside>

      <main className="flex-1 flex flex-col h-screen overflow-y-auto min-w-0">
        <header className="bg-white shadow-sm p-4 flex justify-between items-center no-print sticky top-0 z-10 border-b">
          <h2 className="font-bold text-gray-700 text-base md:text-lg flex items-center min-w-0">
            <button onClick={() => setMenuBuka(!menuBuka)} className="mr-4 text-green-700 hover:text-green-900" aria-label={menuBuka ? 'Sembunyikan menu' : 'Tampilkan menu'} title={menuBuka ? 'Sembunyikan menu' : 'Tampilkan menu'}><i className="fas fa-bars"></i></button>
            <span className="truncate text-green-700 uppercase tracking-wider">{aktif.judul}</span>
          </h2>
          <div className="flex items-center gap-3 relative">
            <button onClick={DB.muatUlang} className="text-gray-500 hover:text-green-700 text-sm" title="Muat ulang data dari database"><i className="fas fa-sync-alt"></i></button>
            <button onClick={() => setMenuUser(!menuUser)} className="flex items-center gap-3 text-left">
              <div className="text-right hidden sm:block"><p className="text-sm font-bold text-gray-700 leading-tight">{DB.user.nama}</p><p className="text-[10px] text-green-600">{NAMA_ROLE[role]}</p></div>
              <div className="w-10 h-10 bg-green-100 border-2 border-green-600 text-green-700 rounded-full flex items-center justify-center font-bold shadow-sm"><i className="fas fa-user-shield"></i></div>
            </button>
            {menuUser && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setMenuUser(false)}></div>
                <div className="absolute right-0 top-12 w-52 bg-white border rounded-lg shadow-xl z-20 overflow-hidden text-sm">
                  <div className="px-4 py-3 border-b bg-gray-50"><p className="font-bold text-gray-700 truncate">{DB.user.nama}</p><p className="text-xs text-gray-500">@{DB.user.username}</p></div>
                  <button onClick={() => { setMenuUser(false); setGantiSandi(true); }} className="w-full text-left px-4 py-2.5 hover:bg-gray-50"><i className="fas fa-key w-5 text-gray-400"></i> Ganti Kata Sandi</button>
                  <button onClick={onKeluar} className="w-full text-left px-4 py-2.5 hover:bg-red-50 text-red-600"><i className="fas fa-sign-out-alt w-5"></i> Keluar</button>
                </div>
              </>
            )}
          </div>
        </header>
        <div className="p-4 md:p-6"><Halaman /></div>
      </main>

      <GantiSandiModal buka={gantiSandi} tutup={() => setGantiSandi(false)} onSelesai={onKeluar} />
      <EfekLatar />
    </div>
  );
};

const root = ReactDOM.createRoot(document.getElementById('root'));
// ===========================================================================
//  PROMO PEMBUKA — tampil sebelum login (sekali per tab). Animasi lucu + musik latar menegangkan
//  yang dibuat langsung di peramban (WebAudio, tanpa berkas audio). Bisa dilewati kapan saja.
// ===========================================================================
const PROMO_DURASI = 26;

const promoNada = (ctx, tujuan, tipe, f, mulai, dur, vol, f2) => {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipe; o.frequency.setValueAtTime(f, mulai);
  if (f2) o.frequency.exponentialRampToValueAtTime(f2, mulai + dur);
  g.gain.setValueAtTime(0.0001, mulai);
  g.gain.exponentialRampToValueAtTime(vol, mulai + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, mulai + dur);
  o.connect(g); g.connect(tujuan); o.start(mulai); o.stop(mulai + dur + 0.05);
};

// Menjadwalkan seluruh musik; t0 = waktu audio saat promo detik ke-0, dari = detik promo saat ini (peristiwa lampau dilewati)
const promoJadwalkanSuara = (ctx, master, t0, dari) => {
  const at = (s) => t0 + s;
  const ada = (s) => s >= dari;
  // Dengung rendah menegangkan (0–9 dtk), makin keras
  if (dari < 9) {
    const mulai = Math.max(ctx.currentTime, at(Math.max(0, dari))), akhir = at(9);
    [55, 55.9, 82.4].forEach((f, i) => {
      const o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
      o.type = 'sawtooth'; o.frequency.value = f; lp.type = 'lowpass'; lp.frequency.value = 220;
      g.gain.setValueAtTime(0.0001, mulai); g.gain.linearRampToValueAtTime(i === 2 ? 0.05 : 0.09, Math.min(akhir, mulai + 2.5));
      g.gain.linearRampToValueAtTime(0.16, akhir - 0.05); g.gain.linearRampToValueAtTime(0.0001, akhir);
      o.connect(lp); lp.connect(g); g.connect(master); o.start(mulai); o.stop(akhir + 0.05);
    });
  }
  // Detak jantung: makin cepat
  let w = 0.5, jeda = 1.1;
  while (w < 9) { if (ada(w)) { promoNada(ctx, master, 'sine', 90, at(w), 0.18, 0.5, 38); promoNada(ctx, master, 'sine', 80, at(w + 0.17), 0.2, 0.4, 35); } w += jeda; jeda = Math.max(0.38, jeda - 0.07); }
  // Nada meninggi (5–9 dtk)
  if (dari < 9) {
    const s = Math.max(5, dari), o = ctx.createOscillator(), lp = ctx.createBiquadFilter(), g = ctx.createGain();
    const mulai = Math.max(ctx.currentTime, at(s));
    o.type = 'sawtooth'; o.frequency.setValueAtTime(120, mulai); o.frequency.exponentialRampToValueAtTime(900, at(9)); lp.type = 'lowpass'; lp.frequency.value = 1400;
    g.gain.setValueAtTime(0.0001, mulai); g.gain.linearRampToValueAtTime(0.07, at(8.9)); g.gain.linearRampToValueAtTime(0.0001, at(9));
    o.connect(lp); lp.connect(g); g.connect(master); o.start(mulai); o.stop(at(9.05));
  }
  // Hening sejenak (9–9,8), lalu "DUARR" sumbang yang kocak
  if (ada(9.8)) [110, 116.5, 164.8].forEach((f) => promoNada(ctx, master, 'sawtooth', f, at(9.8), 0.7, 0.22, f * 0.7));
  // Pahlawan datang: arpeggio ceria
  if (ada(11)) [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => promoNada(ctx, master, 'triangle', f, at(11 + i * 0.13), 0.3, 0.2));
  if (ada(11)) promoNada(ctx, master, 'sine', 2093, at(11.9), 0.5, 0.08);
  // Irama ceria selama fitur (14–24 dtk)
  const melodi = [261.63, 392, 440, 349.23, 261.63, 392, 440, 523.25];
  for (let i = 0; i < 40; i++) {
    const s = 14 + i * 0.25;
    if (s >= 24 || !ada(s)) continue;
    promoNada(ctx, master, 'triangle', melodi[i % 8] / (i % 2 ? 1 : 2), at(s), 0.2, 0.1);
    if (i % 4 === 0) promoNada(ctx, master, 'sine', 120, at(s), 0.15, 0.25, 50);
  }
  // Penutup
  if (ada(24)) [523.25, 659.25, 783.99].forEach((f) => promoNada(ctx, master, 'triangle', f, at(24), 1.6, 0.14));
};

const PROMO_FITUR = [
  ['📷', 'Absensi QR + Gerak Kepala', 'Kamera menyapa nama siswa dengan suara!'],
  ['🧾', 'Rapor & Leger Otomatis', 'Nilai, capaian CP/TP, tinggal cetak'],
  ['🎓', 'Arsip Lulusan & Ijazah', 'KK, akte, ijazah aman tersimpan rapi'],
  ['🪪', 'Kartu Pelajar Siap Cetak', 'Foto, QR, dan data siswa sekali klik'],
  ['💰', 'Keuangan Sekolah', 'Tagihan & pembayaran tercatat jelas'],
  ['🏆', 'Prestasi & Agenda', 'Kebanggaan sekolah, semua terdokumentasi']
];

const PromoIntro = ({ onSelesai }) => {
  const [t, setT] = useState(0);
  const [suaraHidup, setSuaraHidup] = useState(true);
  const [tertahan, setTertahan] = useState(false);
  const R = useRef({ t0: performance.now(), ctx: null, master: null, terjadwal: false, selesai: false }).current;

  const mulaiSuara = useCallback(() => {
    if (!R.ctx || R.terjadwal || R.selesai) return;
    R.ctx.resume().then(() => {
      if (R.ctx.state !== 'running' || R.terjadwal) return;
      R.terjadwal = true; setTertahan(false);
      const dtk = (performance.now() - R.t0) / 1000;
      promoJadwalkanSuara(R.ctx, R.master, R.ctx.currentTime - dtk, dtk);
    }).catch(() => setTertahan(true));
  }, []);

  useEffect(() => {
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { onSelesai(); return undefined; }
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        R.ctx = new AC(); R.master = R.ctx.createGain(); R.master.gain.value = 0.55; R.master.connect(R.ctx.destination);
        mulaiSuara();
        setTimeout(() => { if (!R.terjadwal) setTertahan(true); }, 400);
      }
    } catch (e) { /* tanpa suara */ }
    const gerak = () => mulaiSuara();
    window.addEventListener('pointerdown', gerak); window.addEventListener('keydown', gerak);
    const iv = setInterval(() => setT(Math.min(PROMO_DURASI + 30, (performance.now() - R.t0) / 1000)), 100);
    return () => {
      R.selesai = true; clearInterval(iv); window.removeEventListener('pointerdown', gerak); window.removeEventListener('keydown', gerak);
      try { if (R.master) R.master.gain.setTargetAtTime(0, R.ctx.currentTime, 0.1); setTimeout(() => R.ctx.close(), 600); } catch (e) { /* abaikan */ }
    };
  }, []);

  const gantiSuara = (e) => {
    e.stopPropagation();
    const baru = !suaraHidup; setSuaraHidup(baru);
    if (R.master) R.master.gain.setTargetAtTime(baru ? 0.55 : 0, R.ctx.currentTime, 0.05);
    if (baru) mulaiSuara();
  };

  const adegan = t < 4.5 ? 'A' : t < 9 ? 'B' : t < 11 ? 'C' : t < 14 ? 'D' : t < 24 ? 'E' : 'F';
  const barisA = ['Besok pembagian rapor… 😰', 'Absensi belum direkap… 😨', 'Surat menumpuk di meja… 😱'];
  const idxFitur = Math.max(0, Math.min(PROMO_FITUR.length - 1, Math.floor((t - 14) / (10 / PROMO_FITUR.length))));
  const fitur = PROMO_FITUR[idxFitur];
  const latar = { A: '#050505', B: '#3b0a0a', C: '#000', D: 'linear-gradient(135deg,#14532d,#16a34a,#facc15)', E: 'linear-gradient(135deg,#1e3a8a,#7c3aed,#ec4899)', F: 'linear-gradient(135deg,#14532d,#16a34a,#facc15)' }[adegan];
  const kertas = ['📄', '📑', '📋', '🗂️', '📝', '📄', '📑', '📋', '📝', '🗂️', '📄', '📑'];

  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 500, background: latar, color: '#fff', overflow: 'hidden', fontFamily: "'Segoe UI', system-ui, sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', transition: 'background .4s' }}>
      <style>{`
        @keyframes pGetar { 0%,100% { transform: translate(0,0) rotate(0); } 25% { transform: translate(-4px,2px) rotate(-2deg); } 50% { transform: translate(4px,-3px) rotate(2deg); } 75% { transform: translate(-3px,-2px) rotate(-1deg); } }
        @keyframes pKedip { 0%,100% { opacity: 1; } 8% { opacity: .15; } 14% { opacity: .9; } 22% { opacity: .05; } 30% { opacity: 1; } }
        @keyframes pJatuh { from { transform: translateY(-20vh) rotate(0); } to { transform: translateY(120vh) rotate(360deg); } }
        @keyframes pMuncul { from { opacity: 0; transform: translateY(14px) scale(.85); } to { opacity: 1; transform: none; } }
        @keyframes pLompat { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-22px) scale(1.06); } }
        @keyframes pRenang { 0%,100% { transform: translate(0,0) rotate(-7deg); } 50% { transform: translate(14px,-20px) rotate(7deg); } }
        @keyframes pIkan { from { left: -12%; } to { left: 112%; } }
        @keyframes pDenyut { 0%,100% { transform: scale(1); } 50% { transform: scale(1.08); } }
        @keyframes pMerah { 0%,100% { box-shadow: inset 0 0 90px 10px rgba(220,38,38,.25); } 50% { box-shadow: inset 0 0 140px 40px rgba(220,38,38,.65); } }
        @keyframes pKilat { 0% { background: #fff; } 100% { background: transparent; } }
        .p-teks { text-shadow: 0 3px 10px rgba(0,0,0,.45); }
      `}</style>

      {adegan === 'A' && (
        <div style={{ animation: 'pKedip 2.4s infinite', padding: 24 }}>
          <div style={{ fontSize: 96, animation: 'pGetar .5s infinite' }}>😰</div>
          {barisA.map((b, i) => t > 0.4 + i * 1.3 && <p key={i} className="p-teks" style={{ fontSize: 'clamp(20px,4.5vw,34px)', fontWeight: 800, marginTop: 14, animation: 'pMuncul .5s both' }}>{b}</p>)}
        </div>
      )}

      {adegan === 'B' && (
        <>
          <div style={{ position: 'absolute', inset: 0, animation: 'pMerah .6s infinite', pointerEvents: 'none' }}></div>
          {kertas.map((k, i) => <span key={i} style={{ position: 'absolute', left: `${(i * 8.3 + 3) % 96}%`, top: 0, fontSize: 40 + (i % 3) * 14, animation: `pJatuh ${2.2 + (i % 4) * 0.5}s linear infinite`, animationDelay: `${-i * 0.37}s` }}>{k}</span>)}
          <div style={{ position: 'relative', padding: 24, animation: 'pGetar .25s infinite' }}>
            <div style={{ fontSize: 96 }}>😱</div>
            <p className="p-teks" style={{ fontSize: 'clamp(24px,6vw,50px)', fontWeight: 900, marginTop: 8, lineHeight: 1.1 }}>KERTAS! BERKAS!<br />HILANG SEMUA?!</p>
          </div>
        </>
      )}

      {adegan === 'C' && (t < 9.8
        ? <p style={{ fontSize: 28, opacity: .5 }}>…</p>
        : <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'pKilat .6s both' }}>
            <p className="p-teks" style={{ fontSize: 'clamp(48px,14vw,120px)', fontWeight: 900, color: '#facc15', animation: 'pDenyut .35s infinite' }}>TENANG!!!</p>
          </div>)}

      {adegan === 'D' && (
        <div style={{ padding: 24 }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>{['🐠', '🐟', '🐚', '🐠'].map((ik, i) => <span key={i} style={{ position: 'absolute', top: `${18 + i * 20}%`, left: 0, fontSize: 30 + i * 4, animation: `pIkan ${7 + i * 2}s linear infinite`, animationDelay: `${-i * 2.3}s` }}>{ik}</span>)}</div>
          <div style={{ fontSize: 120, animation: 'pRenang 1.6s ease-in-out infinite' }}>🧜‍♀️</div>
          <p className="p-teks" style={{ fontSize: 'clamp(22px,5vw,38px)', fontWeight: 900, animation: 'pMuncul .6s both' }}>Hai! Aku Yaya, si duyung pahlawan administrasi sekolah! ✨</p>
          <p className="p-teks" style={{ fontSize: 'clamp(16px,3.5vw,24px)', fontWeight: 700, marginTop: 10, animation: 'pMuncul .6s .6s both' }}>Ada <b>SIM SDIT ANNIHAYAH</b> yang bikin semuanya beres!</p>
        </div>
      )}

      {adegan === 'E' && (
        <div key={idxFitur} style={{ padding: 24, animation: 'pMuncul .45s both' }}>
          <div style={{ fontSize: 110, animation: 'pLompat .8s infinite' }}>{fitur[0]}</div>
          <p className="p-teks" style={{ fontSize: 'clamp(24px,5.5vw,42px)', fontWeight: 900 }}>{fitur[1]}</p>
          <p className="p-teks" style={{ fontSize: 'clamp(15px,3.2vw,22px)', fontWeight: 600, marginTop: 8 }}>{fitur[2]}</p>
          <div style={{ marginTop: 22, display: 'flex', gap: 8, justifyContent: 'center' }}>
            {PROMO_FITUR.map((_, i) => <span key={i} style={{ width: 10, height: 10, borderRadius: 5, background: i === idxFitur ? '#fff' : 'rgba(255,255,255,.35)' }}></span>)}
          </div>
          <span style={{ position: 'absolute', left: 16, bottom: 12, fontSize: 44, animation: 'pRenang 1.8s ease-in-out infinite' }}>🧜‍♀️</span>
        </div>
      )}

      {adegan === 'F' && (
        <div style={{ padding: 24 }}>
          <div style={{ fontSize: 100, animation: 'pRenang 1.8s ease-in-out infinite' }}>🧜‍♀️🎉</div>
          <p className="p-teks" style={{ fontSize: 'clamp(22px,5vw,38px)', fontWeight: 900 }}>Siap bikin sekolah makin mudah?</p>
          <button onClick={onSelesai} style={{ marginTop: 22, background: '#fff', color: '#14532d', fontWeight: 900, fontSize: 20, padding: '14px 34px', borderRadius: 999, border: 0, cursor: 'pointer', boxShadow: '0 6px 20px rgba(0,0,0,.35)', animation: 'pDenyut .9s infinite' }}>Masuk ke Aplikasi 🚀</button>
        </div>
      )}

      <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 8, zIndex: 2 }}>
        <button onClick={gantiSuara} aria-label="Suara" style={{ background: 'rgba(255,255,255,.2)', color: '#fff', border: 0, borderRadius: 999, padding: '8px 12px', cursor: 'pointer' }}>{suaraHidup ? '🔊' : '🔇'}</button>
        <button onClick={(e) => { e.stopPropagation(); onSelesai(); }} style={{ background: 'rgba(255,255,255,.2)', color: '#fff', border: 0, borderRadius: 999, padding: '8px 16px', fontWeight: 700, cursor: 'pointer' }}>Lewati ⏭</button>
      </div>
      {tertahan && suaraHidup && adegan !== 'F' && <p style={{ position: 'absolute', bottom: 14, left: 0, right: 0, fontSize: 13, opacity: .8 }}>Ketuk layar untuk menyalakan suara 🔊</p>}
    </div>
  );
};

// Promo tampil sekali per tab, sebelum login; dilewati bila sudah login atau di mode pemindai
const PromoGate = ({ children }) => {
  const [selesai, setSelesai] = useState(() => {
    if (window.APP_MODE === 'scanner' || muatSesi()) return true;
    try { return sessionStorage.getItem('sim_promo') === '1'; } catch (e) { return false; }
  });
  const tutup = () => { try { sessionStorage.setItem('sim_promo', '1'); } catch (e) { /* abaikan */ } setSelesai(true); };
  return selesai ? children : <PromoIntro onSelesai={tutup} />;
};

root.render(<><ToastHost /><PromoGate><AuthGate /></PromoGate></>);
