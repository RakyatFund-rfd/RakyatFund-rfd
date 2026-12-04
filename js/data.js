// GENERATOR GAMBAR DOKUMEN CONTOH SVG (DATA URI) UNTUK SIMULASI e-KYC
function createSampleKtpSvg(ownerName, city) {
  const safeName = (ownerName || 'PEMILIK UMKM').toUpperCase();
  const safeCity = (city || 'PEKALONGAN').toUpperCase();
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
    <defs>
      <linearGradient id="ktpGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#DBEAFE"/>
        <stop offset="100%" stop-color="#93C5FD"/>
      </linearGradient>
    </defs>
    <rect width="480" height="300" rx="18" fill="url(#ktpGrad)" stroke="#1D4ED8" stroke-width="3"/>
    <rect x="0" y="0" width="480" height="52" rx="16" fill="#1E3A8A"/>
    <text x="240" y="24" fill="#FFFFFF" font-family="sans-serif" font-size="14" font-weight="bold" text-anchor="middle">PROVINSI JAWA TENGAH</text>
    <text x="240" y="42" fill="#BAE6FD" font-family="sans-serif" font-size="12" font-weight="bold" text-anchor="middle">KABUPATEN ${safeCity}</text>
    <text x="24" y="80" fill="#0F172A" font-family="monospace" font-size="15" font-weight="bold">NIK : 332614080594****</text>
    <text x="24" y="108" fill="#1E293B" font-family="sans-serif" font-size="12">Nama : ${safeName}</text>
    <text x="24" y="130" fill="#1E293B" font-family="sans-serif" font-size="12">Tempat/Tgl Lahir : ${safeCity}, 14-08-1994</text>
    <text x="24" y="152" fill="#1E293B" font-family="sans-serif" font-size="12">Alamat : JL. MERDEKA NO. 12, ${safeCity}</text>
    <text x="24" y="174" fill="#1E293B" font-family="sans-serif" font-size="12">Pekerjaan : WIRASWASTA / PELAKU UMKM</text>
    <text x="24" y="196" fill="#1E293B" font-family="sans-serif" font-size="12">Berlaku Hingga : SEUMUR HIDUP</text>
    <rect x="345" y="72" width="110" height="135" rx="10" fill="#DC2626" stroke="#FFFFFF" stroke-width="3"/>
    <circle cx="400" cy="118" r="24" fill="#FDE68A"/>
    <path d="M362 195 C362 162, 438 162, 438 195 Z" fill="#1E293B"/>
    <rect x="24" y="230" width="290" height="44" rx="8" fill="#FFFFFF" fill-opacity="0.8"/>
    <text x="36" y="250" fill="#1D4ED8" font-family="sans-serif" font-size="11" font-weight="bold">DOKUMEN SIMULASI e-KYC RAKYATFUND</text>
    <text x="36" y="266" fill="#475569" font-family="sans-serif" font-size="10">Terverifikasi untuk pengajuan modal usaha produktif</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

function createSampleBankBookSvg(bankName, holderName, last4) {
  const safeBank = (bankName || 'BANK SYARIAH INDONESIA (BSI)').toUpperCase();
  const safeHolder = (holderName || 'PEMILIK REKENING').toUpperCase();
  const safeLast4 = last4 || '4821';
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" viewBox="0 0 480 300">
    <rect width="480" height="300" rx="18" fill="#F8FAFC" stroke="#0284C7" stroke-width="3"/>
    <rect x="0" y="0" width="480" height="58" rx="16" fill="#0284C7"/>
    <text x="24" y="35" fill="#FFFFFF" font-family="sans-serif" font-size="16" font-weight="bold">${safeBank}</text>
    <text x="456" y="35" fill="#E0F2FE" font-family="sans-serif" font-size="11" font-weight="bold" text-anchor="end">BUKU TABUNGAN</text>
    <rect x="24" y="78" width="432" height="142" rx="12" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5"/>
    <text x="40" y="108" fill="#64748B" font-family="sans-serif" font-size="11" font-weight="bold">NOMOR REKENING:</text>
    <text x="40" y="132" fill="#0F172A" font-family="monospace" font-size="18" font-weight="bold">7148 - 29 - **** ${safeLast4}</text>
    <text x="40" y="162" fill="#64748B" font-family="sans-serif" font-size="11" font-weight="bold">NAMA PEMILIK REKENING:</text>
    <text x="40" y="186" fill="#1D4ED8" font-family="sans-serif" font-size="16" font-weight="bold">${safeHolder}</text>
    <rect x="24" y="236" width="432" height="40" rx="8" fill="#ECFDF5" stroke="#A7F3D0"/>
    <text x="40" y="261" fill="#065F46" font-family="sans-serif" font-size="11" font-weight="bold">✓ Nama Pemilik Rekening Valid & Sesuai Identitas KTP</text>
  </svg>`;
  return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
}

// DAFTAR AKUN BAWAAN (DEMO) — PENGGUNA BARU BISA MENAMBAH LEWAT SIGN UP
const DEFAULT_USERS = [
  {
    id: 'usr-1',
    role: 'admin',
    name: 'Administrator Sistem',
    email: 'admin@rakyatfund.id',
    password: '123',
    source: 'Akun Bawaan',
    ktpImage: '',
    bankBookImage: ''
  },
  {
    id: 'usr-2',
    role: 'funder',
    name: 'Andi Pratama (Pendana)',
    email: 'pendana@rakyatfund.id',
    password: '123',
    source: 'Akun Bawaan',
    ktpImage: '',
    bankBookImage: ''
  },
  {
    id: 'usr-3',
    role: 'borrower',
    name: 'Rina Marlina',
    email: 'umkm@rakyatfund.id',
    password: '123',
    source: 'Akun Bawaan',
    ktpImage: createSampleKtpSvg('Rina Marlina', 'Pekalongan'),
    bankBookImage: createSampleBankBookSvg('Bank Syariah Indonesia (BSI)', 'Rina Marlina', '5521')
  }
];

// DATA AWAL USAHA UMKM
const DEFAULT_BUSINESSES = [
  {
    id: 'u1',
    name: 'Warung Makan Bu Siti',
    location: 'Pekalongan',
    owner: 'Siti Aminah',
    category: 'Kuliner & Sembako',
    target: 10000000,
    collected: 8500000,
    tenor: 6,
    ratioInv: 60,
    ratioUmkm: 40,
    scheme: 'Mudharabah',
    purpose: 'Beli kulkas showcase & stok bahan baku dapur.',
    bankName: 'Bank Syariah Indonesia (BSI)',
    bankShort: 'BSI',
    accountLast4: '4821',
    accountHolder: 'Siti Aminah',
    vaNumber: 'VA BSI 8801-0029-4821',
    disbursed: false,
    umkmConfirmed: false,
    transferRef: '',
    status: 'approved',
    ktpImage: createSampleKtpSvg('Siti Aminah', 'Pekalongan'),
    bankBookImage: createSampleBankBookSvg('Bank Syariah Indonesia (BSI)', 'Siti Aminah', '4821'),
    shopping: [
      { item: 'Kulkas Showcase 1 Pintu', cost: 4500000, verified: true },
      { item: 'Stok Beras, Ayam & Bumbu Dapur', cost: 4000000, verified: true },
      { item: 'Peralatan Masak Tambahan', cost: 1500000, verified: false }
    ],
    reportMonths: ['Bulan 1', 'Bulan 2', 'Bulan 3'],
    omzet: [14000000, 16500000, 19000000],
    biaya: [9800000, 11200000, 12600000],
    untung: [4200000, 5300000, 6400000]
  },
  {
    id: 'u2',
    name: 'Konveksi Batik Mas Budi',
    location: 'Pekalongan',
    owner: 'Budi Santoso',
    category: 'Produksi & Kerajinan',
    target: 15000000,
    collected: 15000000,
    tenor: 9,
    ratioInv: 50,
    ratioUmkm: 50,
    scheme: 'Musyarakah',
    purpose: 'Tambah 2 mesin jahit obras & kain katun prima.',
    bankName: 'Bank Muamalat',
    bankShort: 'Bank Muamalat',
    accountLast4: '9104',
    accountHolder: 'Budi Santoso',
    vaNumber: 'VA Muamalat 8802-0041-9104',
    disbursed: true,
    umkmConfirmed: true,
    transferRef: 'TRF-20261129-8821',
    status: 'approved',
    ktpImage: createSampleKtpSvg('Budi Santoso', 'Pekalongan'),
    bankBookImage: createSampleBankBookSvg('Bank Muamalat', 'Budi Santoso', '9104'),
    shopping: [
      { item: '2 Unit Mesin Jahit Obras', cost: 7500000, verified: true },
      { item: 'Kain Katun Prima & Pewarna Batik', cost: 7500000, verified: true }
    ],
    reportMonths: ['Bulan 1', 'Bulan 2', 'Bulan 3'],
    omzet: [21000000, 24500000, 28000000],
    biaya: [15000000, 17000000, 19000000],
    untung: [6000000, 7500000, 9000000]
  },
  {
    id: 'u3',
    name: 'Toko Sembako Berkah Jaya',
    location: 'Kajen',
    owner: 'Ahmad Fauzi',
    category: 'Kuliner & Sembako',
    target: 8000000,
    collected: 4800000,
    tenor: 4,
    ratioInv: 55,
    ratioUmkm: 45,
    scheme: 'Mudharabah',
    purpose: 'Tambah stok beras premium, minyak goreng & gula.',
    bankName: 'Bank Syariah Indonesia (BSI)',
    bankShort: 'BSI',
    accountLast4: '3319',
    accountHolder: 'Ahmad Fauzi',
    vaNumber: 'VA BSI 8801-0077-3319',
    disbursed: false,
    umkmConfirmed: false,
    transferRef: '',
    status: 'approved',
    ktpImage: createSampleKtpSvg('Ahmad Fauzi', 'Kajen'),
    bankBookImage: createSampleBankBookSvg('Bank Syariah Indonesia (BSI)', 'Ahmad Fauzi', '3319'),
    shopping: [
      { item: 'Stok Beras Premium 25 Karung', cost: 4800000, verified: true },
      { item: 'Minyak Goreng Kemasan & Gula Pasir', cost: 3200000, verified: false }
    ],
    reportMonths: ['Bulan 1', 'Bulan 2', 'Bulan 3'],
    omzet: [18500000, 21000000, 23800000],
    biaya: [14800000, 16600000, 18500000],
    untung: [3700000, 4400000, 5300000]
  },
  {
    id: 'u4',
    name: 'Kerajinan Enceng Gondok "Asri"',
    location: 'Kajen, Pekalongan',
    owner: 'Ratna Dewi',
    category: 'Produksi & Kerajinan',
    target: 6000000,
    collected: 0,
    tenor: 6,
    ratioInv: 60,
    ratioUmkm: 40,
    scheme: 'Mudharabah',
    purpose: 'Beli bahan anyaman kering, pernis ramah lingkungan & mesin amplas.',
    bankName: 'BCA Syariah',
    bankShort: 'BCA Syariah',
    accountLast4: '7742',
    accountHolder: 'Ratna Dewi',
    vaNumber: 'VA BCA Syariah 8803-0015-7742',
    disbursed: false,
    umkmConfirmed: false,
    transferRef: '',
    status: 'pending',
    ktpImage: createSampleKtpSvg('Ratna Dewi', 'Kajen, Pekalongan'),
    bankBookImage: createSampleBankBookSvg('BCA Syariah', 'Ratna Dewi', '7742'),
    shopping: [
      { item: 'Bahan Anyaman Kering & Pernis', cost: 4000000, verified: false },
      { item: '1 Unit Mesin Amplas Kayu', cost: 2000000, verified: false }
    ],
    reportMonths: ['Bulan 1', 'Bulan 2', 'Bulan 3'],
    omzet: [8500000, 9800000, 11200000],
    biaya: [5800000, 6500000, 7200000],
    untung: [2700000, 3300000, 4000000]
  }
];

// DATA LOG TRANSAKSI AWAL PEMBERI MODAL (UNTUK MONITORING ADMINISTRATOR)
const DEFAULT_FUNDER_LOGS = [
  {
    id: 'tx-101',
    funderName: 'Hendra Wijaya',
    funderEmail: 'hendra@mail.com',
    businessId: 'u1',
    amount: 5000000,
    date: '2026-11-28 09:15'
  },
  {
    id: 'tx-102',
    funderName: 'Nadia Putri',
    funderEmail: 'nadia@mail.com',
    businessId: 'u1',
    amount: 3500000,
    date: '2026-11-29 14:20'
  },
  {
    id: 'tx-103',
    funderName: 'Andi Pratama (Pendana)',
    funderEmail: 'pendana@rakyatfund.id',
    businessId: 'u2',
    amount: 15000000,
    date: '2026-11-29 16:45'
  },
  {
    id: 'tx-104',
    funderName: 'Farhan Syahputra',
    funderEmail: 'farhan@mail.com',
    businessId: 'u3',
    amount: 4800000,
    date: '2026-12-01 10:10'
  }
];
