import React, { useState, useEffect } from "react";
import fotoProfil from "../assets/myprofil.jpg";

export default function Hero({ lang }) {
  const [typewriterText, setTypewriterText] = useState("");

  const typingTexts = {
    id: "Menghadirkan inovasi digital melalui pengembangan web yang terukur, responsif, dan berstandar industri. Berfokus pada arsitektur kode yang bersih untuk solusi jangka panjang.",
    en: "Delivering digital innovation through scalable, responsive, and industry-standard web development. Focusing on clean code architecture for long-term solutions.",
  };

  useEffect(() => {
    let currentText = "";
    let i = 0;
    setTypewriterText("");
    const fullText = typingTexts[lang];

    const typingInterval = setInterval(() => {
      if (i < fullText.length) {
        currentText += fullText.charAt(i);
        setTypewriterText(currentText);
        i++;
      } else {
        clearInterval(typingInterval);
      }
    }, 30);

    return () => clearInterval(typingInterval);
  }, [lang]);

  return (
    <section
      id="beranda"
      // REVISI: Mengurangi padding-top dan mengubah min-h-screen agar lebih fleksibel
      className="pt-32 pb-16 md:pt-48 md:pb-32 flex items-center min-h-[90vh] md:min-h-screen relative overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full z-10">
        <div className="flex flex-col-reverse md:flex-row items-center justify-between gap-8 md:gap-12">
          <div className="flex-1 text-center md:text-left mt-6 md:mt-0">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white dark:bg-dark-card shadow-sm border border-gray-100 dark:border-gray-700 mb-4 md:mb-6 reveal">
              <span className="text-2xl origin-bottom-right inline-block animate-wave">
                👋
              </span>
              <span className="font-semibold text-sm text-gray-700 dark:text-gray-300">
                {lang === "id" ? "Halo semua, saya" : "Hello everyone, I am"}
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-display font-bold text-gray-900 dark:text-white leading-tight mb-4 reveal delay-100">
              Yodis{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">
                Saputra.
              </span>
            </h1>

            <h2 className="text-lg md:text-2xl text-gray-600 dark:text-gray-400 font-medium mb-4 md:mb-6 reveal delay-200">
              Junior Web Developer
            </h2>

            {/* REVISI: Mengurangi min-h pada paragraf agar tidak memakan ruang kosong saat teks belum diketik */}
            <p className="text-sm md:text-lg text-gray-600 dark:text-gray-400 mb-8 md:mb-10 max-w-lg mx-auto md:mx-0 leading-relaxed reveal delay-300 min-h-[80px] md:min-h-[100px]">
              <span>{typewriterText}</span>
              <span className="animate-pulse border-r-2 border-primary ml-1"></span>
            </p>

            <div className="flex flex-wrap justify-center md:justify-start gap-4 reveal delay-300">
              <a
                href="#projek"
                className="px-8 py-3.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full font-semibold hover:bg-primary dark:hover:bg-secondary hover:-translate-y-1 transition-all duration-300 shadow-lg shadow-gray-900/20 dark:shadow-white/10"
              >
                {lang === "id" ? "Lihat Projek" : "View Projects"}
              </a>
              <a
                href="#kontak"
                className="px-8 py-3.5 bg-white dark:bg-dark-card text-gray-900 dark:text-white rounded-full font-semibold border border-gray-200 dark:border-gray-700 hover:border-primary dark:hover:border-secondary hover:text-primary dark:hover:text-secondary hover:-translate-y-1 transition-all duration-300 shadow-sm"
              >
                <i className="fa-regular fa-paper-plane mr-2"></i>{" "}
                {lang === "id" ? "Mari Ngobrol" : "Let's Chat"}
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center md:justify-end reveal delay-200">
            {/* REVISI: Mengatur ukuran foto agar lebih responsif di mobile mode desktop */}
            <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 group">
              <div className="absolute inset-0 bg-gradient-to-br from-primary to-secondary rounded-[2.5rem] md:rounded-[3rem] rotate-6 group-hover:rotate-12 transition-transform duration-500 opacity-80"></div>
              <div className="relative w-full h-full bg-white dark:bg-gray-800 rounded-[2.5rem] md:rounded-[3rem] overflow-hidden border-4 border-white dark:border-dark-bg shadow-xl transform -rotate-3 group-hover:rotate-0 transition-transform duration-500">
                <img
                  src={fotoProfil}
                  alt="Yodis Saputra"
                  className="w-full h-full object-cover object-top transform scale-105 group-hover:scale-100 transition-transform duration-500"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
