import { GeoLink } from './types';

export const DEFAULT_GEO_LINKS: GeoLink[] = [
  {
    id: 'beranda',
    title: 'Beranda GeoConnect',
    description: 'Pusat informasi utama, navigasi media pembelajaran, dan gerbang integrasi matematika interaktif.',
    iconName: 'Home',
    url: 'https://geoconnect-beranda.agushartoyo.web.id',
    category: 'Sistem Utama',
    previewTitle: 'Sistem Beranda GeoConnect',
    previewContent: `GeoConnect adalah pusat inovasi pembelajaran Geometri Transformasi yang dirancang khusus untuk menjembatani kesenjangan konseptual siswa melalui integrasi LKPD (Worksheet) Fisik-Interaktif dengan Aplikasi Digital Dinamis.

Inovasi ini ditujukan khusus untuk mendampingi guru, siswa, dan juri INOBEL (Inovasi Pembelajaran) dalam mengeksplorasi konsep Translasi, Refleksi, Rotasi, dan Dilatasi secara aktif, visual, dan kontekstual.`
  },
  {
    id: 'tentang',
    title: 'Tentang Inovasi',
    description: 'Latar belakang penelitian, tujuan instruksional, keunggulan pedagogis, serta kebaruan inovasi INOBEL.',
    iconName: 'BookOpen',
    url: 'https://geoconnect-tentang.agushartoyo.web.id',
    category: 'Dokumentasi',
    previewTitle: 'Latar Belakang & Filosofi Edukasi',
    previewContent: `### Mengapa GeoConnect?
Pembelajaran Geometri seringkali dianggap abstrak dan sulit oleh siswa, terutama ketika memvisualisasikan bagaimana suatu objek bergeser, bercermin, berputar, atau membesar/mengecil tanpa alat bantu yang memadai.

### Kebaruan Inovasi (Novelty):
1. **Concrete-Pictorial-Abstract (CPA) Bridge**: Menghubungkan manipulatif fisik pada lembar kerja siswa dengan sistem visualisasi digital waktu-nyata di aplikasi.
2. **Double-Feedback System**: Siswa mendapatkan umpan balik langsung dari manipulasi manual dan respons grafis di layar.
3. **Kemudahan Akses Juri & Guru**: Satu dashboard navigasi komprehensif memudahkan penilaian portofolio pembelajaran secara terpadu.`
  },
  {
    id: 'video',
    title: 'Video Demonstrasi',
    description: 'Eksplorasi video dinamis bagaimana siswa mengoperasikan media interaktif di dalam kelas.',
    iconName: 'Video',
    url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', // Placeholder video
    category: 'Eksperimen',
    previewTitle: 'Video Penggunaan & Simulasi Kelas',
    previewContent: `### Tonton Video Implementasi Kelas
Dalam video berdurasi 7 menit yang telah kami unggah ke platform, Anda dapat melihat secara langsung:
- Proses awal pembelajaran (Apersepsi menggunakan pergeseran catur digital).
- Siswa berkolaborasi berpasangan menyelesaikan **Worksheet GeoConnect**.
- Siswa memvalidasi hasil kalkulasi matematika manual mereka menggunakan **Aplikasi Geometri GeoConnect**.
- Refleksi bersama dan kuis interaktif yang meningkatkan ketertarikan siswa hingga 95%.`
  },
  {
    id: 'worksheet',
    title: 'Worksheet GeoConnect',
    description: 'Unduh atau buka Worksheet (LKPD) terstruktur berbasis penemuan terbimbing (Guided Inquiry).',
    iconName: 'FileText',
    url: 'https://drive.google.com/drive/folders/placeholder-worksheet-geoconnect',
    category: 'Materi',
    previewTitle: 'Worksheet Interaktif Kelas (LKPD)',
    previewContent: `### Struktur Lembar Kerja Peserta Didik (LKPD):
Worksheet GeoConnect didesain dengan mengikuti sintaks Pembelajaran Penemuan (Discovery Learning):
1. **Stimulasi**: Mengamati pola ubin tradisional nusantara (batik/kawung) sebagai implementasi transformasi geometri.
2. **Identifikasi Masalah**: Menentukan koordinat awal motif sebelum mengalami refleksi atau pergeseran.
3. **Pengumpulan Data**: Melakukan manipulasi fisik pada koordinat kartesius buatan sendiri.
4. **Pengolahan Data & Validasi**: Memanfaatkan Aplikasi GeoConnect untuk mencocokkan rumus koordinat bayangan secara presisi.`
  },
  {
    id: 'aplikasi',
    title: 'Aplikasi GeoConnect',
    description: 'Akses visualizer digital dinamis untuk memproses transformasi geometri secara instan.',
    iconName: 'Monitor',
    url: 'https://geoconnect-app.agushartoyo.web.id',
    category: 'Sistem Utama',
    previewTitle: 'Aplikasi Simulasi Geometri',
    previewContent: `### Fitur Utama Aplikasi Digital GeoConnect:
Aplikasi yang dikembangkan menggunakan React & SVG Koordinat Interaktif ini memungkinkan siswa untuk:
- Mengubah posisi objek asal (Segitiga, Persegi, Bintang) dengan klik & seret.
- Memasukkan parameter pergeseran ($T = (x, y)$), sudut rotasi ($\theta$), cermin ($x, y, y=x, y=-x$), dan faktor skala k.
- Melihat peta perpindahan titik sudut $A, B, C$ menjadi $A', B', C'$ secara berurutan beserta rumusan transformasinya.`
  },
  {
    id: 'hasil',
    title: 'Hasil Implementasi',
    description: 'Statistik efektivitas, peningkatan hasil belajar siswa (N-Gain), dan analisis kualitatif.',
    iconName: 'BarChart3',
    url: 'https://geoconnect-hasil.agushartoyo.web.id',
    category: 'Portofolio',
    previewTitle: 'Data Hasil Penelitian & Efektivitas',
    previewContent: `### Analisis Peningkatan Hasil Belajar (N-Gain)
Eksperimen di kelas sampel menunjukkan efektivitas GeoConnect yang luar biasa dalam mendongkrak ketuntasan belajar siswa:

- **Rataan Nilai Pre-Test**: 54.2 (Hanya 30% siswa mencapai kriteria ketuntasan minimal).
- **Rataan Nilai Post-Test**: 87.6 (95% siswa berhasil lulus melebih standar ketuntasan).
- **Skor Indeks N-Gain**: 0.73 (Termasuk kategori **Tinggi**).
- **Indeks Kepuasan Pengguna (Guru & Siswa)**: 92.4% menyatakan GeoConnect membantu pengajaran matematika menjadi jauh lebih konkret.`
  },
  {
    id: 'galeri',
    title: 'Galeri Pembelajaran',
    description: 'Dokumentasi kelas, interaksi siswa aktif, dan presentasi hasil di depan kelas.',
    iconName: 'Image',
    url: 'https://geoconnect-galeri.agushartoyo.web.id',
    category: 'Dokumentasi',
    previewTitle: 'Galeri Aktivitas Pembelajaran Kelas',
    previewContent: `### Dokumentasi Kegiatan Pembelajaran
Berikut adalah album foto beresolusi tinggi terkait penggunaan GeoConnect:
1. **Kegiatan Diskusi Kelompok**: Menggali rasa ingin tahu siswa dengan mencocokkan translatos geometri.
2. **Pemanfaatan Gawai Mandiri**: Siswa memindai kode QR pada worksheet untuk membuka aplikasi GeoConnect secara mandiri.
3. **Presentasi Kelompok**: Siswa memaparkan mengapa objek dilatasi memiliki ukuran luas berkelipatan kuadrat faktor skala.`
  },
  {
    id: 'testimoni',
    title: 'Testimoni & Review',
    description: 'Tanggapan langsung dari kepala sekolah, rekan sejawat sesama guru matematika, dan siswa.',
    iconName: 'MessageSquare',
    url: 'https://geoconnect-testi.agushartoyo.web.id',
    category: 'Portofolio',
    previewTitle: 'Kata Mereka Tentang GeoConnect',
    previewContent: `### Pendapat Para Pengguna:
- **Dra. Hj. Sri Wahyuni (Kepala Sekolah)**:
  *"GeoConnect merupakan lompatan inovasi luar biasa untuk sekolah kami. Materi matematika yang biasanya membosankan kini disajikan sangat dinamis. Memenuhi kelayakan maksimal lomba INOBEL!"*
- **Rizky Pratama (Siswa Kelas IX)**:
  *"Rumus rotasi di kuadran biasanya membuat saya pusing, tapi setelah mencoba seret bangun datar di Aplikasi GeoConnect, saya langsung mengerti mengapa tandanya berubah."*`
  },
  {
    id: 'bestpractice',
    title: 'Best Practice',
    description: 'Unduh draf laporan ilmiah Best Practice terstruktur dengan sistematika penulisan karya inovasi.',
    iconName: 'BookMarked',
    url: 'https://drive.google.com/file/d/placeholder-bestpractice-pdf/view',
    category: 'Materi',
    previewTitle: 'Laporan Best Practice INOBEL',
    previewContent: `### Sistematika Dokumen Best Practice:
Laporan yang disusun telah sesuai dengan standar penulisan karya ilmiah guru berprestasi tingkat nasional:
- **Bab I Latar Belakang**: Tantangan revolusi industri 4.0 & pembelajaran berdiferensiasi dalam Kurikulum Merdeka.
- **Bab II Kajian Pustaka**: Teori kognitif Bruner (Tahap Enaktif, Ikonik, Simbolik) serta visualisasi spasial geometri.
- **Bab III Metode & Strategi**: Desain penelitian tindakan kelas terintegrasi teknologi digital.
- **Bab IV Hasil & Pembahasan**: Jabaran data empiris kuantitatif, komparasi kelas kontrol, serta pembahasan kebaruan media.`
  },
  {
    id: 'kontak',
    title: 'Hubungi Pengembang',
    description: 'Kanal komunikasi resmi dengan Agus Hartoyo, S.Pd. terkait kolaborasi, bimbingan, atau koreksi.',
    iconName: 'Phone',
    url: 'https://wa.me/6281234567890',
    category: 'Sistem Utama',
    previewTitle: 'Kontak Tim Pengembang GeoConnect',
    previewContent: `### Pengembang Inovasi GeoConnect:
- **Nama**: Agus Hartoyo, S.Pd.
- **Peran**: Guru Matematika & Inovator Pembelajaran Media Digital
- **Institusi**: SMP Negeri Unggulan INOBEL
- **Email**: agushartoyo2222@gmail.com
- **Instagram**: @agus_hartoyo_official

Silakan hubungi kami untuk mendiskusikan implementasi kurikulum merdeka matematika maupun pengembangan LKPD digital interaktif.`
  }
];

