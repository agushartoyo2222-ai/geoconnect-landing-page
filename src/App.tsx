import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home, BookOpen, Video, FileText, Monitor, BarChart3, Image, MessageSquare, BookMarked, Phone,
  Sparkles, Cpu, Users, GraduationCap, ArrowUpRight, Play, ExternalLink, Settings,
  Mail, Youtube, Instagram, Award, CheckCircle2, ChevronRight, X, Compass, Globe
} from 'lucide-react';

import { GeoLink } from './types';
import { 
  DEFAULT_GEO_LINKS, 
  CORE_ADVANTAGES, 
  MOCK_TESTIMONIALS, 
  CLASS_STATS 
} from './data';
import GeometryPlayground from './components/GeometryPlayground';
import LinkEditor from './components/LinkEditor';

function DynamicLucideIcon({ name, className }: { name: string; className?: string }) {
  switch (name) {
    case 'Home': return <Home className={className} />;
    case 'BookOpen': return <BookOpen className={className} />;
    case 'Video': return <Video className={className} />;
    case 'FileText': return <FileText className={className} />;
    case 'Monitor': return <Monitor className={className} />;
    case 'BarChart3': return <BarChart3 className={className} />;
    case 'Image': return <Image className={className} />;
    case 'MessageSquare': return <MessageSquare className={className} />;
    case 'BookMarked': return <BookMarked className={className} />;
    case 'Phone': return <Phone className={className} />;
    case 'Sparkles': return <Sparkles className={className} />;
    case 'Cpu': return <Cpu className={className} />;
    case 'Users': return <Users className={className} />;
    case 'GraduationCap': return <GraduationCap className={className} />;
    default: return <Compass className={className} />;
  }
}

