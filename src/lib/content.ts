import type { LucideIcon } from 'lucide-react';
import { Users, UserCheck, BrainCircuit, Briefcase, TrendingUp, Network } from 'lucide-react';

export interface ProgramPhase {
  title: string;
  duration: string;
  description: string;
  modules: Array<{
    title: string;
    items: string[];
  }>;
}

export const programPhases: ProgramPhase[] = [
  {
    title: "Fase 1: Programming Foundation & Best Practices",
    duration: "Minggu 1",
    description: "Membangun fondasi yang kuat dalam pengembangan perangkat lunak modern dan praktik terbaik.",
    modules: [
      {
        title: "Modern Development Foundation",
        items: [
          "Setup development environment lengkap",
          "Version control best practices dengan Git & GitHub",
          "Code quality & conventions dengan ESLint & Prettier",
          "Documentation standards menggunakan JSDoc",
          "Pengenalan AI-assisted development"
        ]
      },
      {
        title: "Object-Oriented Programming Advanced",
        items: [
          "Implementasi SOLID principles",
          "Clean Code principles dalam praktek",
          "Design patterns modern",
          "Teknik code refactoring",
          "Strategi penanganan error"
        ]
      }
    ]
  },
  {
    title: "Fase 2: Modern Frontend Engineering",
    duration: "Minggu 2",
    description: "Menguasai arsitektur frontend canggih dan teknik optimasi untuk pengalaman pengguna terbaik.",
    modules: [
      {
        title: "Advanced Frontend Architecture",
        items: [
          "Component architecture dengan React.js",
          "State management patterns menggunakan Redux",
          "Teknik performance optimization",
          "Pengembangan Progressive Web Apps",
          "Implementasi Micro-frontends"
        ]
      },
      {
        title: "Frontend Testing & Optimization",
        items: [
          "Strategi unit testing dengan Jest",
          "E2E testing implementation",
          "Performance profiling tools",
          "Bundle optimization techniques",
          "Browser rendering optimization"
        ]
      }
    ]
  },
  {
    title: "Fase 3: Backend Development Excellence",
    duration: "Minggu 3",
    description: "Menyelami rekayasa database tingkat lanjut dan pengembangan API yang aman dan skalabel.",
    modules: [
      {
        title: "Database Engineering",
        items: [
          "Advanced database design dengan PostgreSQL",
          "Query optimization techniques",
          "Database scaling strategies",
          "Implementasi caching mechanisms",
          "Solusi NoSQL untuk use case spesifik"
        ]
      },
      {
        title: "API Development & Integration",
        items: [
          "RESTful API best practices",
          "GraphQL implementation",
          "Keamanan API dengan OAuth & JWT",
          "Arsitektur Microservices",
          "Konsep Service mesh"
        ]
      }
    ]
  },
  {
    title: "Fase 4: DevOps & Cloud Engineering",
    duration: "Minggu 4",
    description: "Mengimplementasikan praktik DevOps dan arsitektur cloud untuk infrastruktur yang handal.",
    modules: [
      {
        title: "Infrastructure & Deployment",
        items: [
          "Container orchestration dengan Docker",
          "Implementasi CI/CD pipeline",
          "Infrastructure as Code practices",
          "Cloud services architecture di AWS/GCP",
          "Setup monitoring & logging systems"
        ]
      },
      {
        title: "System Scaling & Security",
        items: [
          "Implementasi scalability patterns",
          "Strategi load balancing",
          "Security best practices",
          "Performance monitoring tools",
          "Perencanaan disaster recovery"
        ]
      }
    ]
  },
  {
    title: "Fase 5: AI-Powered Development",
    duration: "Minggu 5",
    description: "Memanfaatkan kekuatan AI dalam siklus pengembangan dan integrasi layanan AI.",
    modules: [
      {
        title: "Development with AI Assistance",
        items: [
          "Penguasaan Cursor IDE",
          "Teknik AI pair programming",
          "Code generation & optimization",
          "AI-assisted debugging",
          "AI-powered code review"
        ]
      },
      {
        title: "AI Integration Best Practices",
        items: [
          "Integrasi AI services",
          "Strategi deployment model AI",
          "Optimasi performa AI",
          "Penanganan error di sistem AI",
          "Pengembangan AI yang etis"
        ]
      }
    ]
  },
  {
    title: "Fase 6: Kerja Tim & Soft Skill",
    duration: "Minggu 6",
    description: "Mengasah kemampuan kolaborasi tim, kepemimpinan, dan simulasi proyek dunia nyata.",
    modules: [
      {
        title: "Dasar Kerja Tim Teknis",
        items: [
          "Implementasi Agile dalam tim",
          "Komunikasi efektif antar divisi",
          "Best practices code review",
          "Collaborative documentation",
          "Pair programming practices"
        ]
      },
      {
        title: "Kepemimpinan Tim",
        items: [
          "Fundamental technical leadership",
          "Project planning & execution",
          "Manajemen sprint mingguan",
          "Problem-solving dalam tim",
          "Technical decision making"
        ]
      },
      {
        title: "Kerja Sama Antar Divisi",
        items: [
          "Integrasi tim Frontend-Backend",
          "Kolaborasi dengan DevOps",
          "Komunikasi dengan Product Manager",
          "Pelaporan ke Stakeholder",
          "Koordinasi deployment"
        ]
      },
      {
        title: "Simulasi Proyek Nyata",
        items: [
          "Real-world startup simulation",
          "Multi-role practice",
          "Emergency handling",
          "Team performance optimization",
          "On-time project delivery"
        ]
      }
    ]
  }
];

