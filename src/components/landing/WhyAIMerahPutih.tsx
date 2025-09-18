"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useRef } from "react";

export default function WhyAIMerahPutih() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout>();

  const phkData = [
    {
      company: "Shopee",
      image: "/images/data/phk-shopee.jpg",
      description: "Shopee melakukan penyesuaian organisasi untuk adaptasi teknologi digital",
      impacted: "Ribuan karyawan terdampak"
    },
    {
      company: "Google",
      image: "/images/data/phk-google.jpg",
      description: "Google fokus kembangkan AI, PHK 12.000 karyawan",
      impacted: "12.000 karyawan terdampak"
    },
    {
      company: "Sritex",
      image: "/images/data/phk-sritex.png",
      description: "PT Sritex melakukan perampingan organisasi",
      impacted: "8.400 karyawan terdampak"
    },
  ];

  useEffect(() => {
    autoPlayRef.current = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % phkData.length);
    }, 3000);

    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [phkData.length]);

  return (
    <section id="why-ai-merah-putih" className="relative w-full bg-gradient-to-b from-white to-gray-50/30 py-8 lg:py-12 overflow-hidden">
      {/* Mobile Background Pattern */}

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl relative z-10">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-block">
            <h2 className="text-3xl sm:text-3xl md:text-4xl xl:text-5xl font-extrabold tracking-tight text-gray-900 mb-4">
              Mengapa <span className="bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent">AI MERAH PUTIH</span> Hadir?
            </h2>
            <div className="h-1 w-32 mx-auto bg-gradient-to-r from-red-600 to-red-700 rounded-full transform origin-left" />
          </div>
          <p className="mt-6 text-base sm:text-lg text-gray-600 max-w-3xl mx-auto px-4 sm:px-0">
            Di era transformasi digital yang begitu pesat, Indonesia membutuhkan solusi yang dapat mempersiapkan generasi muda menghadapi revolusi teknologi AI. Mari kita lihat fakta-fakta yang melatarbelakangi hadirnya AI MERAH PUTIH.
          </p>
        </div>

        {/* Content Sections */}
        <div className="space-y-8 md:space-y-12">
          {/* AI Growth Section */}
          <div className="grid lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center">
            <div className="space-y-3">
              <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl overflow-hidden bg-white shadow-xl shadow-gray-200/50 border border-gray-100 transform hover:scale-[1.02] transition-transform duration-300">
                <Image
                  src="/images/data/inventasi-ai.png"
                  alt="Grafik Investasi Global dalam AI"
                  fill
                  className="object-contain p-4"
                  priority
                />
              </div>
              <div className="text-xs sm:text-sm text-gray-500 text-center">
                Sumber: <Link href="https://ourworldindata.org/artificial-intelligence" target="_blank" className="text-red-600 hover:text-red-700 underline">Our World in Data - Artificial Intelligence</Link>
              </div>
            </div>
            <div className="space-y-3 sm:space-y-4">
              <h3 className="text-2xl md:text-3xl font-bold">
                <span className="bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Investasi Global AI Meningkat Drastis
                </span>
              </h3>
              <p className="text-base text-gray-600 leading-relaxed">
                Perkembangan teknologi AI di dunia saat ini bergerak sangat cepat dengan investasi global yang terus meningkat setiap tahunnya. Momentum ini membuka peluang besar bagi Indonesia untuk bangkit dan menjadi pemain utama dalam revolusi teknologi AI. Dengan semangat gotong royong dan potensi talenta muda yang melimpah, Indonesia memiliki semua modal untuk mewujudkan kemandirian teknologi dan memimpin inovasi AI di kancah global.
              </p>
            </div>
          </div>

          {/* Professions Evolution Section */}
          <div className="grid lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center">
            <div className="space-y-3 sm:space-y-4 order-2 lg:order-1">
              <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                Transformasi Peran Profesi di Era AI
              </h3>
              <p className="text-base text-gray-600 mb-4">
                Survei terbaru menunjukkan perubahan signifikan dalam persepsi masyarakat terhadap otomatisasi pekerjaan. 
                Per Januari 2025, sekitar 31% pekerja mengkhawatirkan dampak otomatisasi terhadap pekerjaan mereka. 
                Berikut beberapa profesi yang perlu beradaptasi:
              </p>
              <div className="grid grid-cols-2 gap-2 sm:gap-3">
                {[
                  "Content Writer & Copywriter",
                  "Customer Service",
                  "Data Entry & Administrator",
                  "Graphic Designer",
                  "Translator & Interpreter",
                  "Financial Analyst",
                ].map((profession) => (
                  <div
                    key={profession}
                    className="group p-2 sm:p-3 bg-white rounded-xl border border-red-100/50 shadow-sm 
                    hover:shadow-xl hover:border-red-200 transition-all duration-300 transform hover:-translate-y-1
                    backdrop-blur-sm backdrop-filter"
                  >
                    <p className="text-sm text-gray-800 font-medium group-hover:text-red-600 transition-colors">
                      {profession}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 space-y-3">
              <div className="relative h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl overflow-hidden shadow-xl shadow-gray-200/50 bg-white border border-gray-100 transform hover:scale-[1.02] transition-transform duration-300">
                <Image
                  src="/images/data/profesi.png"
                  alt="Grafik Kekhawatiran Terhadap Otomatisasi Pekerjaan"
                  fill
                  className="object-contain p-4"
                />
              </div>
              <div className="text-xs sm:text-sm text-gray-500 text-center">
                Sumber: <Link href="https://ourworldindata.org/artificial-intelligence" target="_blank" className="text-red-600 hover:text-red-700 underline">Our World in Data - Artificial Intelligence</Link>
              </div>
            </div>
          </div>

          {/* Unemployment Data Section */}
          <div className="space-y-8">
            <div className="grid lg:grid-cols-2 gap-4 md:gap-6 lg:gap-8 items-center">
              <div className="space-y-3">
                <div className="relative w-full h-[200px] sm:h-[250px] md:h-[300px] rounded-2xl overflow-hidden bg-white shadow-xl shadow-gray-200/50 border border-gray-100 transform hover:scale-[1.02] transition-transform duration-300">
                  <Image
                    src="/images/data/pengangguran.jpeg"
                    alt="Grafik Pengangguran Indonesia"
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <div className="text-xs sm:text-sm text-gray-500 text-center">
                  Sumber: <Link href="https://www.bps.go.id/id/pressrelease/2025/05/05/2432/tingkat-pengangguran-terbuka--tpt--sebesar-4-76-persen--rata-rata-upah-buruh-sebesar-3-09-juta-rupiah-.html" target="_blank" className="text-red-600 hover:text-red-700 underline">Badan Pusat Statistik (BPS) - Mei 2025</Link>
                </div>
              </div>
              <div className="space-y-4">
                <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">
                  Tantangan Ketenagakerjaan di Era Digital
                </h3>
                <p className="text-base text-gray-600 leading-relaxed">
                  Data BPS menunjukkan TPT sebesar 4,76% pada Februari 2025, dengan jumlah angkatan kerja mencapai 153,05 juta orang. 
                  Meskipun terjadi penurunan 0,06% dari tahun sebelumnya, transformasi digital yang pesat menuntut 
                  peningkatan kompetensi tenaga kerja dalam menghadapi era AI.
                </p>
              </div>
            </div>

            {/* PHK News Section with Carousel */}
            <div className="space-y-6">
              <div className="text-center max-w-3xl mx-auto">
                <h3 className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-3">
                  Fenomena PHK di Era Transformasi Digital
                </h3>
                <p className="text-base text-gray-600">
                  Beberapa perusahaan teknologi terkemuka telah melakukan penyesuaian tenaga kerja sebagai 
                  respons terhadap transformasi digital dan adopsi AI.
                </p>
              </div>

              {/* Desktop View */}
              <div className="hidden md:grid md:grid-cols-3 gap-4">
                {phkData.map((news) => (
                  <div
                    key={news.company}
                    className="group relative overflow-hidden rounded-xl bg-white shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 text-sm font-medium z-10">
                      TERKINI
                    </div>
                    <div className="aspect-[4/3] relative">
                      <Image
                        src={news.image}
                        alt={`Transformasi Digital ${news.company}`}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    </div>
                    <div className="relative p-3 bg-white">
                      <h4 className="font-bold text-base text-gray-900 mb-2">{news.company}</h4>
                      <p className="text-sm text-gray-600 mb-2">{news.description}</p>
                      <p className="text-sm font-medium text-red-600">{news.impacted}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Mobile Carousel */}
              <div className="relative md:hidden">
                <div className="overflow-hidden">
                  <div 
                    className="flex transition-transform duration-500 ease-in-out"
                    style={{ transform: `translateX(-${currentSlide * 100}%)` }}
                  >
                    {phkData.map((news) => (
                      <div
                        key={news.company}
                        className="w-full flex-shrink-0 px-2"
                      >
                        <div className="relative overflow-hidden rounded-xl bg-white shadow-lg">
                          <div className="absolute top-0 right-0 bg-red-600 text-white px-3 py-1 text-sm font-medium z-10">
                            TERKINI
                          </div>
                          <div className="aspect-[4/3] relative">
                            <Image
                              src={news.image}
                              alt={`Transformasi Digital ${news.company}`}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div className="p-3 bg-white">
                            <h4 className="font-bold text-base text-gray-900 mb-2">{news.company}</h4>
                            <p className="text-sm text-gray-600 mb-2">{news.description}</p>
                            <p className="text-sm font-medium text-red-600">{news.impacted}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="flex justify-center mt-3 space-x-2">
                  {phkData.map((_, index) => (
                    <button
                      key={index}
                      className={`w-2 h-2 rounded-full transition-colors duration-200 ${
                        index === currentSlide ? 'bg-red-600' : 'bg-gray-300'
                      }`}
                      onClick={() => setCurrentSlide(index)}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Government Response Section */}
          {/* <div className="relative mt-8 md:mt-12">
            <div className="absolute inset-0 bg-gradient-to-br from-red-50/30 via-white to-blue-50/30 rounded-2xl" />
            
            <div className="relative px-4 sm:px-6 py-6 md:py-8">
              <div className="text-center mb-6">
                <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-900 mb-3">
                  Dukungan Pemerintah untuk <span className="text-red-600">Indonesia Digital</span>
                </h3>
                <p className="text-sm sm:text-base text-gray-600 max-w-2xl mx-auto">
                  Pemerintah Indonesia berkomitmen mempersiapkan generasi muda menghadapi era digital melalui program pelatihan AI yang komprehensif.
                </p>
              </div>

              <div className="grid md:grid-cols-5 gap-4 md:gap-6 items-center max-w-4xl mx-auto">
                <div className="md:col-span-2 order-2 md:order-1">
                  <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden shadow-lg">
                    <Image
                      src="/images/bg-prabowo.jpg"
                      alt="Presiden Republik Indonesia"
                      fill
                      className="object-cover"
                      priority
                    />
                    <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-red-600 rounded-full flex items-center justify-center shadow-md">
                      <span className="text-white text-sm">🇮🇩</span>
                    </div>
                  </div>
                </div>

                <div className="md:col-span-3 order-1 md:order-2 space-y-4">
                  <div className="bg-white/70 backdrop-blur-sm rounded-lg p-4 shadow-md border border-red-100">
                    <h4 className="text-base sm:text-lg font-semibold text-gray-900 mb-3">
                      Visi Indonesia Maju di Era Digital
                    </h4>
                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      Transformasi digital memerlukan sumber daya manusia yang unggul dan siap menghadapi tantangan masa depan. Program AI MERAH PUTIH hadir sebagai langkah konkret mewujudkan Indonesia yang maju dan berdaya saing tinggi di kancah global.
                    </p>
                  </div>

                  <div className="text-center">
                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-red-600 to-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                      <span>Bersama Membangun Indonesia Digital</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div> */}

          {/* Final Call to Action */}
          <div className="relative mt-8 md:mt-12">
            {/* Simple Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-red-50/30 to-blue-50/30 rounded-2xl" />
            
            {/* Main Content */}
            <div className="relative px-6 py-8 text-center">
              <div className="max-w-2xl mx-auto space-y-4">
                <h3 className="text-2xl sm:text-3xl font-bold text-red-600">
                  Wujudkan Indonesia Maju di Era Digital!
                </h3>

                <p className="text-lg text-gray-700 font-medium">
                  Saatnya menciptakan jutaan lapangan kerja baru di bidang AI dan menjadikan Indonesia sebagai negara teknologi terdepan di dunia.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 