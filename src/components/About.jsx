import React from "react";
import fotoAbout from "../assets/myprofil.jpg";
import fileCV from "../assets/CV_YodisSaputra.pdf";

export default function About({ lang }) {
  return (
    <section id="tentang" className="py-24 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 reveal">
        <div className="bg-white dark:bg-dark-card rounded-[2.5rem] p-8 md:p-14 shadow-xl shadow-gray-200/50 dark:shadow-black/20 border border-gray-100 dark:border-gray-800 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-secondary/10 rounded-bl-[100%]"></div>
          <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
            <div className="w-32 h-44 md:w-48 md:h-64 flex-shrink-0 rounded-[2rem] overflow-hidden border-4 border-white dark:border-dark-card shadow-2xl transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              <img
                src={fotoAbout}
                alt="Tentang Saya"
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
              />
            </div>
            <div>
              <h2 className="text-3xl font-display font-bold mb-4 text-gray-900 dark:text-white">
                {lang === "id" ? "Sedikit Tentang Saya" : "A Little About Me"}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-4">
                {lang === "id"
                  ? "Saya adalah Junior Web Developer yang berfokus pada pengembangan aplikasi web responsif dan berkinerja tinggi. Memiliki fondasi yang kuat dalam JavaScript, React, dan PHP, saya selalu antusias mengubah ide-ide kompleks menjadi produk digital yang intuitif."
                  : "I am a Junior Web Developer focused on developing responsive and high-performing web applications. With a strong foundation in JavaScript, React, and PHP, I am always enthusiastic about transforming complex ideas into intuitive digital products."}
              </p>
              <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed mb-8">
                {lang === "id"
                  ? "Sebagai pembelajar yang cepat, saya siap membawa dedikasi, logika pemrograman, dan kemampuan adaptasi saya ke dalam tim proyek yang dinamis."
                  : "As a fast learner, I am ready to bring my dedication, programming logic, and adaptability to a dynamic project team."}
              </p>
              <a
                href={fileCV}
                download="CV_YodisSaputra.pdf"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary to-secondary text-white rounded-full font-bold hover:shadow-lg hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300"
              >
                <i className="fa-solid fa-download"></i>{" "}
                {lang === "id" ? "Unduh CV" : "Download CV"}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