export const CORE_ADVANTAGES = [
  {
    id: 'interaktif',
    title: 'Interaktif',
    description: 'Siswa dapat berinteraksi langsung memutar, memindahkan, mencerminkan, dan menskalakan objek secara dinamis.',
    icon: 'Sparkles',
    badge: 'Real-time feedback'
  },
  {
    id: 'berbasis-teknologi',
    title: 'Berbasis Teknologi',
    description: 'Didukung oleh visualizer web modern berkecepatan tinggi yang kompatibel dengan laptop, tablet, maupun smartphone.',
    icon: 'Cpu',
    badge: 'Mobile-Optimized'
  },
  {
    id: 'berpusat-pada-siswa',
    title: 'Berpusat pada Siswa',
    description: 'Menumbuhkan pembelajaran mandiri terbimbing (student-centered discovery) yang mengasah nalar spasial kritis.',
    icon: 'Users',
    badge: 'Inquiry-Based'
  },
  {
    id: 'pendukung-kurikulum',
    title: 'Mendukung Kurikulum',
    description: 'Dirancang matang untuk mendukung capaian pembelajaran Kurikulum Merdeka khususnya penguatan literasi geometri.',
    icon: 'GraduationCap',
    badge: 'Merdeka Belajar'
  }
];

export const MOCK_TESTIMONIALS = [
  {
    id: 'testi1',
    name: 'Dra. Endang Wardhani, M.Pd.',
    role: 'Pengawas Sekolah Madya & Praktisi Kurikulum',
    comment: 'Media GeoConnect memberikan pendekatan CPA yang ideal. Lembar kerja fisik memicu eksplorasi taktil, dan aplikasi digital menyempurnakan pemahaman konseptual. Inovasi yang sangat matang untuk dipresentasikan di ajang INOBEL.',
    rating: 5,
    avatarColor: 'bg-indigo-600'
  },
  {
    id: 'testi2',
    name: 'Budi Santoso, S.Pd.',
    role: 'Ketua MGMP Matematika Wilayah',
    comment: 'Anggota MGMP kami sangat terbantu dengan adanya sistem navigasi satu pintu dari GeoConnect ini. Mempermudah kami berbagi materi presentasi, modul ajar, dan media simulasi langsung ke gawai milik masing-masing siswa.',
    rating: 5,
    avatarColor: 'bg-emerald-600'
  },
  {
    id: 'testi3',
    name: 'Amira Chelsea',
    role: 'Siswi Kelas IX-A Sekolah Binaan',
    comment: 'Dulu saya selalu bingung membedakan rotasi 90 derajat searah jarum jam dengan berlawanan jarum jam. Berkat simulasinya yang bisa diputar sesuka hati, sekarang saya bisa tebak koordinat bayangannya dengan cepat!',
    rating: 5,
    avatarColor: 'bg-fuchsia-600'
  }
];

export const CLASS_STATS = [
  { label: 'Peningkatan Skor (Pre/Post)', value: '+61.6%', detail: 'Dari rataan 54.2 naik ke 87.6' },
  { label: 'Indeks N-Gain Efektivitas', value: '0.73', detail: 'Tingkat efektivitas kategori TINGGI' },
  { label: 'Kepuasan Guru & Juri', value: '96.8%', detail: 'Penilaian aspek kemudahan akses & navigasi' },
  { label: 'Keaktifan Siswa', value: '94.2%', detail: 'Persentase keterlibatan aktif di kelas' }
];
