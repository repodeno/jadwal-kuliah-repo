// data.js
// Semua data bersifat statis (hardcode) sesuai ketentuan tugas (poin III.4)

// ============================================================
// A. DATA UNTUK HALAMAN RINGKASAN MATA KULIAH (.map())
// ============================================================
export const mataKuliahList = [
  {
    id: 'MK001',
    nama: 'Pemrograman Mobile',
    kode: 'IF-401',
    sks: 3,
    dosen: 'Dr. Ahmad Fauzi',
  },
  {
    id: 'MK002',
    nama: 'Basis Data Lanjut',
    kode: 'IF-312',
    sks: 3,
    dosen: 'Dr. Sari Dewi',
  },
  {
    id: 'MK003',
    nama: 'Kecerdasan Buatan',
    kode: 'IF-405',
    sks: 3,
    dosen: 'Dr. Rizal Hakim',
  },
  {
    id: 'MK004',
    nama: 'Jaringan Komputer',
    kode: 'IF-308',
    sks: 2,
    dosen: 'Dr. Putri Indah',
  },
  {
    id: 'MK005',
    nama: 'Rekayasa Perangkat Lunak',
    kode: 'IF-402',
    sks: 3,
    dosen: 'Dr. Hendra Putra',
  },
];

// ============================================================
// B. DATA UNTUK HALAMAN DAFTAR PERTEMUAN (FlatList)
// Minimal 10 item, lintas semua mata kuliah
// ============================================================
export const pertemuanList = [
  {
    id: 'P001',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 1,
    topik: 'Pengenalan React Native',
    tanggal: '4 Sep 2025',
  },
  {
    id: 'P002',
    matkul: 'Basis Data Lanjut',
    pertemuanKe: 1,
    topik: 'Review SQL Dasar',
    tanggal: '5 Sep 2025',
  },
  {
    id: 'P003',
    matkul: 'Kecerdasan Buatan',
    pertemuanKe: 1,
    topik: 'Intro AI & Machine Learning',
    tanggal: '6 Sep 2025',
  },
  {
    id: 'P004',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 2,
    topik: 'Komponen & Props',
    tanggal: '11 Sep 2025',
  },
  {
    id: 'P005',
    matkul: 'Jaringan Komputer',
    pertemuanKe: 1,
    topik: 'Model OSI & TCP/IP',
    tanggal: '12 Sep 2025',
  },
  {
    id: 'P006',
    matkul: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 1,
    topik: 'Model Proses Perangkat Lunak',
    tanggal: '13 Sep 2025',
  },
  {
    id: 'P007',
    matkul: 'Basis Data Lanjut',
    pertemuanKe: 2,
    topik: 'Normalisasi Database',
    tanggal: '19 Sep 2025',
  },
  {
    id: 'P008',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 3,
    topik: 'State & Lifecycle',
    tanggal: '18 Sep 2025',
  },
  {
    id: 'P009',
    matkul: 'Kecerdasan Buatan',
    pertemuanKe: 2,
    topik: 'Algoritma Pencarian',
    tanggal: '20 Sep 2025',
  },
  {
    id: 'P010',
    matkul: 'Jaringan Komputer',
    pertemuanKe: 2,
    topik: 'Subnetting IP Address',
    tanggal: '19 Sep 2025',
  },
  {
    id: 'P011',
    matkul: 'Rekayasa Perangkat Lunak',
    pertemuanKe: 2,
    topik: 'Requirement Engineering',
    tanggal: '20 Sep 2025',
  },
  {
    id: 'P012',
    matkul: 'Pemrograman Mobile',
    pertemuanKe: 4,
    topik: 'Handling Lists & Data Rendering',
    tanggal: '25 Sep 2025',
  },
];

// ============================================================
// C. DATA UNTUK HALAMAN JADWAL PER HARI (SectionList)
// Dikelompokkan berdasarkan hari (title = nama hari)
// ============================================================
export const jadwalMingguan = [
  {
    title: 'Senin',
    data: [
      {
        id: 'S001',
        matkul: 'Pemrograman Mobile',
        ruang: 'Ruang A201',
        jam: '08.00 - 10.30',
      },
      {
        id: 'S002',
        matkul: 'Kecerdasan Buatan',
        ruang: 'Ruang B102',
        jam: '13.00 - 15.30',
      },
    ],
  },
  {
    title: 'Selasa',
    data: [
      {
        id: 'S003',
        matkul: 'Basis Data Lanjut',
        ruang: 'Ruang C301',
        jam: '09.00 - 11.30',
      },
      {
        id: 'S004',
        matkul: 'Jaringan Komputer',
        ruang: 'Lab Jaringan',
        jam: '13.00 - 14.40',
      },
    ],
  },
  {
    title: 'Rabu',
    data: [
      {
        id: 'S005',
        matkul: 'Rekayasa Perangkat Lunak',
        ruang: 'Ruang A301',
        jam: '10.00 - 12.30',
      },
    ],
  },
];
