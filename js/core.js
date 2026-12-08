// ============================================================================
//  JS_Core — Lapisan dasar: koneksi backend, penyimpanan data (DB), notifikasi,
//  komponen umum, dan fungsi bantu. Dimuat PERTAMA sebelum file modul lain.
// ============================================================================
const { useState, useEffect, useRef, useMemo, useContext, createContext, useCallback } = React;

// Gambar kosong bawaan (tanpa internet) menggantikan placeholder eksternal.
const FOTO_KOSONG = 'data:image/svg+xml;utf8,' + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="120" viewBox="0 0 100 120"><rect width="100" height="120" fill="#e5e7eb"/>' +
  '<circle cx="50" cy="44" r="18" fill="#9ca3af"/><path d="M14 112c4-26 22-38 36-38s32 12 36 38z" fill="#9ca3af"/></svg>');

// ---------------------------------------------------------------------------
// 1. PEMANGGIL BACKEND  →  fetch ke Google Apps Script (REST API). Alamat server ada di js/config.js (GAS_URL)
// ---------------------------------------------------------------------------
// Sesi login (token disimpan di sessionStorage bila diizinkan peramban, selain itu di memori)
const SESI = { token: '', user: null };
const simpanSesi = (token, user) => { SESI.token = token; SESI.user = user; try { sessionStorage.setItem('sim_sesi', JSON.stringify({ token, user })); } catch (e) { /* disimpan di memori saja */ } };
const muatSesi = () => {
  try { const d = JSON.parse(sessionStorage.getItem('sim_sesi') || 'null'); if (d && d.token) { SESI.token = d.token; SESI.user = d.user; return d.user; } } catch (e) { /* abaikan */ }
  return SESI.user;
};
const hapusSesi = () => { SESI.token = ''; SESI.user = null; try { sessionStorage.removeItem('sim_sesi'); } catch (e) { /* abaikan */ } };

const apiPanggil = async (aksi, payload = {}) => {
  if (typeof GAS_URL === 'undefined' || !GAS_URL || /XXXX|GANTI/i.test(GAS_URL)) throw new Error('Alamat server belum diisi. Isi GAS_URL di js/config.js dengan URL /exec dari Apps Script.');
  const ctrl = new AbortController();
  const batas = setTimeout(() => ctrl.abort(), 120000);
  let res;
  try {
    // WAJIB text/plain: tipe application/json memicu CORS preflight yang ditolak Apps Script
    const r = await fetch(GAS_URL, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: aksi, payload: { ...payload, token: SESI.token } }), signal: ctrl.signal });
    res = await r.json();
  } catch (e) {
    throw new Error(e && e.name === 'AbortError' ? 'Server terlalu lama merespons. Coba lagi.' : 'Gagal terhubung ke server. Periksa internet, dan pastikan Web App di-deploy dengan akses "Anyone" serta GAS_URL benar.');
  } finally { clearTimeout(batas); }
  if (res && res.success) return res;
  const pesan = (res && res.message) || 'Terjadi kesalahan pada server.';
  if (/Sesi berakhir/i.test(pesan)) window.dispatchEvent(new Event('sim-logout'));   // token kedaluwarsa/dicabut → kembali ke login
  throw new Error(pesan);
};

// ---------------------------------------------------------------------------
// 2. NOTIFIKASI (pengganti alert bawaan browser)
// ---------------------------------------------------------------------------
const showAlert = (pesan, tipe) => {
  const jenis = tipe || (/^(gagal|error|tidak|nominal melebihi)/i.test(String(pesan)) ? 'error' : 'sukses');
  window.dispatchEvent(new CustomEvent('sim-toast', { detail: { pesan: String(pesan), tipe: jenis, id: Date.now() + Math.random() } }));
};

