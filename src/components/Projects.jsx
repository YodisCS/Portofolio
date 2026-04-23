import React, { useState } from "react";

export default function Projects({ lang }) {
  const [activeBook, setActiveBook] = useState(null);

  const projectsData = [
    {
      id: 1,
      color: "bg-[#6a9bc3]", // Biru Muda
      techList: ["HTML", "CSS", "PHP Native"],
      titleId: "YosepFish E-Commerce",
      titleEn: "YosepFish E-Commerce",
      descId:
        "Platform e-commerce interaktif yang dirancang khusus untuk penjualan berbagai jenis ikan cupang berkualitas dari YosepFish. Dilengkapi keranjang dan checkout terintegrasi.",
      descEn:
        "An interactive e-commerce platform designed specifically for selling high-quality betta fish from YosepFish. Equipped with integrated cart and checkout.",
      year: "2025",
      categoryId: "E-Commerce",
      categoryEn: "E-Commerce",
      link: "https://yosepfish.page.gd",
    },
    {
      id: 2,
      color: "bg-[#4a7c9f]", // Biru Sedang Muda
      techList: ["Laravel", "MySQL", "Bootstrap"],
      titleId: "Sistem Inventaris",
      titleEn: "Inventory System",
      descId:
        "Sistem manajemen stok barang real-time untuk memantau pemasukan dan pengeluaran gudang. Memberikan notifikasi otomatis jika stok hampir habis.",
      descEn:
        "Real-time inventory management system to monitor incoming and outgoing warehouse items. Provides automatic notifications if stock is running low.",
      year: "2023",
      categoryId: "Alat Bisnis",
      categoryEn: "Business Tool",
      link: "#",
    },
    {
      id: 3,
      color: "bg-[#2b517d]", // Biru Tengah
      techList: ["PHP", "JavaScript", "Tailwind"],
      titleId: "Portal Berita Digital",
      titleEn: "Digital News Portal",
      descId:
        "Web portal berita yang cepat dan SEO friendly. Terdapat panel admin kustom (CMS) untuk mempermudah editor dalam penulisan dan pengelolaan artikel.",
      descEn:
        "Fast and SEO-friendly news portal. Includes a custom admin panel (CMS) to ease editors in writing and managing daily news articles.",
      year: "2024",
      categoryId: "Media",
      categoryEn: "Media",
      link: "#",
    },
    {
      id: 4,
      color: "bg-[#18537a]", // Biru Tua
      techList: ["React", "Tailwind CSS", "Vite"],
      titleId: "MindRest App",
      titleEn: "MindRest App",
      descId:
        "Aplikasi meditasi dan kesehatan mental yang menyediakan fitur jurnal harian, pelacak suasana hati (mood tracker), dan panduan relaksasi visual.",
      descEn:
        "Meditation and mental health app providing daily journal features, a mood tracker, and calming visual relaxation guides.",
      year: "2023",
      categoryId: "Kesehatan",
      categoryEn: "Health",
      link: "#",
    },
    {
      id: 5,
      color: "bg-[#0f1b3d]", // Biru Sangat Gelap
      techList: ["Node.js", "Express", "MongoDB"],
      titleId: "Smart POS",
      titleEn: "Smart POS",
      descId:
        "Aplikasi kasir (Point of Sales) modern untuk memudahkan pencatatan transaksi UMKM. Mendukung scan barcode dan cetak struk via Bluetooth.",
      descEn:
        "Modern Point of Sales application to facilitate SME transaction recording. Supports barcode scanning and Bluetooth thermal receipt printing.",
      year: "2024",
      categoryId: "Finansial",
      categoryEn: "Financial",
      link: "#",
    },
  ];

  const handleBookClick = (id) => {
    setActiveBook(activeBook === id ? null : id);
  };

  return (
    <section
      id="projek"
      className="py-32 relative overflow-hidden bg-transparent transition-colors duration-300"
    >
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-tr from-primary/5 via-transparent to-blue-500/5 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-20 reveal">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white mb-4">
            {lang === "id" ? "Pustaka " : "My "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
              {lang === "id" ? "Projek" : "Projects"}
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg max-w-2xl mx-auto">
            {lang === "id"
              ? "Klik pada punggung buku di rak untuk membuka halaman dan melihat detail projek saya."
              : "Click on a book spine on the shelf to open the pages and see the details of my project."}
          </p>
        </div>

        <div className="relative max-w-6xl mx-auto flex flex-col items-center">
          <div className="absolute top-6 bottom-6 w-[98%] md:w-[95%] bg-black/5 dark:bg-white/5 rounded-t-xl shadow-inner z-0 border-x border-t border-black/5 dark:border-white/10"></div>
          <div className="relative flex flex-col md:flex-row items-end justify-center w-full z-10 px-4 md:px-10 pb-2 pt-12 md:pt-0 gap-2 md:gap-3 h-auto md:h-[420px]">
            {projectsData.map((proj) => {
              const isOpen = activeBook === proj.id;
              const isHiddenMobile =
                activeBook !== null && !isOpen ? "hidden md:flex" : "flex";

              return (
                <div
                  key={proj.id}
                  onClick={() => handleBookClick(proj.id)}
                  className={`relative cursor-pointer transition-all duration-700 ease-[cubic-bezier(0.4,0,0.2,1)] overflow-hidden shadow-[inset_-4px_0_15px_rgba(0,0,0,0.2),_5px_5px_20px_rgba(0,0,0,0.4)] flex-shrink-0
                    ${isHiddenMobile}
                    ${proj.color}
                    ${
                      isOpen
                        ? "w-full md:w-[750px] h-[480px] md:h-[450px] rounded-xl cursor-default flex-col md:flex-row shadow-[0_30px_50px_rgba(0,0,0,0.5)] z-50 transform md:-translate-y-4"
                        : "w-full md:w-20 h-20 md:h-[380px] rounded-md md:rounded-l-sm md:rounded-r-xl hover:-translate-y-4 hover:shadow-[0_20px_30px_rgba(0,0,0,0.3)] z-10"
                    }
                  `}
                >
                  <div
                    className={`absolute inset-0 flex md:flex-col items-center justify-between p-4 md:py-8 transition-opacity duration-300 ${isOpen ? "opacity-0 pointer-events-none" : "opacity-100"}`}
                  >
                    <div className="hidden md:block w-full h-1 border-t border-b border-white/20 mb-4"></div>

                    <div className="flex flex-col md:flex-row items-start md:items-center md:[writing-mode:vertical-lr] md:rotate-180 gap-1 md:gap-4 text-white w-full overflow-hidden">
                      <span className="font-bold text-base md:text-xl tracking-wider w-full truncate md:whitespace-nowrap">
                        {lang === "id" ? proj.titleId : proj.titleEn}
                      </span>
                      <span className="text-[10px] md:text-xs opacity-70 tracking-widest uppercase w-full truncate md:whitespace-nowrap">
                        {lang === "id" ? proj.categoryId : proj.categoryEn}
                      </span>
                    </div>

                    <div className="flex items-center md:flex-col gap-2 mt-auto">
                      <span className="text-white/60 font-mono text-xs md:text-sm md:[writing-mode:vertical-lr] md:rotate-180">
                        VOL. 0{proj.id}
                      </span>
                      <div className="hidden md:block w-full h-1 border-t border-b border-white/20 mt-4"></div>
                    </div>
                  </div>
                  <div
                    className={`absolute inset-0 flex flex-col md:flex-row bg-[#fdfbf7] dark:bg-gray-900 transition-opacity duration-700 delay-100 ${isOpen ? "opacity-100" : "opacity-0 pointer-events-none"}`}
                  >
                    <div
                      className={`hidden md:flex w-1/3 ${proj.color} p-8 flex-col justify-between relative shadow-[inset_-10px_0_20px_rgba(0,0,0,0.4)]`}
                    >
                      <div className="w-full h-full border border-white/20 rounded p-4 flex flex-col justify-center items-center text-center">
                        <i className="fa-solid fa-code text-4xl text-white/50 mb-6"></i>
                        <h3 className="text-white font-display font-bold text-2xl leading-snug">
                          {lang === "id" ? proj.titleId : proj.titleEn}
                        </h3>
                      </div>
                    </div>

                    <div className="flex-1 p-6 md:p-10 flex flex-col relative overflow-hidden">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveBook(null);
                        }}
                        className="absolute top-4 right-4 md:top-6 md:right-6 w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 dark:bg-gray-800 text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 transition-all z-20"
                      >
                        <i className="fa-solid fa-times"></i>
                      </button>

                      <div className="overflow-y-auto pr-2 custom-scrollbar h-full flex flex-col pt-2">
                        <div className="flex flex-wrap gap-2 mb-4">
                          <span className="text-xs font-bold px-3 py-1 bg-gray-200 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md">
                            <i className="fa-regular fa-calendar mr-1"></i>{" "}
                            {proj.year}
                          </span>
                          <span className="text-xs font-bold px-3 py-1 bg-primary/10 text-primary rounded-md">
                            {lang === "id" ? proj.categoryId : proj.categoryEn}
                          </span>
                        </div>

                        <h3 className="text-2xl md:text-3xl font-display font-bold text-gray-900 dark:text-white mb-4">
                          {lang === "id" ? proj.titleId : proj.titleEn}
                        </h3>

                        <div className="flex flex-wrap gap-2 mb-6">
                          {proj.techList.map((tech, idx) => (
                            <span
                              key={idx}
                              className="text-xs font-bold px-3 py-1 bg-gray-100 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-sm md:text-base mb-8">
                          {lang === "id" ? proj.descId : proj.descEn}
                        </p>

                        <div className="mt-auto pt-4 pb-2">
                          <a
                            href={proj.link}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => {
                              if (proj.link === "#") e.preventDefault();
                              e.stopPropagation();
                            }}
                            className={`w-max px-6 py-3 text-sm font-bold rounded-lg transition-all flex items-center gap-2 ${
                              proj.link === "#"
                                ? "bg-gray-200 dark:bg-gray-800 text-gray-400 cursor-not-allowed"
                                : "bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:-translate-y-1 hover:shadow-lg hover:shadow-gray-900/20"
                            }`}
                          >
                            {lang === "id" ? "Kunjungi Web" : "Visit Web"}
                            <i className="fa-solid fa-arrow-right"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="relative w-[105%] md:w-[100%] z-20">
            <div className="w-full h-6 bg-gradient-to-b from-gray-100 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-t-sm shadow-[inset_0_2px_5px_rgba(255,255,255,0.7)] dark:shadow-[inset_0_2px_5px_rgba(255,255,255,0.1)] border-t border-white dark:border-gray-600 backdrop-blur-md"></div>
            <div className="w-full h-5 bg-gray-400 dark:bg-gray-900 rounded-b-md shadow-[0_20px_40px_-10px_rgba(0,0,0,0.4)] border-b border-gray-500 dark:border-black"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