export interface Benefit {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const benefits: Benefit[] = [
  {
    icon: Users,
    title: "Pembelajaran Kelompok Kecil",
    description: "Kelas eksklusif dengan maksimal 10 peserta untuk interaksi intensif dan personal."
  },
  {
    icon: UserCheck,
    title: "Mentoring Langsung Ahli Industri",
    description: "Bimbingan dari praktisi berpengalaman, termasuk Senior AI Engineer."
  },
  {
    icon: BrainCircuit,
    title: "Praktik Pengembangan Terintegrasi AI",
    description: "Menguasai alat dan teknik pengembangan modern yang didukung AI."
  },
  {
    icon: Briefcase,
    title: "Pengalaman Proyek Dunia Nyata",
    description: "Mengerjakan proyek-proyek relevan yang mencerminkan tantangan industri."
  },
  {
    icon: TrendingUp,
    title: "Peluang Karir Akselerasi",
    description: "Persiapan komprehensif untuk melesatkan karir Anda di bidang teknologi."
  },
  {
    icon: Network,
    title: "Akses Jaringan Industri",
    description: "Terhubung dengan profesional dan perusahaan terkemuka di ekosistem teknologi."
  }
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  image: string; // URL to image
  rating: number; // 1-5
  link?: string; // Optional link to full story or LinkedIn
}

export const testimonials: Testimonial[] = [
  {
    name: "Rina Agustina",
    role: "Software Engineer, TechCorp",
    quote: "Program ini benar-benar mengubah cara saya mendekati pengembangan software. Integrasi AI-nya luar biasa!",
    image: "https://placehold.co/100x100/FF9933/FFFFFF.png?text=RA",
    rating: 5,
    link: "#"
  },
  {
    name: "David Lee",
    role: "AI Developer, InnoAI",
    quote: "Mentornya sangat berpengetahuan dan suportif. Saya belajar banyak tentang praktik AI terbaik.",
    image: "https://placehold.co/100x100/FF3333/FFFFFF.png?text=DL",
    rating: 5,
    link: "#"
  },
  {
    name: "Siti Fatimah",
    role: "Fullstack Developer, Startup XYZ",
    quote: "Kurikulumnya sangat relevan dengan kebutuhan industri saat ini. Pengalaman proyek nyatanya sangat berharga.",
    image: "https://placehold.co/100x100/1E2A45/FFFFFF.png?text=SF",
    rating: 4,
    link: "#"
  }
];