const ToastHost = () => {
  const [daftar, setDaftar] = useState([]);
  useEffect(() => {
    const onToast = (e) => {
      const t = e.detail;
      setDaftar((d) => [...d, t]);
      setTimeout(() => setDaftar((d) => d.filter((x) => x.id !== t.id)), t.tipe === 'error' ? 7000 : 3500);
    };
    window.addEventListener('sim-toast', onToast);
    return () => window.removeEventListener('sim-toast', onToast);
  }, []);
  const warna = { sukses: 'bg-green-600', error: 'bg-red-600', info: 'bg-blue-600' };
  const ikon = { sukses: 'fa-check-circle', error: 'fa-exclamation-circle', info: 'fa-info-circle' };
  return (
    <div className="fixed top-4 right-4 z-[200] space-y-2 w-80 max-w-[90vw] no-print">
      {daftar.map((t) => (
        <div key={t.id} className={`${warna[t.tipe] || warna.info} text-white px-4 py-3 rounded-lg shadow-lg text-sm flex gap-3 items-start`}>
          <i className={`fas ${ikon[t.tipe] || ikon.info} mt-0.5`}></i><span className="flex-1">{t.pesan}</span>
          <button onClick={() => setDaftar((d) => d.filter((x) => x.id !== t.id))} className="opacity-80 hover:opacity-100"><i className="fas fa-times"></i></button>
        </div>
      ))}
    </div>
  );
};

// ---------------------------------------------------------------------------
// 3. DATABASE (STATE GLOBAL) — semua modul membaca & menulis lewat useDB()
// ---------------------------------------------------------------------------
const DBContext = createContext(null);
const useDB = () => useContext(DBContext);
const useSekolah = () => useContext(DBContext).pengaturan;

const gantiBerdasarkanNisn = (rows, nisn, baru) => [...rows.filter((r) => r.nisn !== nisn), ...baru];

const DBProvider = ({ children }) => {
  const [data, setData] = useState(null);
  const [status, setStatus] = useState('loading');
  const [galat, setGalat] = useState('');
  const [sibuk, setSibuk] = useState(0);

  const muat = useCallback(async () => {
    setStatus('loading');
    try { const res = await apiPanggil('boot'); setData(res.data); setStatus('ready'); }
    catch (e) { setGalat(e.message); setStatus('error'); }
  }, []);
  useEffect(() => { muat(); }, [muat]);

  const jalankan = async (fn) => {
    setSibuk((n) => n + 1);
    try { return await fn(); } finally { setSibuk((n) => n - 1); }
  };

  const gabung = (tabel, rec) => setData((d) => {
    const rows = d[tabel] || [];
    const ada = rows.some((r) => r.id === rec.id);
    return { ...d, [tabel]: ada ? rows.map((r) => (r.id === rec.id ? rec : r)) : [...rows, rec] };
  });

  const nilai = useMemo(() => {
    if (!data) return null;
    const rows = (t) => data[t] || [];
    return {
      rows,
      pengaturan: data.Pengaturan || {},
      hariIni: (data.meta && data.meta.hariIni) || new Date().toISOString().slice(0, 10),
      user: data.meta.user,                         // { username, nama, role }
      statistik: data.meta.statistik,               // ringkasan sekolah untuk Dashboard
      punyaPeran: (daftar) => daftar.includes(data.meta.user.role),
      sibuk: sibuk > 0,
      muatUlang: muat,

      // Simpan (tambah/ubah) satu baris. Mengembalikan baris tersimpan dari server.
      simpan: (tabel, rec) => jalankan(async () => {
        const res = await apiPanggil('save', { tabel, data: rec });
        gabung(tabel, res.data);
        return res.data;
      }),
      hapus: (tabel, id) => jalankan(async () => {
        await apiPanggil('delete', { tabel, id });
        setData((d) => ({ ...d, [tabel]: (d[tabel] || []).filter((r) => r.id !== id) }));
      }),
      simpanNilaiRapor: (payload) => jalankan(async () => {
        const res = await apiPanggil('saveNilaiRapor', payload);
        setData((d) => ({ ...d, Nilai_Rapor: gantiBerdasarkanNisn(d.Nilai_Rapor || [], payload.nisn, res.data) }));
        return res;
      }),
      simpanPengaturan: (obj) => jalankan(async () => {
        const res = await apiPanggil('saveSetting', { data: obj });
        setData((d) => ({ ...d, Pengaturan: res.data }));
        return res;
      }),
      bayar: (payload) => jalankan(async () => {
        const res = await apiPanggil('bayarTagihan', payload);
        setData((d) => ({
          ...d,
          Tagihan: gantiBerdasarkanNisn(d.Tagihan || [], payload.nisn, res.data.Tagihan),
          Pembayaran: gantiBerdasarkanNisn(d.Pembayaran || [], payload.nisn, res.data.Pembayaran)
        }));
        return res;
      }),
      catatAbsensi: (payload) => jalankan(async () => {
        const res = await apiPanggil('catatAbsensi', payload);
        gabung('Absensi', res.data.catatan);
        return res;
      }),
      // Absensi QR + kedip mata: hanya kode QR & penanda kedip yang dikirim (tanpa foto/video/data wajah)
      catatQR: (payload) => jalankan(async () => {
        const res = await apiPanggil('absenQR', payload);
        if (res.data && res.data.tabel === 'Absensi' && res.data.catatan) gabung('Absensi', res.data.catatan);
        return res;
      }),
      unggah: (file, jenis) => jalankan(() => unggahBerkas(file, jenis))
    };
  }, [data, sibuk, muat]);

  if (status === 'loading') return <LayarMemuat />;
  if (status === 'error') return <LayarGalat pesan={galat} ulangi={muat} />;
  return (
    <DBContext.Provider value={nilai}>
      {nilai.sibuk && <div className="fixed top-0 left-0 right-0 h-1 bg-green-500 animate-pulse z-[300] no-print"></div>}
      {children}
    </DBContext.Provider>
  );
};

