"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Mail,
  MapPin,
  Network,
  Phone,
  ShieldCheck,
} from "lucide-react";

type Language = "id" | "en";

const services = [
  {
    title: {
      id: "System Integration",
      en: "System Integration",
    },
    desc: {
      id: "Menghubungkan aplikasi, data, dan infrastruktur agar proses bisnis berjalan lebih efisien, terukur, dan mudah dikembangkan.",
      en: "Connecting applications, data, and infrastructure so business operations become more efficient, measurable, and easier to scale.",
    },
    icon: Network,
  },
  {
    title: {
      id: "IT Professional",
      en: "IT Professional",
    },
    desc: {
      id: "Menyediakan talenta IT yang siap eksekusi untuk memperkuat tim internal, mempercepat delivery, dan menjaga kualitas implementasi.",
      en: "Providing execution-ready IT professionals to strengthen internal teams, accelerate delivery, and maintain implementation quality.",
    },
    icon: ShieldCheck,
  },
  {
    title: {
      id: "System Implementation",
      en: "System Implementation",
    },
    desc: {
      id: "Mendampingi implementasi solusi digital secara terstruktur dengan transisi yang rapi, minim gangguan, dan fokus pada hasil bisnis.",
      en: "Supporting digital solution implementation through a structured process with smooth transition, minimal disruption, and a focus on business outcomes.",
    },
    icon: Cpu,
  },
];

const highlights = {
  id: [
    "Pengiriman solusi berstandar enterprise",
    "Fokus pada efisiensi operasional",
    "Kolaborasi jangka panjang dengan klien",
  ],
  en: [
    "Enterprise-grade solution delivery",
    "Focused on operational efficiency",
    "Long-term collaboration with clients",
  ],
};

const stats = [
  {
    label: { id: "Tahun Pengalaman", en: "Years Experience" },
    value: "5",
  },
  {
    label: { id: "Proyek Terselesaikan", en: "Projects Delivered" },
    value: "20+",
  },
  {
    label: { id: "Klien Tepercaya", en: "Trusted Clients" },
    value: "20+",
  },
  {
    label: { id: "Profesional IT", en: "IT Professionals" },
    value: "15+",
  },
];

const projects = [
  {
    title: "Diarium",
    subtitle: { id: "HRIS Super App", en: "HRIS Super App" },
    company: "PT Telkom Indonesia",
    role: "Flutter Developer",
    image: null,
    tech: ["Flutter", "Firebase", "Bloc"],
    color: "#059669",
  },
  {
    title: "Eventeer",
    subtitle: { id: "Event Management App", en: "Event Management App" },
    company: "PT Telkom Indonesia",
    role: "React Native Developer",
    image: null,
    tech: ["React Native", "Expo", "Redux"],
    color: "#0284c7",
  },
  {
    title: "PeopleHub",
    subtitle: { id: "Employee Directory", en: "Employee Directory" },
    company: "PT Swamedia Informatika",
    role: "Flutter Developer",
    image: null,
    tech: ["Flutter", "Firebase", "REST API"],
    color: "#7c3aed",
  },
  {
    title: "Ferizy",
    subtitle: { id: "Ferry Ticketing App", en: "Ferry Ticketing App" },
    company: "PT ASDP Indonesia Ferry",
    role: "Mobile Developer",
    image: null,
    tech: ["Flutter", "Kotlin", "Swift"],
    color: "#0369a1",
  },
  {
    title: "EazyTask",
    subtitle: { id: "Workforce Management", en: "Workforce Management" },
    company: "Upwork (Freelance)",
    role: "Mobile Developer",
    image: null,
    tech: ["Flutter", "Figma", "Offline Sync"],
    color: "#d97706",
  },
  {
    title: "OptimosHR",
    subtitle: { id: "Internal HR App", en: "Internal HR App" },
    company: "PT Swamedia Informatika",
    role: "Mobile Developer",
    image: null,
    tech: ["Flutter", "HRIS", "REST API"],
    color: "#be185d",
  },
  {
    title: "Apilogy",
    subtitle: { id: "Corporate Website", en: "Corporate Website" },
    company: "PT Telkom Indonesia",
    role: "Web Developer",
    image: null,
    tech: ["React", "Next.js", "UI Development"],
    color: "#0284c7",
  },
  {
    title: "Liveet",
    subtitle: { id: "Event Landing Platform", en: "Event Landing Platform" },
    company: "Liveet",
    role: "Frontend Developer",
    image: null,
    tech: ["React", "Landing Page", "UI/UX"],
    color: "#db2777",
  },
  {
    title: "Siprabu",
    subtitle: { id: "Internal Mobile App", en: "Internal Mobile App" },
    company: "Polresta Bandung",
    role: "Flutter Developer",
    image: null,
    tech: ["Flutter", "Auth", "Enterprise App"],
    color: "#4338ca",
  },
  {
    title: "EHSS Digital",
    subtitle: { id: "Safety Monitoring System", en: "Safety Monitoring System" },
    company: "Suri Tani Pemuka (JAPFA)",
    role: "Mobile Developer",
    image: "/portfolio/japfa.png",
    tech: ["Flutter", "Safety", "Inspection"],
    color: "#1d4ed8",
  },
];

