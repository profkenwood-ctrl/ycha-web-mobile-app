import { useState, useEffect } from 'react';
import { 
  Heart, Menu, GraduationCap, Home, Utensils, Stethoscope, AlertTriangle,
  FileText, MapPin, Mail, ArrowRight, CheckCircle2, TrendingUp,
  Download, Shield, Globe, Wallet, Smartphone, Wifi, MapPinned
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { toast } from 'sonner';

// Types
interface Program {
  id: number;
  title: string;
  category: string;
  description: string;
  image: string;
  icon: React.ReactNode;
  priority: string;
}

// Programs data
const programs: Program[] = [
  {
    id: 1,
    title: 'Bantuan Pengobatan',
    category: 'Kesehatan',
    description: 'Bantuan pengobatan pasien tidak mampu (BPJS & Non-BPJS) di seluruh NTT dan Papua.',
    image: '/program-health.jpg',
    icon: <Stethoscope className="w-6 h-6" />,
    priority: 'P1'
  },
  {
    id: 2,
    title: 'Makan Bergizi Gratis',
    category: 'Pendidikan',
    description: 'Program MBG untuk siswa PAUD/TK/SD/SMP/SMA/Madrasah di daerah terpencil.',
    image: '/program-food.jpg',
    icon: <Utensils className="w-6 h-6" />,
    priority: 'P1'
  },
  {
    id: 3,
    title: 'Beasiswa Pendidikan',
    category: 'Pendidikan',
    description: 'Beasiswa mahasiswa perguruan tinggi se-Indonesia dari keluarga tidak mampu.',
    image: '/program-education.jpg',
    icon: <GraduationCap className="w-6 h-6" />,
    priority: 'P1'
  },
  {
    id: 4,
    title: 'Pembangunan RTLH',
    category: 'Infrastruktur',
    description: 'Pembangunan dan renovasi rumah tidak layak huni (RTLH) tahan gempa.',
    image: '/program-housing.jpg',
    icon: <Home className="w-6 h-6" />,
    priority: 'P1'
  },
  {
    id: 5,
    title: 'Bantuan Bencana',
    category: 'Darurat',
    description: 'Bantuan sosial bencana alam dan kebakaran dengan respons cepat.',
    image: '/program-disaster.jpg',
    icon: <AlertTriangle className="w-6 h-6" />,
    priority: 'P2'
  },
];

// All 20 programs
const allPrograms = [
  { name: 'Bantuan Pengobatan Pasien Tidak Mampu', category: 'Kesehatan', priority: 'P1' },
  { name: 'Makan Bergizi Gratis (MBG) Siswa', category: 'Pendidikan', priority: 'P1' },
  { name: 'Pembangunan Sarana Sanitasi/MCK', category: 'Infrastruktur', priority: 'P1' },
  { name: 'Pemeriksaan Morfologi Darah & Suplemen', category: 'Kesehatan', priority: 'P2' },
  { name: 'Bantuan Biaya Operasional Sekolah (BOS)', category: 'Pendidikan', priority: 'P2' },
  { name: 'Beasiswa Mahasiswa Perguruan Tinggi', category: 'Pendidikan', priority: 'P2' },
  { name: 'Pembangunan Masjid/Mushola & Kapela', category: 'Keagamaan', priority: 'P2' },
  { name: 'Renovasi Gereja, Paroki, Kapela, Masjid', category: 'Keagamaan', priority: 'P2' },
  { name: 'Pembangunan/Renovasi RTLH Tahan Gempa', category: 'Infrastruktur', priority: 'P1' },
  { name: 'Bantuan Pengelolaan Panti Asuhan', category: 'Sosial', priority: 'P2' },
  { name: 'Bantuan Pengelolaan Panti Jompo/Wreda', category: 'Sosial', priority: 'P2' },
  { name: 'Santunan Anak Yatim & Dhuafa', category: 'Sosial', priority: 'P2' },
  { name: 'Pembangunan Jalan Desa', category: 'Infrastruktur', priority: 'P1' },
  { name: 'Pembangunan Saluran Irigasi Pertanian', category: 'Infrastruktur', priority: 'P2' },
  { name: 'Bantuan Sosial Bencana Alam & Kebakaran', category: 'Sosial/Darurat', priority: 'P2' },
  { name: 'Pengendalian & Konservasi Alam/Lingkungan', category: 'Lingkungan', priority: 'P3' },
  { name: 'Modal Usaha Mikro/Kecil & Bimbingan', category: 'Ekonomi', priority: 'P3' },
  { name: 'Pelatihan Sumber Daya Manusia', category: 'Pemberdayaan', priority: 'P3' },
  { name: 'Bantuan Hukum untuk Masyarakat', category: 'Hukum', priority: 'P3' },
  { name: 'Pengamanan Program melalui TNI & POLRI', category: 'Keamanan', priority: 'P2' },
];

// Transparency reports
const transparencyReports = [
  { year: '2024', type: 'Laporan Keuangan', status: 'Tersedia', size: '2.5 MB' },
  { year: '2023', type: 'Laporan Keuangan', status: 'Tersedia', size: '2.1 MB' },
  { year: '2023', type: 'Audit Eksternal', status: 'Tersedia', size: '1.8 MB' },
  { year: '2022', type: 'Laporan Keuangan', status: 'Tersedia', size: '1.9 MB' },
];

// Partners
const partners = [
  'Kementerian Sosial RI',
  'Pemerintah Provinsi NTT',
  'Pemerintah Provinsi Papua',
  'TNI Angkatan Darat',
  'POLRI',
  '60 Kabupaten/Kota',
];

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [donationAmount, setDonationAmount] = useState<number | null>(null);
  const [customAmount, setCustomAmount] = useState('');

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDonation = () => {
    const amount = donationAmount || Number(customAmount);
    if (amount && amount > 0) {
      toast.success(`Terima kasih! Anda akan berdonasi Rp ${amount.toLocaleString('id-ID')}`);
    } else {
      toast.error('Silakan pilih atau masukkan nominal donasi');
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md py-3' : 'bg-transparent py-5'
      }`}>
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex items-center justify-between">
            <a href="#home" className="flex items-center gap-3">
              <img src="/hero-heart.png" alt="Cahaya Hati Amelia" className="w-10 h-10 object-contain" />
              <div className="hidden sm:block">
                <p className="font-semibold text-sm leading-tight">Yayasan</p>
                <p className="font-bold text-sm leading-tight text-brand-red">Cahaya Hati Amelia</p>
              </div>
            </a>

            <nav className="hidden lg:flex items-center gap-8">
              {['Beranda', 'Tentang Kami', 'Program', 'Transparansi', 'Kolaborasi', 'Kontak'].map((item, i) => (
                <a key={item} href={`#${['home', 'about', 'programs', 'transparency', 'collaboration', 'contact'][i]}`} 
                   className="nav-link text-sm font-medium text-gray-700 hover:text-brand-red transition-colors">
                  {item}
                </a>
              ))}
            </nav>

            <div className="hidden lg:flex items-center gap-3">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="outline" className="border-brand-red text-brand-red hover:bg-brand-red hover:text-white">
                    <Heart className="w-4 h-4 mr-2" /> Donasi
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle className="text-center">Donasi Sekarang</DialogTitle>
                  </DialogHeader>
                  <DonationDialog 
                    donationAmount={donationAmount}
                    setDonationAmount={setDonationAmount}
                    customAmount={customAmount}
                    setCustomAmount={setCustomAmount}
                    onDonate={handleDonation}
                  />
                </DialogContent>
              </Dialog>
            </div>

            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="lg:hidden">
                <Button variant="ghost" size="icon"><Menu className="w-6 h-6" /></Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col gap-6 mt-8">
                  {['Beranda', 'Tentang Kami', 'Program', 'Transparansi', 'Kolaborasi', 'Kontak'].map((item, i) => (
                    <a key={item} href={`#${['home', 'about', 'programs', 'transparency', 'collaboration', 'contact'][i]}`}
                       className="text-lg font-medium text-gray-700 hover:text-brand-red transition-colors"
                       onClick={() => setMobileMenuOpen(false)}>
                      {item}
                    </a>
                  ))}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
        <div className="absolute inset-0 gradient-hero" />
        <div className="absolute top-20 left-10 w-64 h-64 bg-brand-red/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-brand-blue/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1 text-center lg:text-left">
              <Badge className="mb-4 bg-brand-red/10 text-brand-red hover:bg-brand-red/20">Yayasan Sosial Nirlaba</Badge>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-6 leading-tight">
                Yayasan <span className="text-brand-red">Cahaya</span> <span className="text-brand-blue">Hati</span> <span className="text-brand-green">Amelia</span>
              </h1>
              <p className="text-xl text-gray-600 mb-4 font-medium">Mewujudkan Keadilan Sosial dan Kesejahteraan Bersama</p>
              <p className="text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
                Kami berkomitmen untuk membantu masyarakat Indonesia Timur melalui berbagai program bantuan sosial, 
                pendidikan, dan infrastruktur yang berkelanjutan di 60 kabupaten NTT dan Papua.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-brand-red hover:bg-red-600 text-white" onClick={() => document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })}>
                  Lihat Program Kami <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}>
                  Hubungi Kami
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 pt-8 border-t border-gray-200">
                <div><p className="text-2xl md:text-3xl font-bold text-brand-red">20+</p><p className="text-sm text-gray-600">Program</p></div>
                <div><p className="text-2xl md:text-3xl font-bold text-brand-blue">60</p><p className="text-sm text-gray-600">Kabupaten</p></div>
                <div><p className="text-2xl md:text-3xl font-bold text-brand-green">2.5K+</p><p className="text-sm text-gray-600">Penerima</p></div>
              </div>
            </div>

            <div className="order-1 lg:order-2 flex justify-center">
              <div className="relative">
                <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 animate-pulse-slow">
                  <img src="/hero-heart.png" alt="Cahaya Hati Amelia" className="w-full h-full object-contain drop-shadow-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section id="programs" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20">Program Unggulan</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">20 Program Bantuan Sosial</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Kami menyelenggarakan berbagai program bantuan sosial yang mencakup kesehatan, pendidikan, infrastruktur, dan pemberdayaan masyarakat.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {programs.map((program) => (
              <Card key={program.id} className="program-card overflow-hidden border-0 shadow-lg">
                <div className="relative h-48 overflow-hidden">
                  <img src={program.image} alt={program.title} className="w-full h-full object-cover transition-transform duration-500 hover:scale-110" />
                  <div className="absolute top-4 left-4">
                    <Badge className={program.priority === 'P1' ? 'bg-brand-red text-white' : 'bg-brand-yellow text-gray-900'}>{program.priority}</Badge>
                  </div>
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="p-2 bg-brand-red/10 rounded-lg text-brand-red">{program.icon}</div>
                    <span className="text-sm text-gray-500">{program.category}</span>
                  </div>
                  <CardTitle className="text-xl">{program.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 text-sm mb-4">{program.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <Card className="border-0 shadow-lg">
            <CardHeader><CardTitle className="text-xl">Daftar Lengkap 20 Program</CardTitle></CardHeader>
            <CardContent>
              <ScrollArea className="h-[400px]">
                <div className="grid md:grid-cols-2 gap-4">
                  {allPrograms.map((prog, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${
                        prog.priority === 'P1' ? 'bg-brand-red text-white' : prog.priority === 'P2' ? 'bg-brand-blue text-white' : 'bg-brand-green text-white'
                      }`}>{prog.priority}</div>
                      <div>
                        <p className="font-medium text-sm">{prog.name}</p>
                        <p className="text-xs text-gray-500">{prog.category}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img src="/about-photo.jpg" alt="Tentang Cahaya Hati Amelia" className="w-full h-auto" />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-xl p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-full flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-brand-green" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">2025</p>
                    <p className="text-sm text-gray-600">Tahun Berdiri</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Badge className="mb-4 bg-brand-green/10 text-brand-green hover:bg-brand-green/20">Tentang Kami</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Tentang Cahaya Hati Amelia</h2>
              <div className="space-y-4 text-gray-600">
                <p>Yayasan Cahaya Hati Amelia adalah lembaga nirlaba yang berkomitmen untuk membantu masyarakat Indonesia Timur melalui berbagai program bantuan sosial yang berkelanjutan dan bermartabat.</p>
                <p>Berpusat di Kabupaten Kupang, Nusa Tenggara Timur, kami menjangkau seluruh 18 kabupaten/kota di NTT dan 42 kabupaten/kota di Papua, bekerja sama dengan pemerintah dari tingkat pusat hingga desa/RT/RW.</p>
              </div>

              <div className="mt-8 space-y-6">
                <div className="bg-brand-red/5 rounded-xl p-6">
                  <h3 className="font-bold text-brand-red mb-2 flex items-center gap-2"><Heart className="w-5 h-5" /> Visi</h3>
                  <p className="text-gray-700 text-sm">Terwujudnya masyarakat Indonesia Timur yang sejahtera, berdaya, dan berkeadilan melalui bantuan sosial yang berkelanjutan dan bermartabat.</p>
                </div>
                <div className="bg-brand-blue/5 rounded-xl p-6">
                  <h3 className="font-bold text-brand-blue mb-2 flex items-center gap-2"><CheckCircle2 className="w-5 h-5" /> Misi</h3>
                  <ul className="text-gray-700 text-sm space-y-2">
                    <li>• Memberikan bantuan langsung yang tepat sasaran</li>
                    <li>• Membangun sistem koordinasi yang efektif</li>
                    <li>• Mendorong transparansi dan akuntabilitas</li>
                    <li>• Memanfaatkan teknologi untuk memperluas jangkauan</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Transparency Section */}
      <section id="transparency" className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src="/transparency-photo.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/95 to-gray-900/80" />

        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-white/10 text-white hover:bg-white/20">Transparansi & Akuntabilitas</Badge>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Kami Berkomitmen untuk Transparan</h2>
              <p className="text-gray-300 mb-8">Kami menjaga kepercayaan publik dengan menyediakan laporan keuangan yang jelas dan terbuka. Setiap donasi tercatat dan dapat dipertanggungjawabkan.</p>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-green/20 rounded-full flex items-center justify-center"><FileText className="w-6 h-6 text-brand-green" /></div>
                  <div><p className="font-semibold">Laporan Keuangan Berkala</p><p className="text-sm text-gray-400">Bulanan dan Tahunan</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-blue/20 rounded-full flex items-center justify-center"><Shield className="w-6 h-6 text-brand-blue" /></div>
                  <div><p className="font-semibold">Audit Independen</p><p className="text-sm text-gray-400">Setiap tahun oleh auditor eksternal</p></div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-brand-red/20 rounded-full flex items-center justify-center"><Globe className="w-6 h-6 text-brand-red" /></div>
                  <div><p className="font-semibold">Akses Publik</p><p className="text-sm text-gray-400">Laporan tersedia untuk umum</p></div>
                </div>
              </div>
            </div>

            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardHeader>
                <CardTitle className="text-white flex items-center gap-2"><Download className="w-5 h-5" /> Laporan Tersedia</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {transparencyReports.map((report, index) => (
                    <div key={index} className="flex items-center justify-between p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer" onClick={() => toast.info(`Mengunduh ${report.type} ${report.year}`)}>
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-brand-yellow" />
                        <div>
                          <p className="font-medium">{report.type} {report.year}</p>
                          <p className="text-sm text-gray-400">{report.size} • PDF</p>
                        </div>
                      </div>
                      <Button size="sm" variant="ghost" className="text-white hover:bg-white/20"><Download className="w-4 h-4" /></Button>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Collaboration Section */}
      <section id="collaboration" className="py-20 bg-brand-gray">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <Badge className="mb-4 bg-brand-green/10 text-brand-green hover:bg-brand-green/20">Kolaborasi & Mitra</Badge>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Bersama Pemerintah dan Masyarakat</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Kami bekerja sama dengan berbagai pihak untuk memastikan bantuan tepat sasaran dan berkelanjutan.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {partners.map((partner, index) => (
              <Card key={index} className="border-0 shadow-md hover:shadow-lg transition-shadow">
                <CardContent className="flex items-center gap-4 py-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-brand-red to-brand-blue rounded-full flex items-center justify-center text-white font-bold">{partner.charAt(0)}</div>
                  <p className="font-semibold text-gray-900">{partner}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <Badge className="mb-4 bg-brand-blue/10 text-brand-blue hover:bg-brand-blue/20"><Smartphone className="w-3 h-3 mr-1" /> Aplikasi Mobile</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Akses Program di Genggaman Anda</h2>
              <p className="text-gray-600 mb-8">Unduh aplikasi Cahaya Hati Amelia untuk mengakses program bantuan, membuat laporan lapangan, dan berdonasi kapan saja, di mana saja.</p>

              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-red/10 rounded-lg flex items-center justify-center flex-shrink-0"><FileText className="w-6 h-6 text-brand-red" /></div>
                  <div><p className="font-semibold">Laporan Lapangan Real-Time</p><p className="text-sm text-gray-600">Koordinator dapat mengirim laporan dengan foto dan GPS</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0"><Wifi className="w-6 h-6 text-brand-green" /></div>
                  <div><p className="font-semibold">Mode Offline</p><p className="text-sm text-gray-600">Laporan tersimpan lokal dan sinkron otomatis saat online</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center flex-shrink-0"><MapPinned className="w-6 h-6 text-brand-blue" /></div>
                  <div><p className="font-semibold">Tracking Status Bantuan</p><p className="text-sm text-gray-600">Pantau status pengajuan bantuan secara real-time</p></div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-brand-red hover:bg-red-600" onClick={() => window.open('/mobile-app.html', '_blank')}>
                  <Smartphone className="w-5 h-5 mr-2" /> Coba Demo App
                </Button>
                <Button size="lg" variant="outline" onClick={() => toast.info('Aplikasi akan tersedia di Play Store dan App Store')}>
                  <Download className="w-5 h-5 mr-2" /> Unduh Aplikasi
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <img src="/mobile-mockup.jpg" alt="Mobile App" className="max-w-sm rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-brand" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="container mx-auto px-4 lg:px-8 relative z-10">
          <div className="text-center text-white max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Bergabunglah dengan Kami</h2>
            <p className="text-lg text-white/90 mb-8">Jadilah bagian dari perubahan positif. Setiap kontribusi Anda, sekecil apapun, membawa harapan baru bagi masyarakat Indonesia Timur.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Dialog>
                <DialogTrigger asChild>
                  <Button size="lg" variant="secondary" className="bg-white text-brand-red hover:bg-gray-100"><Heart className="w-5 h-5 mr-2" /> Donasi Sekarang</Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader><DialogTitle className="text-center">Donasi Sekarang</DialogTitle></DialogHeader>
                  <DonationDialog donationAmount={donationAmount} setDonationAmount={setDonationAmount} customAmount={customAmount} setCustomAmount={setCustomAmount} onDonate={handleDonation} />
                </DialogContent>
              </Dialog>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <Badge className="mb-4 bg-brand-red/10 text-brand-red hover:bg-brand-red/20">Hubungi Kami</Badge>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Mari Berkolaborasi</h2>
              <p className="text-gray-600 mb-8">Kami terbuka untuk kolaborasi dan kemitraan. Hubungi kami untuk informasi lebih lanjut tentang program dan cara berkontribusi.</p>

              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-red/10 rounded-lg flex items-center justify-center flex-shrink-0"><MapPin className="w-6 h-6 text-brand-red" /></div>
                  <div><p className="font-semibold text-gray-900">Alamat Kantor</p><p className="text-gray-600">Kabupaten Kupang, Nusa Tenggara Timur, Indonesia</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-blue/10 rounded-lg flex items-center justify-center flex-shrink-0"><Mail className="w-6 h-6 text-brand-blue" /></div>
                  <div><p className="font-semibold text-gray-900">Email</p><p className="text-gray-600">yayasancha@gmail.com</p></div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-brand-green/10 rounded-lg flex items-center justify-center flex-shrink-0"><Globe className="w-6 h-6 text-brand-green" /></div>
                  <div><p className="font-semibold text-gray-900">Wilayah Operasional</p><p className="text-gray-600">NTT (18 kab/kota) & Papua (42 kab/kota)</p></div>
                </div>
              </div>
            </div>

            <Card className="border-0 shadow-xl">
              <CardHeader><CardTitle>Kirim Pesan</CardTitle></CardHeader>
              <CardContent>
                <form onSubmit={(e) => { e.preventDefault(); toast.success('Pesan berhasil dikirim!'); }} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="space-y-2"><Label htmlFor="name">Nama Lengkap</Label><Input id="name" placeholder="Masukkan nama" required /></div>
                    <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" placeholder="email@example.com" required /></div>
                  </div>
                  <div className="space-y-2"><Label htmlFor="subject">Subjek</Label><Input id="subject" placeholder="Subjek pesan" required /></div>
                  <div className="space-y-2"><Label htmlFor="message">Pesan</Label><Textarea id="message" placeholder="Tulis pesan Anda..." rows={5} required /></div>
                  <Button type="submit" className="w-full bg-brand-red hover:bg-red-600"><Mail className="w-4 h-4 mr-2" /> Kirim Pesan</Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-16">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src="/hero-heart.png" alt="Cahaya Hati Amelia" className="w-10 h-10" />
                <div>
                  <p className="font-bold text-sm">Yayasan</p>
                  <p className="font-bold text-sm text-brand-red">Cahaya Hati Amelia</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm">Mewujudkan masyarakat Indonesia Timur yang sejahtera, berdaya, dan berkeadilan.</p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Menu Cepat</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#home" className="hover:text-white transition-colors">Beranda</a></li>
                <li><a href="#about" className="hover:text-white transition-colors">Tentang Kami</a></li>
                <li><a href="#programs" className="hover:text-white transition-colors">Program</a></li>
                <li><a href="#transparency" className="hover:text-white transition-colors">Transparansi</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Program Unggulan</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>Bantuan Pengobatan</li>
                <li>Makan Bergizi Gratis</li>
                <li>Beasiswa Pendidikan</li>
                <li>Pembangunan RTLH</li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">Dapatkan update terbaru tentang program kami.</p>
              <div className="flex gap-2">
                <Input placeholder="Email Anda" className="bg-white/10 border-white/20 text-white placeholder:text-gray-500" />
                <Button className="bg-brand-red hover:bg-red-600"><ArrowRight className="w-4 h-4" /></Button>
              </div>
            </div>
          </div>
          <Separator className="bg-white/10" />
          <div className="pt-8 text-center">
            <p className="text-gray-400 text-sm">© 2025 Yayasan Cahaya Hati Amelia. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

// Donation Dialog Component
interface DonationDialogProps {
  donationAmount: number | null;
  setDonationAmount: (amount: number | null) => void;
  customAmount: string;
  setCustomAmount: (amount: string) => void;
  onDonate: () => void;
}

function DonationDialog({ donationAmount, setDonationAmount, customAmount, setCustomAmount, onDonate }: DonationDialogProps) {
  const presetAmounts = [50000, 100000, 250000, 500000, 1000000];

  return (
    <div className="space-y-6">
      <p className="text-center text-gray-600">Pilih nominal donasi atau masukkan jumlah lainnya</p>
      <div className="grid grid-cols-3 gap-3">
        {presetAmounts.map((amount) => (
          <Button key={amount} variant={donationAmount === amount ? 'default' : 'outline'} className={donationAmount === amount ? 'bg-brand-red hover:bg-red-600' : ''} onClick={() => { setDonationAmount(amount); setCustomAmount(''); }}>
            Rp {amount.toLocaleString('id-ID')}
          </Button>
        ))}
      </div>
      <div className="space-y-2">
        <Label>Jumlah Lainnya</Label>
        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500">Rp</span>
          <Input type="number" placeholder="Masukkan jumlah" value={customAmount} onChange={(e) => { setCustomAmount(e.target.value); setDonationAmount(null); }} className="pl-10" />
        </div>
      </div>
      <div className="bg-gray-50 p-4 rounded-lg">
        <p className="text-sm text-gray-600 mb-2">Metode Pembayaran:</p>
        <div className="flex gap-2 flex-wrap">
          <Badge variant="outline">QRIS</Badge>
          <Badge variant="outline">Transfer Bank</Badge>
          <Badge variant="outline">GoPay</Badge>
          <Badge variant="outline">OVO</Badge>
          <Badge variant="outline">DANA</Badge>
        </div>
      </div>
      <Button className="w-full bg-brand-red hover:bg-red-600" onClick={onDonate}><Wallet className="w-4 h-4 mr-2" /> Lanjutkan Donasi</Button>
    </div>
  );
}

export default App;