const LayarMemuat = () => (
  <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 text-gray-600">
    <i className="fas fa-circle-notch fa-spin text-4xl text-green-700 mb-4"></i>
    <p className="font-semibold">Memuat data dari database…</p>
  </div>
);

const LayarGalat = ({ pesan, ulangi }) => (
  <div className="min-h-screen flex items-center justify-center bg-gray-100 p-6">
    <div className="bg-white border rounded-lg shadow p-8 max-w-lg text-center space-y-4">
      <i className="fas fa-database text-4xl text-red-500"></i>
      <h2 className="font-bold text-lg text-gray-800">Database tidak dapat dimuat</h2>
      <p className="text-sm text-gray-600">{pesan}</p>
      <button onClick={ulangi} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded font-semibold text-sm">Coba Lagi</button>
    </div>
  </div>
);

// ---------------------------------------------------------------------------
// 4. UNGGAH BERKAS KE GOOGLE DRIVE (foto dikecilkan dulu di browser)
// ---------------------------------------------------------------------------
const bacaBase64 = (blob) => new Promise((resolve, reject) => {
  const r = new FileReader();
  r.onload = () => resolve(String(r.result).split(',')[1]);
  r.onerror = () => reject(new Error('Gagal membaca berkas.'));
  r.readAsDataURL(blob);
});

const kecilkanGambar = (file, sisiMaks = 900) => new Promise((resolve, reject) => {
  const img = new Image();
  const url = URL.createObjectURL(file);
  img.onload = () => {
    const skala = Math.min(1, sisiMaks / Math.max(img.width, img.height));
    const c = document.createElement('canvas');
    c.width = Math.round(img.width * skala); c.height = Math.round(img.height * skala);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    URL.revokeObjectURL(url);
    c.toBlob((b) => (b ? resolve(b) : reject(new Error('Gagal memproses gambar.'))), 'image/jpeg', 0.85);
  };
  img.onerror = () => { URL.revokeObjectURL(url); reject(new Error('Berkas bukan gambar yang valid.')); };
  img.src = url;
});

const unggahBerkas = async (file, jenis) => {
  let blob = file, mime = file.type;
  if (mime.startsWith('image/')) { blob = await kecilkanGambar(file); mime = 'image/jpeg'; }
  const base64 = await bacaBase64(blob);
  const res = await apiPanggil('upload', { nama: file.name, mime, base64, jenis });
  return res.data; // { id, url, nama }
};