const otherProjects = [
  {
    title: "EazyTask Kiosk",
    description: {
      id: "Aplikasi kiosk absensi untuk perusahaan di Australia yang memudahkan karyawan check-in dan check-out melalui perangkat khusus di lokasi kerja.",
      en: "An attendance kiosk application for Australian companies, enabling employees to check in and out through dedicated on-site devices for streamlined workforce tracking.",
    },
    technologies: ["Flutter", "APIs", "Offline Sync"],
    accent: "#059669",
  },
  {
    title: "Qilife Scan",
    description: {
      id: "Aplikasi mobile untuk menganalisis dan mendeteksi energi Qi melalui teknologi pemindaian dan kuesioner yang disesuaikan.",
      en: "A mobile application designed to analyze and detect Qi energy through scanning technology and customized questionnaires.",
    },
    technologies: ["FlutterFlow", "Low-Code", "Multimedia"],
    accent: "#7c3aed",
  },
  {
    title: "Bas Recovery",
    description: {
      id: "Aplikasi layanan otomotif berbasis UAE yang menghubungkan pengguna dengan layanan recovery kendaraan dan bantuan bengkel di jalan.",
      en: "A UAE-based automotive service application connecting users with vehicle recovery and workshop roadside assistance services.",
    },
    technologies: ["Flutter", "React Native", "Node.js"],
    accent: "#e11d48",
  },
  {
    title: "Fitters",
    description: {
      id: "Aplikasi pendamping kebugaran berbasis Kanada untuk membantu pengguna terhubung dengan partner olahraga dan melacak aktivitas latihan bersama.",
      en: "A Canada-based fitness companion application designed to help users connect with fitness partners and track shared workout activities.",
    },
    technologies: ["Flutter", "React Native"],
    accent: "#0d9488",
  },
  {
    title: "Danone Scan App",
    description: {
      id: "Aplikasi demo Android native untuk memindai galon pintar dan memvalidasi produk air menggunakan computer vision.",
      en: "A native Android smart gallon scanner demo app designed to identify and validate water gallons using computer vision.",
    },
    technologies: ["Kotlin", "Android", "Computer Vision"],
    accent: "#2563eb",
  },
  {
    title: "My Haayd App",
    description: {
      id: "Aplikasi mobile berbasis React Native dengan fokus pada slicing UI yang presisi, komponen reusable, dan layout cross-platform yang responsif.",
      en: "A mobile application built with React Native focusing on pixel-perfect UI slicing, reusable components, and responsive cross-platform layout.",
    },
    technologies: ["React Native", "Figma", "UI/UX"],
    accent: "#db2777",
  },
  {
    title: "Vitpad Procurement Application",
    description: {
      id: "Simplifikasi sistem perencanaan sumber daya yang mencakup production planning, quality management, sales, distribusi, dan inventory management untuk UNPAD.",
      en: "A resource planning system that simplifies production planning, quality management, sales, distribution, and inventory management for UNPAD.",
    },
    technologies: ["Web App", "Procurement", "ERP"],
    accent: "#3b82f6",
  },
  {
    title: "E-Commerce Reseller Books",
    description: {
      id: "Platform penjualan buku reseller yang terintegrasi sistem distribusi dan payment gateway untuk ekosistem Mizan.",
      en: "A reseller bookstore platform integrated with distribution systems and payment gateway for the Mizan ecosystem.",
    },
    technologies: ["E-Commerce", "Payment Gateway", "Web"],
    accent: "#4f46e5",
  },
  {
    title: "Cost Management Integrated Control",
    description: {
      id: "Sistem pendukung keputusan untuk planning pengerjaan proyek dan monitoring pengadaan by project untuk WIKA.",
      en: "A decision-support system for project planning and procurement monitoring by project for WIKA.",
    },
    technologies: ["Dashboard", "Cost Control", "Project Monitoring"],
    accent: "#2563eb",
  },
  {
    title: "Pembelajaran Course",
    description: {
      id: "Sistem penyedia course yang dilengkapi mentor berpengalaman untuk platform Edunesian.",
      en: "A learning platform that provides courses supported by experienced mentors for Edunesian.",
    },
    technologies: ["LMS", "Course Platform", "Web"],
    accent: "#0ea5e9",
  },
  {
    title: "Aplikasi Perpustakaan UNJANI",
    description: {
      id: "Sistem aplikasi perpustakaan UNJANI untuk peminjaman buku, iterasi data, dan operasional layanan mahasiswa.",
      en: "A UNJANI library application for book lending, data iteration, and student service operations.",
    },
    technologies: ["Library System", "Web", "CRUD"],
    accent: "#10b981",
  },
  {
    title: "Aplikasi Cafe Coffee",
    description: {
      id: "Sistem penyedia edukasi pembuatan kopi, reservasi tempat, serta pemesanan menu dalam satu platform.",
      en: "A platform for coffee-making education, place reservation, and menu ordering in one system.",
    },
    technologies: ["Reservation", "Ordering", "Content"],
    accent: "#f59e0b",
  },
  {
    title: "Food Delivery Apps",
    description: {
      id: "Aplikasi pengiriman makanan sandwich dengan dukungan layanan kurir untuk restoran, toko, dan mitra independen.",
      en: "A sandwich food delivery application with courier support for restaurants, stores, and independent partners.",
    },
    technologies: ["Mobile App", "Delivery", "Ordering"],
    accent: "#ef4444",
  },
  {
    title: "MS2 Pertamina (Enhancement)",
    description: {
      id: "Pengembangan lanjutan aplikasi MS2 untuk membantu pengelola SPBU mengelola operasional melalui aplikasi mobile.",
      en: "An enhancement of the MS2 app to help gas station operators manage operations through a mobile application.",
    },
    technologies: ["Enhancement", "Enterprise Mobile", "OTP"],
    accent: "#dc2626",
  },
  {
    title: "JAPFA STP Inspection Apps",
    description: {
      id: "Aplikasi web dan mobile untuk inspeksi, pencatatan kecelakaan kerja, izin kerja, hingga rekapitulasi laporan karyawan.",
      en: "A web and mobile application for inspections, work-accident records, work permits, and employee report recaps.",
    },
    technologies: ["Inspection", "BBS", "Web & Mobile"],
    accent: "#1d4ed8",
  },
];

