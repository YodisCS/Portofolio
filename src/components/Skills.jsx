import React, { useState } from "react";

export default function Skills({ lang }) {
  // State untuk melacak skill mana yang sedang diklik
  const [selectedSkill, setSelectedSkill] = useState(null);

  // Orbit Dalam (Teknologi Inti) - Ditambahkan deskripsi
  const innerSkills = [
    {
      name: "React.js",
      icon: "fa-react",
      color: "text-blue-500",
      descId:
        "Library JavaScript andalan saya untuk membangun antarmuka pengguna (UI) yang interaktif, cepat, dan berbasis komponen modular.",
      descEn:
        "My go-to JavaScript library for building interactive, fast, and modular component-based user interfaces.",
    },
    {
      name: "JavaScript",
      icon: "fa-js",
      color: "text-yellow-500",
      descId:
        "Bahasa pemrograman utama yang saya gunakan untuk memberikan nyawa, interaktivitas, dan logika kompleks pada setiap website.",
      descEn:
        "The core programming language I use to bring life, interactivity, and complex logic to every website.",
    },
    {
      name: "PHP",
      icon: "fa-php",
      color: "text-indigo-500",
      descId:
        "Bahasa scripting server-side yang tangguh untuk memproses logika bisnis, manajemen sisi server, dan pengolahan form.",
      descEn:
        "A robust server-side scripting language for processing business logic, server-side management, and form handling.",
    },
  ];

  // Orbit Luar (Fondasi & Tools) - Ditambahkan deskripsi
  const outerSkills = [
    {
      name: "HTML5",
      icon: "fa-html5",
      color: "text-orange-500",
      descId:
        "Kerangka dasar dari setiap proyek web saya, memastikan struktur konten yang semantik, SEO-friendly, dan aksesibel.",
      descEn:
        "The foundational framework of my web projects, ensuring semantic, SEO-friendly, and accessible content structure.",
    },
    {
      name: "CSS3",
      icon: "fa-css3-alt",
      color: "text-blue-500",
      descId:
        "Senjata saya untuk mendesain tata letak visual, warna, animasi, dan memastikan website tampil sempurna di semua ukuran layar (Responsif).",
      descEn:
        "My weapon for designing visual layouts, colors, animations, and ensuring websites look perfect on all screen sizes.",
    },
    {
      name: "Laravel",
      icon: "fa-laravel",
      color: "text-red-500",
      descId:
        "Framework PHP elegan yang sangat mempercepat pengembangan sistem backend dengan fitur keamanan dan arsitektur MVC yang rapi.",
      descEn:
        "An elegant PHP framework that greatly accelerates backend system development with robust security features and MVC architecture.",
    },
    {
      name: "MySQL",
      icon: "fa-database",
      type: "solid",
      color: "text-teal-500",
      descId:
        "Sistem manajemen basis data relasional (RDBMS) yang saya percaya untuk menyimpan dan mengelola aliran data aplikasi secara efisien.",
      descEn:
        "The relational database management system (RDBMS) I trust to store and manage application data flows efficiently.",
    },
    {
      name: "Git",
      icon: "fa-git-alt",
      color: "text-orange-600",
      descId:
        "Sistem kontrol versi mutlak untuk melacak setiap perubahan baris kode, mencadangkan proyek, dan berkolaborasi tanpa rasa takut.",
      descEn:
        "The absolute version control system to track every code change, backup projects, and collaborate without fear.",
    },
  ];

  return (
    <section
      id="skill"
      className="py-32 relative overflow-hidden bg-transparent"
    >
      {/* --- INJEKSI CSS UNTUK ANIMASI ORBIT --- */}
      <style>
        {`
          @keyframes spin-cw {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
          @keyframes spin-ccw {
            from { transform: translate(-50%, -50%) rotate(360deg); }
            to { transform: translate(-50%, -50%) rotate(0deg); }
          }
          .orbit-cw { animation: spin-cw 30s linear infinite; }
          .orbit-outer-cw { animation: spin-cw 45s linear infinite; }
          .orbit-ccw { animation: spin-ccw 30s linear infinite; }
          .orbit-outer-ccw { animation: spin-ccw 45s linear infinite; }
          @keyframes fadeIn {
            from { opacity: 0; transform: scale(0.9); }
            to { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
        `}
      </style>

      {/* Cahaya Latar Belakang */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-5xl h-[500px] bg-gradient-to-tr from-primary/10 to-blue-500/10 blur-[120px] rounded-full z-0 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col items-center">
        {/* Header Teks */}
        <div className="text-center mb-16 md:mb-20 reveal">
          <h2 className="text-4xl md:text-5xl font-display font-extrabold text-gray-900 dark:text-white mb-4">
            {lang === "id" ? "Ekosistem " : "Tech "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-indigo-600">
              {lang === "id" ? "Teknologi" : "Ecosystem"}
            </span>
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto text-lg mb-2">
            {lang === "id"
              ? "Semua keahlian ini mengorbit dan bekerja selaras untuk menciptakan solusi digital terbaik."
              : "All these skills orbit and work in harmony to create the best digital solutions."}
          </p>
          <div className="inline-block mt-2 px-4 py-1.5 bg-primary/10 border border-primary/20 text-primary rounded-full text-sm font-semibold animate-bounce">
            <i className="fa-solid fa-hand-pointer mr-2"></i>
            {lang === "id"
              ? "Klik teknologi di bawah untuk melihat detail"
              : "Click a tech below to see details"}
          </div>
        </div>

        {/* --- AREA TATA SURYA --- */}
        <div className="relative w-[340px] h-[340px] md:w-[600px] md:h-[600px] flex items-center justify-center scale-90 md:scale-100 reveal delay-100">
          {/* Garis Cincin Orbit */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[220px] h-[220px] md:w-[340px] md:h-[340px] border border-dashed border-gray-400/60 dark:border-gray-600/60 rounded-full z-0 pointer-events-none"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] h-[340px] md:w-[540px] md:h-[540px] border border-dashed border-gray-300/50 dark:border-gray-700/50 rounded-full z-0 pointer-events-none"></div>

          {/* --- PUSAT: GLOBE (Bumi) ATAU KARTU DETAIL --- */}
          <div
            className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-30 transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
              selectedSkill
                ? "w-[280px] md:w-[360px] min-h-[220px] p-6 rounded-3xl bg-white/95 dark:bg-gray-900/95 backdrop-blur-xl border border-gray-200 dark:border-gray-700 shadow-2xl"
                : "w-24 h-24 md:w-32 md:h-32 rounded-full bg-gradient-to-br from-blue-400 via-primary to-indigo-700 border-4 border-white/20 backdrop-blur-md shadow-[0_0_60px_rgba(99,102,241,0.5)]"
            }`}
          >
            {selectedSkill ? (
              // Tampilan Saat Detail Skill Terbuka
              <div className="flex flex-col items-center text-center w-full animate-fade-in">
                <button
                  onClick={() => setSelectedSkill(null)}
                  className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 hover:text-red-500 transition-colors shadow-sm"
                >
                  <i className="fa-solid fa-times"></i>
                </button>
                <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center mb-4 shadow-inner border border-gray-100 dark:border-gray-700">
                  <i
                    className={`fa-${selectedSkill.type || "brands"} ${selectedSkill.icon} text-3xl ${selectedSkill.color}`}
                  ></i>
                </div>
                <h3 className="text-xl md:text-2xl font-display font-bold text-gray-900 dark:text-white mb-2">
                  {selectedSkill.name}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {lang === "id" ? selectedSkill.descId : selectedSkill.descEn}
                </p>
              </div>
            ) : (
              // Tampilan Saat Idle (Globe)
              <i className="fa-solid fa-earth-americas text-5xl md:text-6xl text-white opacity-95 animate-pulse"></i>
            )}
          </div>

          {/* --- TULISAN ORBIT DALAM --- */}
          {innerSkills.map((skill, index) => {
            const delay = `-${(index * 30) / innerSkills.length}s`;
            // Pause orbit jika ada skill yang sedang dipilih agar user fokus membaca
            const playState = selectedSkill
              ? "[animation-play-state:paused]"
              : "";

            return (
              <div
                key={`inner-${index}`}
                className={`absolute top-1/2 left-1/2 w-[220px] h-[220px] md:w-[340px] md:h-[340px] orbit-cw pointer-events-none z-10 ${playState}`}
                style={{ animationDelay: delay }}
              >
                <div
                  className={`absolute top-0 left-1/2 orbit-ccw pointer-events-auto ${playState}`}
                  style={{ animationDelay: delay }}
                >
                  <button
                    onClick={() => setSelectedSkill(skill)}
                    className="flex items-center gap-2 md:gap-3 px-4 py-2 md:px-5 md:py-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 dark:border-gray-700 whitespace-nowrap hover:scale-110 hover:border-primary transition-all duration-300 cursor-pointer"
                  >
                    <i
                      className={`fa-${skill.type || "brands"} ${skill.icon} text-lg md:text-xl ${skill.color}`}
                    ></i>
                    <span className="font-bold text-gray-800 dark:text-gray-200 text-sm md:text-base">
                      {skill.name}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}

          {/* --- TULISAN ORBIT LUAR --- */}
          {outerSkills.map((skill, index) => {
            const delay = `-${(index * 45) / outerSkills.length}s`;
            const playState = selectedSkill
              ? "[animation-play-state:paused]"
              : "";

            return (
              <div
                key={`outer-${index}`}
                className={`absolute top-1/2 left-1/2 w-[340px] h-[340px] md:w-[540px] md:h-[540px] orbit-outer-cw pointer-events-none z-10 ${playState}`}
                style={{ animationDelay: delay }}
              >
                <div
                  className={`absolute top-0 left-1/2 orbit-outer-ccw pointer-events-auto ${playState}`}
                  style={{ animationDelay: delay }}
                >
                  <button
                    onClick={() => setSelectedSkill(skill)}
                    className="flex items-center gap-2 md:gap-3 px-4 py-2 md:px-5 md:py-2.5 bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-full shadow-lg border border-gray-200 dark:border-gray-700 whitespace-nowrap hover:scale-110 hover:border-primary transition-all duration-300 cursor-pointer"
                  >
                    <i
                      className={`fa-${skill.type || "brands"} ${skill.icon} text-lg md:text-xl ${skill.color}`}
                    ></i>
                    <span className="font-bold text-gray-800 dark:text-gray-200 text-sm md:text-base">
                      {skill.name}
                    </span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