// ---------------------------------------------------------------------------
// 5. FUNGSI BANTU
// ---------------------------------------------------------------------------
const formatRupiah = (angka) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(angka || 0);

const BULAN_ID = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
// '2026-10-02' → '2 Oktober 2026' (teks lain dikembalikan apa adanya)
const tanggalPanjang = (iso) => {
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(iso || ''));
  return m ? `${parseInt(m[3], 10)} ${BULAN_ID[parseInt(m[2], 10) - 1]} ${m[1]}` : (iso || '');
};
const hariIniISO = () => new Date().toISOString().slice(0, 10);
const tanggalHariIni = () => tanggalPanjang(hariIniISO());

const handlePrint = () => window.print();

const handleWA = (pesan) => window.open(`https://wa.me/?text=${encodeURIComponent(pesan)}`, '_blank');

// Tingkat kelas dari nama rombel: '6A - Abu Bakar' → 6, 'VI (Enam)' → 6
const tingkatDariKelas = (kelas) => {
  const k = String(kelas || '').trim();
  const angka = /^(\d+)/.exec(k);
  if (angka) return parseInt(angka[1], 10);
  const rom = { I: 1, II: 2, III: 3, IV: 4, V: 5, VI: 6 }[(/^([IVX]+)\b/.exec(k.toUpperCase()) || [])[1]];
  return rom || 0;
};

const PERIODE_NILAI = ['PTS 1 (Triwulan 1)', 'Rapor Semester 1 (Triwulan 2)', 'PTS 2 (Triwulan 3)', 'Rapor Semester 2 (Triwulan 4)'];
const semesterDariPeriode = (periode) => (String(periode).includes('2') ? 'Semester 2' : 'Semester 1');
const CAPAIAN_DEFAULT = 'Mencapai Kompetensi dengan baik.';

// ---------------------------------------------------------------------------
// 6. KOMPONEN UMUM
// ---------------------------------------------------------------------------
const Modal = ({ isOpen, onClose, title, children, size = 'max-w-md' }) => {
  useEffect(() => {
    if (!isOpen) return;
    const tutup = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', tutup);
    return () => window.removeEventListener('keydown', tutup);
  }, [isOpen, onClose]);
  if (!isOpen) return null;
  return (
    <div className="modal-overlay fixed inset-0 bg-black bg-opacity-50 flex items-start justify-center z-50 p-3 sm:p-6 overflow-y-auto" role="dialog" aria-modal="true">
      {/* Saat dicetak, jendela tidak boleh menggulir/memotong isi (kop surat terpotong bila jendela sempat digulir) */}
      <style>{`@media print { .modal-overlay { position: static !important; display: block !important; overflow: visible !important; padding: 0 !important; background: none !important; height: auto !important; } .modal-overlay > div { margin: 0 !important; padding: 0 !important; box-shadow: none !important; max-height: none !important; overflow: visible !important; } }`}</style>
      <div className={`bg-white p-6 rounded-lg shadow-xl w-full ${size} my-2`}>
        <div className="flex justify-between items-center mb-4 border-b pb-2 sticky top-0 bg-white z-10">
          <h3 className="font-bold text-lg">{title}</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-red-500 text-xl" aria-label="Tutup"><i className="fas fa-times"></i></button>
        </div>
        {children}
      </div>
    </div>
  );
};

// Tombol simpan yang menonaktifkan diri selama proses (mencegah klik ganda)
const useAksi = () => {
  const [proses, setProses] = useState(false);
  const jalankan = async (fn) => {
    if (proses) return;
    setProses(true);
    try { await fn(); } catch (e) { showAlert('Gagal: ' + e.message, 'error'); } finally { setProses(false); }
  };
  return [proses, jalankan];
};

const KosongInfo = ({ teks }) => <div className="p-8 text-center text-sm text-gray-500">{teks}</div>;