const content = {
  id: {
    navCompanyProfile: "Company Profile",
    navAbout: "Tentang",
    navServices: "Layanan",
    navContact: "Kontak",
    contactUs: "Hubungi Kami",
    languageLabel: "Bahasa",
    heroBadge: "Solusi teknologi untuk pertumbuhan bisnis berkelanjutan",
    heroTitle: "Solusi IT terintegrasi untuk memperkuat operasional dan akselerasi bisnis.",
    heroDescription:
      "Pertama Teknologi Indonesia membantu perusahaan membangun fondasi digital yang andal melalui integrasi sistem, implementasi solusi, dan dukungan profesional IT yang relevan dengan kebutuhan bisnis saat ini.",
    heroPrimaryCta: "Lihat Layanan",
    heroSecondaryCta: "Tentang Kami",
    heroFocusLabel: "Fokus Delivery",
    heroFocusTitle: "Reliable Technology Partner",
    heroFocusBadge: "Ready to Deliver",
    heroCardLabel: "Posisi Inti",
    heroCardText:
      "Solusi IT yang terpercaya, eksekusi yang praktis, dan kemitraan jangka panjang untuk pertumbuhan berkelanjutan.",
    aboutBadge: "About Us",
    aboutTitle: "Mitra teknologi yang berfokus pada hasil, bukan sekadar implementasi.",
    aboutParagraph1:
      "Pertama Teknologi Indonesia menghadirkan solusi teknologi yang dirancang untuk mendukung kebutuhan operasional bisnis secara efisien, aman, dan scalable. Kami membantu organisasi menghubungkan proses, sistem, dan sumber daya agar mampu bergerak lebih cepat dan lebih tepat.",
    aboutParagraph2:
      "Dengan pendekatan kolaboratif dan berorientasi hasil, kami membangun hubungan kerja jangka panjang yang memberi nilai nyata bagi pertumbuhan bisnis klien.",
    aboutParagraph3:
      "Kami didukung oleh sekumpulan profesional berkualitas dengan pengalaman di berbagai kebutuhan implementasi teknologi, sehingga setiap solusi yang dihadirkan tetap relevan, terukur, dan siap menjawab tantangan bisnis yang terus berkembang.",
    visionTitle: "Vision",
    visionText:
      "Menjadi perusahaan teknologi yang dipercaya dalam menghadirkan solusi digital yang relevan, berdampak, dan berkelanjutan bagi dunia usaha dan institusi.",
    missionTitle: "Mission",
    missionText1:
      "Menyediakan layanan teknologi yang andal melalui talenta terbaik, eksekusi yang disiplin, dan kolaborasi jangka panjang yang mendukung pencapaian target bisnis klien.",
    missionText2:
      "Komitmen tersebut dijalankan oleh tim profesional yang berpengalaman, adaptif, dan berorientasi pada kualitas hasil di setiap tahap pengerjaan.",
    servicesBadge: "Products & Services",
    servicesTitle: "Layanan yang dirancang untuk menjawab kebutuhan teknologi bisnis secara menyeluruh.",
    servicesDescription:
      "Kami menghadirkan layanan yang dapat disesuaikan dengan kebutuhan organisasi, mulai dari integrasi sistem hingga penyediaan tenaga profesional untuk mendukung percepatan transformasi digital.",
    servicesCta: "Konsultasikan kebutuhan Anda",
    customersBadge: "Our Customer",
    customersTitle: "Dipercaya oleh perusahaan, institusi, dan mitra dari berbagai sektor industri.",
    footerTitle:
      "Mitra teknologi untuk implementasi yang terukur, efisien, dan siap berkembang bersama bisnis Anda.",
    footerDescription:
      "Kami membantu organisasi membangun solusi digital yang relevan, mulai dari integrasi sistem, implementasi teknologi, hingga dukungan profesional IT untuk kebutuhan operasional dan pengembangan bisnis.",
    footerContact: "Contact",
    footerLocation: "Bandung, Indonesia",
    footerValueTitle: "Value Proposition",
    footerValues: [
      "Solusi dirancang sesuai kebutuhan operasional dan target bisnis klien.",
      "Eksekusi didukung tim profesional dengan pengalaman proyek lintas industri.",
      "Pendekatan kerja kolaboratif untuk memastikan hasil yang terukur dan berkelanjutan.",
    ],
    portfolioBadge: "Featured Projects",
    portfolioTitle: "Proyek yang telah kami kerjakan",
    otherProjectsBadge: "Freelance & Other Projects",
    otherProjectsTitle: "Proyek freelance dan eksplorasi produk lainnya",
    otherProjectsDescription:
      "Beberapa inisiatif freelance dan produk lain yang menunjukkan fleksibilitas tim kami dalam membangun solusi lintas industri, platform, dan kebutuhan implementasi.",
  },
  en: {
    navCompanyProfile: "Company Profile",
    navAbout: "About",
    navServices: "Services",
    navContact: "Contact",
    contactUs: "Contact Us",
    languageLabel: "Language",
    heroBadge: "Technology solutions for sustainable business growth",
    heroTitle: "Integrated IT solutions to strengthen operations and accelerate business growth.",
    heroDescription:
      "Pertama Teknologi Indonesia helps organizations build reliable digital foundations through system integration, solution implementation, and professional IT support aligned with today’s business needs.",
    heroPrimaryCta: "View Services",
    heroSecondaryCta: "About Us",
    heroFocusLabel: "Delivery Focus",
    heroFocusTitle: "Reliable Technology Partner",
    heroFocusBadge: "Ready to Deliver",
    heroCardLabel: "Core Positioning",
    heroCardText:
      "Trusted IT solutions, practical execution, and long-term partnership for sustainable growth.",
    aboutBadge: "About Us",
    aboutTitle: "A technology partner focused on outcomes, not just implementation.",
    aboutParagraph1:
      "Pertama Teknologi Indonesia delivers technology solutions designed to support business operations efficiently, securely, and at scale. We help organizations connect processes, systems, and resources so they can move faster and make better decisions.",
    aboutParagraph2:
      "With a collaborative and results-oriented approach, we build long-term working relationships that create real value for our clients’ growth.",
    aboutParagraph3:
      "We are backed by a team of high-quality professionals with experience across a wide range of technology implementation needs, ensuring every solution remains relevant, measurable, and ready to address evolving business challenges.",
    visionTitle: "Vision",
    visionText:
      "To become a trusted technology company in delivering relevant, impactful, and sustainable digital solutions for businesses and institutions.",
    missionTitle: "Mission",
    missionText1:
      "To provide reliable technology services through top talent, disciplined execution, and long-term collaboration that supports the achievement of client business targets.",
    missionText2:
      "This commitment is carried out by an experienced, adaptive, and quality-oriented professional team at every stage of delivery.",
    servicesBadge: "Products & Services",
    servicesTitle: "Services designed to address business technology needs comprehensively.",
    servicesDescription:
      "We provide services tailored to organizational needs, from system integration to professional staffing, to support faster digital transformation.",
    servicesCta: "Discuss your needs",
    customersBadge: "Our Customer",
    customersTitle: "Trusted by companies, institutions, and partners across multiple industries.",
    footerTitle:
      "A technology partner for measurable, efficient implementation and sustainable business growth.",
    footerDescription:
      "We help organizations build relevant digital solutions, from system integration and technology implementation to professional IT support for operational and business development needs.",
    footerContact: "Contact",
    footerLocation: "Bandung, Indonesia",
    footerValueTitle: "Value Proposition",
    footerValues: [
      "Solutions are designed around client operational needs and business targets.",
      "Execution is supported by professional teams with cross-industry project experience.",
      "A collaborative working approach ensures measurable and sustainable outcomes.",
    ],
    portfolioBadge: "Featured Projects",
    portfolioTitle: "Projects we've built and delivered",
    otherProjectsBadge: "Freelance & Other Projects",
    otherProjectsTitle: "Freelance work and other product initiatives",
    otherProjectsDescription:
      "A selection of freelance engagements and other product initiatives that reflect our flexibility in delivering solutions across industries, platforms, and implementation needs.",
  },
} as const;