export default function App() {
  const [links, setLinks] = useState<GeoLink[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [modalLink, setModalLink] = useState<GeoLink | null>(null);
  const [showConfig, setShowConfig] = useState(false);

  // Load links from LocalStorage or Fallback to DEFAULT
  useEffect(() => {
    const cached = localStorage.getItem('geoconnect_links');
    if (cached) {
      try {
        setLinks(JSON.parse(cached));
      } catch (e) {
        setLinks(DEFAULT_GEO_LINKS);
      }
    } else {
      setLinks(DEFAULT_GEO_LINKS);
    }
  }, []);

  const handleUpdateLinks = (updated: GeoLink[]) => {
    setLinks(updated);
    localStorage.setItem('geoconnect_links', JSON.stringify(updated));
  };

  const handleResetLinks = () => {
    setLinks(DEFAULT_GEO_LINKS);
    localStorage.removeItem('geoconnect_links');
  };

  // Extract unique categories for filter
  const categories = ['Semua', 'Sistem Utama', 'Materi', 'Eksperimen', 'Dokumentasi', 'Portofolio'];

  const filteredLinks = links.filter(link => {
    if (selectedCategory === 'Semua') return true;
    return link.category === selectedCategory;
  });

  const handleScrollToId = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen text-slate-100 font-sans mesh-bg relative selection:bg-indigo-500 selection:text-white">
      
      {/* Absolute Geometric floating canvas decorations */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-20">
        {/* Dynamic triangle outlines */}
        <svg className="absolute top-[15%] left-[5%] w-64 h-64 text-indigo-500 animate-pulse" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <polygon points="50,15 90,85 10,85" />
          <line x1="50" y1="15" x2="50" y2="85" strokeDasharray="2,2" stroke="currentColor"/>
        </svg>
        <svg className="absolute top-[45%] right-[-5%] w-80 h-80 text-purple-500" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <circle cx="50" cy="50" r="40" />
          <line x1="10" y1="50" x2="90" y2="50" />
          <line x1="50" y1="10" x2="50" y2="90" />
        </svg>
        <svg className="absolute bottom-[10%] left-[-2%] w-72 h-72 text-blue-500" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="0.5">
          <rect x="25" y="25" width="50" height="50" />
          <line x1="25" y1="25" x2="75" y2="75" strokeDasharray="3,3" />
        </svg>
      </div>

      {/* Modern Fixed Navbar */}
      <nav className="sticky top-0 z-40 bg-slate-950/70 border-b border-white/5 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30 border border-indigo-400/20">
              <Compass className="w-5 h-5 text-white animate-spin-slow" />
            </div>
            <div>
              <span className="font-extrabold text-white text-lg tracking-tight block">GeoConnect</span>
              <span className="text-[10px] text-indigo-400 font-bold uppercase tracking-wider block">Inovasi INOBEL 2026</span>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-300">
            <button onClick={() => handleScrollToId('beranda')} className="hover:text-blue-400 transition cursor-pointer">Hero</button>
            <button onClick={() => handleScrollToId('playground')} className="hover:text-blue-400 transition cursor-pointer">Eksplorasi</button>
            <button onClick={() => handleScrollToId('keunggulan')} className="hover:text-blue-400 transition cursor-pointer">Keunggulan</button>
            <button onClick={() => handleScrollToId('navigasi')} className="hover:text-blue-400 transition cursor-pointer">Tautan Media</button>
            <button onClick={() => handleScrollToId('testimoni')} className="hover:text-blue-400 transition cursor-pointer">Testimoni</button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowConfig(!showConfig)}
              className="px-3.5 py-1.5 rounded-lg border border-slate-800 bg-slate-950 text-xs font-semibold text-indigo-300 hover:text-white hover:border-indigo-800 transition flex items-center gap-1.5 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5 animate-spin" /> Admin URL
            </button>
          </div>
        </div>
      </nav>

      {/* HEADER / HERO SECTION */}
      <header id="beranda" className="relative pt-10 pb-16 sm:py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Hero Descriptions */}
            <div className="lg:col-span-7 text-left space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 p-1 bg-indigo-500/10 text-indigo-300 rounded-full border border-indigo-500/20 text-xs font-semibold">
                <Award className="w-4 h-4 text-amber-400 shrink-0" />
                <span>Media Pembelajaran Maslahat Terbaik — Finalis INOBEL 2026</span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-white leading-tight">
                Remix <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-300 to-fuchsia-400">GeoConnect</span>
              </h1>

              <h2 className="text-lg sm:text-2xl font-semibold text-slate-200 leading-normal">
                Transformasi Pembelajaran Geometri melalui Worksheet Interaktif dan Aplikasi Digital
              </h2>

              <p className="text-base text-slate-400 leading-relaxed max-w-2xl">
                GeoConnect merupakan inovasi pembelajaran matematika terpadu yang mengintegrasikan LKPD kertas terstruktur dengan visualisai media digital dinamis. Membantu murid memahami teori translasi, refleksi, rotasi, dan dilatasi secara interaktif, bermakna, dan kontekstual.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  onClick={() => handleScrollToId('playground')}
                  className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold text-sm shadow-xl shadow-indigo-600/20 cursor-pointer flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                >
                  <Play className="w-4 h-4 text-white fill-white" /> Mulai Eksplorasi
                </button>
                <button
                  onClick={() => handleScrollToId('navigasi')}
                  className="px-6 py-3 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 hover:text-white hover:bg-slate-800/80 font-bold text-sm cursor-pointer flex items-center gap-2 hover:scale-105 active:scale-95 transition-all"
                >
                  Lihat Inovasi <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>

              {/* Badges pointing context */}
              <div className="pt-6 border-t border-slate-800/60 grid grid-cols-3 gap-4">
                <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
                  <div className="text-2xl font-extrabold text-blue-400">Interactive</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">CPA Approach</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
                  <div className="text-2xl font-extrabold text-indigo-400">Inobel</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Kategori Kreatif</div>
                </div>
                <div className="p-3 rounded-xl bg-slate-950/40 border border-slate-800/60">
                  <div className="text-2xl font-extrabold text-fuchsia-400">Merdeka</div>
                  <div className="text-[10px] text-slate-400 uppercase font-bold tracking-wider font-sans">Kurikulum Resmi</div>
                </div>
              </div>
            </div>

            {/* Hero Quick Dynamic Visualization Widget */}
            <div className="lg:col-span-5 relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-fuchsia-500 rounded-3xl blur-3xl opacity-10"></div>
              
              <div className="relative p-6 rounded-3xl bg-slate-900/45 border border-slate-800/80 backdrop-blur-md shadow-2xl">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold text-slate-400 tracking-wider uppercase">Fokus Visualisasi Spasial</span>
                  <span className="px-2 py-0.5 rounded bg-fuchsia-500/10 border border-fuchsia-500/20 text-[10px] text-fuchsia-300 font-semibold">Tipe Refleksi</span>
                </div>
                
                {/* Embedded Math Vector representation illustration */}
                <div className="h-44 rounded-xl bg-slate-950 flex items-center justify-center p-4 relative overflow-hidden border border-slate-900">
                  <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px]"></div>
                  
                  {/* Cartesian Axis line */}
                  <div className="absolute w-full h-px bg-slate-800"></div>
                  <div className="absolute h-full w-px bg-slate-800"></div>

                  <svg viewBox="0 0 100 100" className="w-32 h-32 relative z-10 overflow-visible">
                    {/* Triangle P */}
                    <polygon points="10,10 40,10 25,35" fill="none" stroke="#2563eb" strokeWidth="2" strokeDasharray="3,0"/>
                    <text x="25" y="8" fill="#60a5fa" fontSize="9" fontWeight="bold">P (Asal)</text>

                    {/* Reflection axis vector line */}
                    <line x1="-20" y1="50" x2="120" y2="50" stroke="#f43f5e" strokeWidth="1" strokeDasharray="4,2"/>
                    <text x="70" y="45" fill="#f43f5e" fontSize="7" fontFamily="monospace">Cermin Sumbu X</text>

                    {/* Reflected Triangle P' */}
                    <polygon points="10,90 40,90 25,65" fill="none" stroke="#db2777" strokeWidth="2" />
                    <text x="25" y="100" fill="#f472b6" fontSize="9" fontWeight="bold">P' (Bayangan)</text>

                    {/* Vector mapping path */}
                    <line x1="25" y1="35" x2="25" y2="65" stroke="rgba(168, 85, 247, 0.4)" strokeWidth="1" strokeDasharray="2,2"/>
                  </svg>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="text-xs text-slate-300">
                    Siswa tidak hanya menghafal rumus abstrak seperti <code className="font-mono text-indigo-300 bg-slate-950 px-1.5 py-0.5 rounded">(x, -y)</code>, melainkan melihat cerminan koordinat spasial secara mekanis.
                  </div>
                  <div className="text-xs font-semibold text-indigo-400">
                    🔑 "Geometri menjadi nyata dan masuk akal."
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* ADMIN CONSOLE DRAWED WITH CONDITIONAL STATE */}
      <AnimatePresence>
        {showConfig && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12"
          >
            <LinkEditor 
              links={links} 
              onSave={handleUpdateLinks} 
              onReset={handleResetLinks} 
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* CORE EXPERIENCE: GEOMETRIC INTERACTIVE PLAYGROUND */}
      <section id="playground" className="py-16 bg-slate-950/40 border-y border-white/5 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
            <span className="px-3 py-1 rounded bg-indigo-500/10 text-indigo-400 text-xs font-bold uppercase tracking-widest border border-indigo-500/20">
              Uji Coba Media Pembelajaran
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Simulator Transformasi Geometri
            </h2>
            <p className="text-sm text-slate-400">
              Berikut adalah representasi modul digital utama dari GeoConnect. Pilih salah satu bangun ruang penunjuk, pilih model transformasi dan modifikasi parameter slider di bawah ini.
            </p>
          </div>

          <GeometryPlayground />
        </div>
      </section>

      {/* SECTION KEUNGGULAN (4 Core Cards) */}
      <section id="keunggulan" className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="px-3 py-1 rounded bg-blue-500/10 text-blue-400 text-xs font-bold uppercase tracking-widest border border-blue-500/15">
              Nilai Pedagogis
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Mengapa Memilih Inovasi GeoConnect?
            </h2>
            <p className="text-sm text-slate-400">
              Dirancang khusus untuk menghalau rasa bosan siswa dan mereduksi kecemasan belajar matematika (math anxiety).
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_ADVANTAGES.map((card, idx) => (
              <div 
                key={card.id}
                className="p-6 rounded-2xl bg-slate-900/50 border border-slate-800/85 hover:border-indigo-500/40 hover:bg-slate-900/80 transition-all duration-300 group flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-tr from-blue-600/10 to-indigo-600/10 flex items-center justify-center border border-indigo-500/20 group-hover:from-blue-600/20 group-hover:to-indigo-600/20 transition-all">
                    {card.icon === 'Sparkles' && <Sparkles className="w-6 h-6 text-blue-400" />}
                    {card.icon === 'Cpu' && <Cpu className="w-6 h-6 text-indigo-400" />}
                    {card.icon === 'Users' && <Users className="w-6 h-6 text-fuchsia-400" />}
                    {card.icon === 'GraduationCap' && <GraduationCap className="w-6 h-6 text-emerald-400" />}
                  </div>
                  <div className="space-y-1.5">
                    <h3 className="font-bold text-white text-lg">{card.title}</h3>
                    <p className="text-slate-400 text-xs leading-relaxed">{card.description}</p>
                  </div>
                </div>
                <div className="pt-4 mt-4 border-t border-slate-800/50 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase text-slate-400 group-hover:text-indigo-400 transition-colors">
                    {card.badge}
                  </span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                </div>
              </div>
            ))}
          </div>

          {/* Core Quantifiable Results / Success Indicators Grid */}
          <div className="mt-16 bg-slate-900/30 rounded-3xl p-6 sm:p-8 border border-white/5 grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            {CLASS_STATS.map((stat, idx) => (
              <div key={idx} className="space-y-1.5 text-center sm:text-left border-r last:border-none border-slate-800/60 pr-2 pb-4 sm:pb-0">
                <div className="text-sm font-semibold text-slate-400">{stat.label}</div>
                <div className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-300">
                  {stat.value}
                </div>
                <div className="text-[10px] text-slate-500 italic font-mono">{stat.detail}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* THE 10-LINK HUB INTERACTIVE DIRECTORY & PROFESSIONAL LINKTREE REPLACEMENT */}
      <section id="navigasi" className="py-20 bg-slate-950/50 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="space-y-3">
              <span className="px-3 py-1 rounded bg-fuchsia-500/10 text-fuchsia-400 text-xs font-bold uppercase tracking-widest border border-fuchsia-500/15">
                Katalog Sumber Daya Pembelajaran
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                GeoConnect Portofolio Hub
              </h2>
              <p className="text-sm text-slate-400 max-w-2xl">
                Navigasi komprehensif satu pintu sebagai pengganti Linktree premium. Telusuri, unduh rujukan Best Practice, buka video tutorial, atau jalankan aplikasi interaktif di bawah ini.
              </p>
            </div>

            {/* Quick action adjust links trigger */}
            <button
              onClick={() => {
                setShowConfig(true);
                handleScrollToId('beranda');
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-[11px] font-bold text-slate-300 rounded-xl transition flex items-center gap-1.5 cursor-pointer self-start md:self-end"
            >
              <Settings className="w-3.5 h-3.5" /> Sesuaikan Link Portofolio
            </button>
          </div>

          {/* Filtering Categories Bar */}
          <div className="flex flex-wrap items-center gap-1.5 pb-6 mb-8 border-b border-white/5 overflow-x-auto">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-semibold rounded-xl transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-indigo-600/10'
                    : 'bg-slate-905 bg-slate-900/40 hover:bg-slate-900 border border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Cards Bento Grid list */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredLinks.map((link, index) => {
              // Real computed idx from parent array
              const originalIdx = links.findIndex(l => l.id === link.id);
              return (
                <div 
                  key={link.id}
                  className="rounded-3xl p-5 bg-gradient-to-b from-slate-900/80 to-slate-900/30 border border-slate-800/80 hover:border-indigo-500/40 hover:shadow-indigo-950/20 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="p-3 rounded-2xl bg-indigo-505 bg-slate-950 border border-slate-800 text-indigo-400 group-hover:text-white group-hover:bg-indigo-600 transition-all">
                        <DynamicLucideIcon name={link.iconName} className="w-5 h-5" />
                      </div>
                      <span className="text-[10px] uppercase font-mono tracking-wider px-2 py-0.5 rounded bg-slate-950 text-slate-400 border border-slate-900">
                        {link.category}
                      </span>
                    </div>

                    <div className="space-y-2">
                      <h3 className="font-bold text-white text-lg group-hover:text-indigo-300 transition-colors">
                        {index + 1}. {link.title}
                      </h3>
                      <p className="text-slate-400 text-xs leading-relaxed min-h-[3.5rem]">
                        {link.description}
                      </p>
                    </div>
                  </div>

                  {/* Operational actions: Open direct or look at modal previews */}
                  <div className="pt-4 mt-4 border-t border-slate-800/50 flex flex-wrap gap-2 items-center justify-between">
                    <button
                      onClick={() => setModalLink(link)}
                      className="px-3.5 py-1.5 text-[11px] font-bold text-indigo-400 hover:text-white transition flex items-center gap-1 cursor-pointer bg-slate-950/30 rounded-lg hover:bg-slate-950/50"
                    >
                      📖 Pratinjau Cepat
                    </button>
                    
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 text-[11px] bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition-all flex items-center gap-1 shadow-md shadow-blue-900/20"
                    >
                      Buka Tautan <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {/* empty state if none matched */}
          {filteredLinks.length === 0 && (
            <div className="text-center py-12 bg-slate-950/30 rounded-3xl border border-slate-805 border-dashed border-slate-800">
              <p className="text-sm text-slate-500">Tidak ada tautan pada kategori ini.</p>
            </div>
          )}

        </div>
      </section>

      {/* TESTIMONY SECTION */}
      <section id="testimoni" className="py-20 border-t border-slate-900 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
            <span className="px-3 py-1 rounded bg-emerald-500/10 text-emerald-400 text-xs font-bold uppercase tracking-widest border border-emerald-500/15">
              Refleksi & Feedback
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
              Tanggapan Para Pengguna
            </h2>
            <p className="text-sm text-slate-400">
              Upan balik autentik dari rekan pendidik, siswa, kepala sekolah, serta pengamat kurikulum pasca-uji coba GeoConnect.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {MOCK_TESTIMONIALS.map(testi => (
              <div 
                key={testi.id}
                className="p-6 rounded-2xl bg-slate-900/35 border border-slate-800/70 hover:border-slate-700/80 transition-all flex flex-col justify-between"
              >
                <div className="space-y-4">
                  {/* custom five stars */}
                  <div className="flex gap-1 text-amber-500">
                    {Array.from({ length: testi.rating }).map((_, i) => (
                      <span key={i}>★</span>
                    ))}
                  </div>
                  <p className="text-slate-300 text-xs italic leading-relaxed">
                    "{testi.comment}"
                  </p>
                </div>

                <div className="pt-4 mt-6 border-t border-slate-800/50 flex items-center gap-3">
                  <div className={`w-9 h-9 rounded-full ${testi.avatarColor} flex items-center justify-center text-xs font-bold text-white shrink-0`}>
                    {testi.name[0]}
                  </div>
                  <div>
                    <h4 className="font-bold text-white text-xs">{testi.name}</h4>
                    <p className="text-[10px] text-slate-500">{testi.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPACT DETAILED POPUP MODAL (For Quick Previews of worksheets, practices, or about) */}
      <AnimatePresence>
        {modalLink && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="w-full max-w-2xl bg-slate-900/95 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto"
            >
              {/* Close Button */}
              <button
                onClick={() => setModalLink(null)}
                className="absolute top-4 right-4 p-2 rounded-xl bg-slate-850 hover:bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <div className="p-3 rounded-2xl bg-indigo-600 text-white shrink-0">
                    <DynamicLucideIcon name={modalLink.iconName} className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest block">
                      PROFIL PRATINJAU • {modalLink.category}
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {modalLink.previewTitle}
                    </h3>
                  </div>
                </div>

                {/* Substantive Description Body */}
                <div className="text-slate-300 text-sm leading-relaxed space-y-4 font-normal whitespace-pre-line bg-slate-950/60 p-5 rounded-2xl border border-slate-800/80">
                  {modalLink.previewContent}
                </div>

                {/* Prompt instructions for real site links */}
                <div className="flex items-center justify-between gap-4 pt-2 flex-wrap sm:flex-nowrap">
                  <div className="text-slate-400 text-xs">
                    Tautan Utama Resmi:{' '}
                    <code className="text-indigo-300 font-mono text-[11px] block sm:inline bg-slate-950 px-1 py-0.5 rounded break-all">
                      {modalLink.url}
                    </code>
                  </div>
                  
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => setModalLink(null)}
                      className="px-4 py-2 border border-slate-800 hover:bg-slate-850 text-slate-300 hover:text-white font-semibold rounded-xl text-xs cursor-pointer transition"
                    >
                      Tutup
                    </button>
                    <a
                      href={modalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-bold rounded-xl text-xs shadow-md shadow-indigo-600/10 flex items-center gap-1"
                    >
                      Buka Tautan Utama <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FOOTER SECTION */}
      <footer className="mt-12 bg-slate-950 border-t border-white/5 py-12 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none opacity-5 bg-[radial-gradient(#ffffff03_1px,transparent_1px)] [background-size:24px_24px]"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Branding col */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center">
                  <Compass className="w-4 h-4 text-white" />
                </div>
                <span className="font-extrabold text-white text-base tracking-tight">GeoConnect</span>
              </div>
              <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
                Pusat informasi dan portal navigasi terpadu media pembelajaran geometri transformasi interaktif. Didatangkan khusus untuk Guru, Siswa, dan Dewan Juri INOBEL 2026.
              </p>
              <div className="text-xs text-slate-500 font-mono italic">
                “Connecting Geometry with Meaningful Learning”
              </div>
            </div>

            {/* Inobel Quick category links col */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Sumber Informasi</h4>
              <ul className="space-y-1.5 text-xs text-slate-400">
                <li><button onClick={() => handleScrollToId('beranda')} className="hover:text-white transition">Halaman Awal</button></li>
                <li><button onClick={() => handleScrollToId('playground')} className="hover:text-white transition">Alat Peraga Interaktif</button></li>
                <li><button onClick={() => handleScrollToId('navigasi')} className="hover:text-white transition">Sistem Berkas & Linktree</button></li>
                <li><button onClick={() => handleScrollToId('testimoni')} className="hover:text-white transition">Tanggapan Alumni</button></li>
              </ul>
            </div>

            {/* Developer credentials contacts info */}
            <div className="md:col-span-4 space-y-3">
              <h4 className="font-semibold text-white text-xs uppercase tracking-wider">Tim Pengembang INOBEL</h4>
              <p className="text-xs font-semibold text-slate-300">Agus Hartoyo, S.Pd.</p>
              <p className="text-xs text-slate-400">Guru Matematika & Desainer Kurikulum Media Pembelajaran</p>

              {/* Social links row */}
              <div className="flex items-center gap-3 pt-2">
                <a 
                  href="https://geoconnect-beranda.agushartoyo.web.id" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-400 hover:text-white flex items-center justify-center transition"
                  title="Website Resmi"
                >
                  <Globe className="w-4 h-4" />
                </a>
                <a 
                  href="https://youtube.com/@agus_hartoyo_official" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-400 hover:text-white flex items-center justify-center transition"
                  title="YouTube"
                >
                  <Youtube className="w-4 h-4" />
                </a>
                <a 
                  href="https://instagram.com/agus_hartoyo_official" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-400 hover:text-white flex items-center justify-center transition"
                  title="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a 
                  href="mailto:agushartoyo2222@gmail.com" 
                  className="w-8 h-8 rounded-lg bg-slate-900 border border-slate-800 hover:border-indigo-500 text-slate-400 hover:text-white flex items-center justify-center transition"
                  title="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>

          </div>

          <div className="mt-8 pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-[11px] text-slate-500">
              GeoConnect © 2026 • Dirakit dengan presisi untuk Kompetisi INOBEL Nasional.
            </span>
            <span className="text-[11px] font-mono text-slate-600">
              Made with React & Tailwind CSS • 100% Client-Side Persistence
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