const customers = [
  {
    name: "Telkom Indonesia",
    visual: "/portfolio/telkom-logo.png",
    mode: "logo" as const,
  },
  {
    name: "ASDP",
    visual: "/portfolio/asdp-logo.png",
    mode: "logo" as const,
  },
  {
    name: "Swamedia",
    visual: "/portfolio/swamedia-logo.jpeg",
    mode: "logo" as const,
  },
  {
    name: "Pertamina",
    visual: "/portfolio/pertamina-logo.jpg",
    mode: "logo" as const,
  },
  {
    name: "Badan POM",
    visual: "/portfolio/badanpom-logo.png",
    mode: "logo" as const,
  },
  {
    name: "PT Wijaya Karya",
    visual: "/portfolio/wika-logo.png",
    mode: "logo" as const,
  },
  {
    name: "PT Meindo Elang Indah",
    visual: "/portfolio/meindo-logo.jpeg",
    mode: "logo" as const,
  },
  {
    name: "Mizan",
    visual: "/portfolio/mizan-logo.jpg",
    mode: "logo" as const,
  },
  {
    name: "Solubis",
    visual: "/portfolio/solubis-logo.png",
    mode: "logo" as const,
  },
  {
    name: "Belikabel",
    visual: "BELIKABEL",
    mode: "text" as const,
  },
  {
    name: "Polri",
    visual: "/portfolio/polri-logo.png",
    mode: "logo" as const,
  },
  {
    name: "JAPFA",
    visual: "/portfolio/japfa-logo.png",
    mode: "logo" as const,
  },
  {
    name: "UIN SGD",
    visual: "/portfolio/uinsgd-logo.jpg",
    mode: "logo" as const,
  },
  {
    name: "Edunesian",
    visual: "/portfolio/edunesian-logo.png",
    mode: "logo" as const,
  },
  
  {
    name: "Apilogy",
    visual: "/portfolio/apilogy.png",
    mode: "logo" as const,
  },
  
  {
    name: "Liveet",
    visual: "/portfolio/liveet-logo.jpeg",
    mode: "logo" as const,
  },
];

function LogoMark({ className }: { className?: string }) {
  return (
    <div
      className={[
        "flex items-center justify-center rounded-[1rem] border border-emerald-100 bg-white shadow-[0_10px_24px_-18px_rgba(6,95,70,0.18)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      aria-hidden="true"
    >
      <svg viewBox="0 0 64 64" className="h-8 w-8" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M14 15H29C34.5228 15 39 19.4772 39 25C39 30.5228 34.5228 35 29 35H22V49H14V15ZM22 27H28C30.2091 27 32 25.2091 32 23C32 20.7909 30.2091 19 28 19H22V27Z"
          fill="#10B981"
        />
        <path
          d="M27 23H31C32.1046 23 33 22.1046 33 21V25C33 28.3137 30.3137 31 27 31V23Z"
          fill="#ffffff"
        />
        <path
          d="M29 15H52V21H44.5V49H36.5V21H29V15Z"
          fill="#064E3B"
        />
        <path
          d="M48 28V49"
          stroke="#A7F3D0"
          strokeWidth="4.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}

export default function Home() {
  const [language, setLanguage] = useState<Language>("id");
  const portfolioRef = useRef<HTMLDivElement>(null);
  const resumeAutoScrollAt = useRef(0);

  useEffect(() => {
    const storedLanguage = window.localStorage.getItem("pti-language");
    if (storedLanguage === "id" || storedLanguage === "en") {
      setLanguage(storedLanguage);
    }
  }, []);

  useEffect(() => {
    window.localStorage.setItem("pti-language", language);
    document.documentElement.lang = language;
  }, [language]);

  const scrollPortfolio = (direction: "left" | "right") => {
    const slider = portfolioRef.current;
    if (!slider) return;

    // Pause auto motion briefly so manual navigation is noticeable.
    resumeAutoScrollAt.current = window.performance.now() + 1400;

    const amount = Math.max(slider.clientWidth * 0.92, 280);
    slider.scrollBy({
      left: direction === "right" ? amount : -amount,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    const slider = portfolioRef.current;
    if (!slider) return;

    let frameId = 0;
    let lastTimestamp = 0;
    const pxPerSecond = 44;

    const tick = (timestamp: number) => {
      if (lastTimestamp === 0) {
        lastTimestamp = timestamp;
      }

      if (timestamp < resumeAutoScrollAt.current) {
        lastTimestamp = timestamp;
        frameId = window.requestAnimationFrame(tick);
        return;
      }

      const delta = timestamp - lastTimestamp;
      lastTimestamp = timestamp;

      const resetPoint = slider.scrollWidth / 2;
      slider.scrollLeft += (pxPerSecond * delta) / 1000;

      if (slider.scrollLeft >= resetPoint) {
        slider.scrollLeft -= resetPoint;
      }

      frameId = window.requestAnimationFrame(tick);
    };

    frameId = window.requestAnimationFrame(tick);

    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const copy = content[language];
  const portfolioItems = [
    ...projects.map((project) => ({
      title: project.title,
      description: project.subtitle[language],
      company: project.company,
      technologies: project.tech,
      accent: project.color,
      image: project.image,
      type: "featured" as const,
      meta: project.role,
    })),
    ...otherProjects.map((project) => ({
      title: project.title,
      description: project.description[language],
      company: copy.otherProjectsBadge,
      technologies: project.technologies,
      accent: project.accent,
      image: null,
      type: "other" as const,
      meta: copy.otherProjectsBadge,
    })),
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-emerald-100 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <a href="#top" className="flex items-center gap-3">
            <LogoMark className="h-11 w-11" />
            <div>
              <div className="text-xs font-semibold uppercase tracking-[0.28em] text-emerald-600">
                {copy.navCompanyProfile}
              </div>
              <div className="text-lg font-semibold tracking-tight text-slate-900">
                Pertama Teknologi
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 md:flex">
            <a href="#about" className="text-sm font-medium text-slate-600 transition hover:text-emerald-600">
              {copy.navAbout}
            </a>
            <a href="#services" className="text-sm font-medium text-slate-600 transition hover:text-emerald-600">
              {copy.navServices}
            </a>
            <a href="#contact" className="text-sm font-medium text-slate-600 transition hover:text-emerald-600">
              {copy.navContact}
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1 rounded-full border border-emerald-100 bg-white p-1 md:flex">
              {(["id", "en"] as const).map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setLanguage(item)}
                  className={[
                    "rounded-full px-3 py-1.5 text-xs font-semibold uppercase transition",
                    language === item
                      ? "bg-emerald-600 text-white"
                      : "text-slate-600 hover:text-emerald-700",
                  ].join(" ")}
                  aria-label={`${copy.languageLabel} ${item.toUpperCase()}`}
                >
                  {item}
                </button>
              ))}
            </div>

            <a
              href="#contact"
              className="hidden rounded-full bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-emerald-600/20 transition hover:bg-emerald-700 md:inline-flex"
            >
              {copy.contactUs}
            </a>
          </div>
        </div>
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-slate-950">
          <video
            className="absolute inset-0 h-full w-full object-cover"
            autoPlay
            muted
            loop
            playsInline
            poster="/portfolio/diarium.jpg"
          >
            <source src="/portfolio/hero-video.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(16,185,129,0.45),transparent_30%),linear-gradient(135deg,rgba(2,6,23,0.88),rgba(6,78,59,0.72))]" />
          <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-white to-transparent" />

          <div className="relative mx-auto grid min-h-[88vh] max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-24">
            <div className="max-w-3xl text-white">
              <div className="mb-6 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm font-medium text-emerald-100 backdrop-blur">
                {copy.heroBadge}
              </div>
              <h1 className="text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-7xl">
                {copy.heroTitle}
              </h1>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                {copy.heroDescription}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {highlights[language].map((item) => (
                  <div
                    key={item}
                    className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-white/95 backdrop-blur"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-300" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>

              <div className="mt-10 flex flex-wrap gap-4">
                <a
                  href="#services"
                  className="inline-flex items-center gap-2 rounded-full bg-emerald-500 px-7 py-3.5 text-sm font-semibold text-slate-950 transition hover:bg-emerald-400"
                >
                  {copy.heroPrimaryCta}
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  {copy.heroSecondaryCta}
                </a>
              </div>
            </div>

            <div className="lg:justify-self-end">
              <div className="rounded-[2rem] border border-white/15 bg-white/10 p-6 text-white shadow-2xl shadow-emerald-950/40 backdrop-blur-xl">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div>
                    <div className="text-xs uppercase tracking-[0.3em] text-emerald-200/80">{copy.heroFocusLabel}</div>
                    <div className="mt-2 text-2xl font-semibold">{copy.heroFocusTitle}</div>
                  </div>
                  <div className="rounded-2xl bg-emerald-400/15 px-3 py-2 text-sm font-medium text-emerald-200">
                    {copy.heroFocusBadge}
                  </div>
                </div>

                <div className="grid gap-4 py-6">
                  {stats.slice(0, 3).map((stat) => (
                    <div key={stat.label.en} className="rounded-2xl border border-white/10 bg-slate-950/20 p-4">
                      <div className="text-3xl font-semibold text-white">{stat.value}</div>
                      <div className="mt-1 text-sm text-slate-300">{stat.label[language]}</div>
                    </div>
                  ))}
                </div>

                <div className="rounded-2xl bg-white px-5 py-4 text-slate-900">
                  <div className="text-sm font-medium text-slate-500">{copy.heroCardLabel}</div>
                  <div className="mt-2 text-lg font-semibold">{copy.heroCardText}</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="bg-white py-24">
          <div className="mx-auto grid max-w-7xl gap-16 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
            <div>
              <div className="inline-flex rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
                {copy.aboutBadge}
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                {copy.aboutTitle}
              </h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">
                 {copy.aboutParagraph1}
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                {copy.aboutParagraph2}
              </p>
              <p className="mt-4 text-lg leading-8 text-slate-600">
                {copy.aboutParagraph3}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="rounded-[2rem] border border-emerald-100 bg-[linear-gradient(180deg,#f7fffb_0%,#ffffff_100%)] p-7 shadow-[0_20px_60px_-40px_rgba(5,150,105,0.45)]">
                <div className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-600">{copy.visionTitle}</div>
                <p className="mt-4 text-lg leading-8 text-slate-700">
                  {copy.visionText}
                </p>
              </div>
              <div className="rounded-[2rem] border border-slate-200 bg-slate-950 p-7 text-white shadow-[0_20px_60px_-40px_rgba(15,23,42,0.8)]">
                <div className="text-sm font-semibold uppercase tracking-[0.28em] text-emerald-300">{copy.missionTitle}</div>
                <p className="mt-4 text-lg leading-8 text-slate-200">
                  {copy.missionText1}
                </p>
                <p className="mt-4 text-lg leading-8 text-slate-200">
                  {copy.missionText2}
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="bg-[linear-gradient(180deg,#f8fffb_0%,#eefbf5_100%)] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl">
              <div className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm ring-1 ring-emerald-100">
                {copy.servicesBadge}
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                {copy.servicesTitle}
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                {copy.servicesDescription}
              </p>
            </div>

            <div className="mt-14 grid gap-6 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;

                return (
                  <article
                    key={service.title.en}
                    className="group rounded-[2rem] border border-emerald-100 bg-white p-8 shadow-[0_24px_60px_-38px_rgba(5,150,105,0.35)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_30px_80px_-38px_rgba(5,150,105,0.5)]"
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                      <Icon className="h-8 w-8" />
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold text-slate-900">{service.title[language]}</h3>
                    <p className="mt-4 text-base leading-8 text-slate-600">{service.desc[language]}</p>
                    <a
                      href="#contact"
                      className="mt-8 inline-flex items-center gap-1 text-sm font-semibold text-emerald-700 transition hover:text-emerald-900"
                    >
                      {copy.servicesCta}
                      <ChevronRight className="h-4 w-4" />
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="customers" className="bg-white py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex rounded-full bg-emerald-50 px-4 py-1.5 text-sm font-semibold text-emerald-700">
                {copy.customersBadge}
              </div>
              <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                {copy.customersTitle}
              </h2>
            </div>

            <div className="mx-auto mt-14 grid max-w-6xl gap-3 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
              {customers.map((customer) => (
                <div
                  key={customer.name}
                  className="flex min-h-32 items-center justify-center border border-slate-200 bg-white px-5 py-6 transition hover:border-emerald-200 hover:shadow-[0_18px_40px_-32px_rgba(15,23,42,0.45)]"
                  aria-label={customer.name}
                  title={customer.name}
                >
                  {customer.mode === "logo" ? (
                    <div className="relative h-16 w-40">
                      <Image
                        src={customer.visual}
                        alt={customer.name}
                        fill
                        className="object-contain"
                        sizes="160px"
                      />
                    </div>
                  ) : (
                    <div
                      className={[
                        "text-center font-semibold tracking-tight",
                        customer.visual === "TELKOM" && "text-3xl leading-none text-slate-900",
                        customer.visual === "ASDP" && "text-4xl tracking-[0.18em] text-sky-800",
                        customer.visual === "SWAMEDIA" && "text-3xl lowercase text-sky-800",
                        customer.visual === "PERTAMINA" && "text-2xl tracking-[0.08em] text-slate-800",
                        customer.visual === "BADAN POM" && "text-2xl text-sky-800",
                        customer.visual === "WIKA" && "text-4xl tracking-[0.12em] text-sky-500",
                        customer.visual === "MEINDO" && "text-2xl text-slate-800",
                        customer.visual === "MIZAN" && "text-4xl italic text-sky-800",
                        customer.visual === "SOLUBIS" && "text-3xl text-orange-500",
                        customer.visual === "BELIKABEL" && "rounded-xl bg-red-600 px-5 py-3 text-2xl text-white",
                        customer.visual === "POLRI" && "text-3xl text-amber-600",
                        customer.visual === "JAPFA" && "text-3xl tracking-[0.16em] text-sky-800",
                        customer.visual === "UIN SGD" && "text-2xl text-emerald-700",
                        customer.visual === "EDUNESIAN" && "text-2xl lowercase tracking-[0.12em] text-cyan-700",
                        customer.visual === "DPKP KEPRI" && "text-xl text-slate-700",
                        customer.visual === "SIKASEP" && "text-2xl text-amber-700",
                        customer.visual === "LIVEET" && "bg-gradient-to-br from-pink-400 to-orange-300 bg-clip-text text-3xl text-transparent",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {customer.visual === "TELKOM" ? (
                        <>
                          <div>Telkom</div>
                          <div>Indonesia</div>
                        </>
                      ) : customer.visual === "DPKP KEPRI" ? (
                        <>
                          <div>DPKP</div>
                          <div>Kepri</div>
                        </>
                      ) : (
                        customer.visual
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── Featured Projects ── */}
        <section id="portfolio" className="overflow-hidden bg-[linear-gradient(180deg,#f8fffb_0%,#eefbf5_100%)] py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <div className="inline-flex rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-emerald-700 shadow-sm ring-1 ring-emerald-100">
                  {copy.portfolioBadge}
                </div>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                  {copy.portfolioTitle}
                </h2>
                <p className="mt-5 text-lg leading-8 text-slate-600">
                  {copy.otherProjectsDescription}
                </p>
              </div>

              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => scrollPortfolio("left")}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-100 bg-white text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                  aria-label="Slide left"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollPortfolio("right")}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-emerald-100 bg-white text-emerald-700 shadow-sm transition hover:bg-emerald-50"
                  aria-label="Slide right"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="mt-12">
            <div
              ref={portfolioRef}
              className="flex gap-5 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8"
              style={{ scrollbarWidth: "none" }}
            >
              {[...portfolioItems, ...portfolioItems].map((project, index) => (
                <article
                  key={`${project.title}-${project.type}-${index}`}
                  className="group flex w-[20rem] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_18px_40px_-32px_rgba(15,23,42,0.12)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_50px_-34px_rgba(15,23,42,0.18)]"
                >
                  <div
                    className="relative flex h-44 w-full items-end overflow-hidden rounded-t-[2rem]"
                    style={{ background: `${project.accent}12` }}
                  >
                    {project.image ? (
                      <Image
                        src={project.image}
                        alt={project.title}
                        fill
                        className="object-cover transition duration-500 group-hover:scale-105"
                        sizes="320px"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center">
                        <span
                          className="text-7xl font-black tracking-tighter opacity-10"
                          style={{ color: project.accent }}
                        >
                          {project.title
                            .split(" ")
                            .slice(0, 2)
                            .map((item) => item[0])
                            .join("")}
                        </span>
                      </div>
                    )}
                    <div className="absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white/45 to-transparent" />
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="w-fit rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.22em]"
                        style={{ background: `${project.accent}15`, color: project.accent }}
                      >
                        {project.meta}
                      </div>
                      <div className="text-[10px] font-semibold uppercase tracking-[0.22em] text-slate-400">
                        {project.type === "featured" ? copy.portfolioBadge : copy.otherProjectsBadge}
                      </div>
                    </div>

                    <h3 className="mt-5 text-2xl font-semibold text-slate-900">{project.title}</h3>
                    <p className="mt-3 line-clamp-4 text-sm leading-7 text-slate-600">{project.description}</p>
                    <p className="mt-4 text-xs font-medium text-emerald-600">{project.company}</p>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {project.technologies.map((item) => (
                        <span
                          key={`${project.title}-${item}`}
                          className="rounded-full border border-emerald-100 bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}

              <div className="w-1 shrink-0" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section className="bg-emerald-600 py-16">
          <div className="mx-auto grid max-w-7xl gap-8 px-4 text-white sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
            {stats.map((stat) => (
              <div key={stat.label.en} className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm">
                <div className="text-4xl font-semibold tracking-tight">{stat.value}</div>
                <div className="mt-2 text-sm text-emerald-50/90">{stat.label[language]}</div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <footer id="contact" className="bg-slate-950 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_1fr] lg:px-8">
          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">Pertama Teknologi</div>
            <h3 className="mt-4 text-3xl font-semibold tracking-tight">{copy.footerTitle}</h3>
            <p className="mt-5 max-w-xl text-base leading-8 text-slate-300">
              {copy.footerDescription}
            </p>
          </div>

          <div>
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">{copy.footerContact}</div>
            <div className="mt-6 space-y-4 text-slate-300">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-emerald-400" />
                <span>{copy.footerLocation}</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 shrink-0 text-emerald-400" />
                <a href="tel:+6281223783040" className="transition hover:text-white">
                  +62 812-2378-3040
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 shrink-0 text-emerald-400" />
                <a href="mailto:dannyptr21@gmail.com" className="transition hover:text-white">
                  dannyptr21@gmail.com
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <div className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">{copy.footerValueTitle}</div>
            <ul className="mt-5 space-y-3 text-sm leading-7 text-slate-300">
              {copy.footerValues.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
