import React, { useState } from "react";

export default function Navbar({
  lang,
  toggleLang,
  isDarkMode,
  toggleDarkMode,
}) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <>
      <div
        className="fixed w-full z-50 top-4 px-4 flex justify-center transition-all duration-300"
        id="navbar-container"
      >
        <nav className="bg-white/80 dark:bg-dark-card/80 backdrop-blur-lg border border-gray-200 dark:border-gray-700 rounded-full px-6 py-3 flex items-center justify-between w-full max-w-4xl transition-all duration-300 nav-scrolled">
          <a href="#" className="flex items-center group">
            <span className="text-2xl font-display font-bold text-gray-900 dark:text-white transition-colors duration-300">
              Yodis<span className="text-primary">.</span>
            </span>
          </a>

          <div className="hidden md:flex space-x-8 items-center text-sm font-semibold text-gray-600 dark:text-gray-300">
            <a
              href="#beranda"
              className="hover:text-primary dark:hover:text-secondary transition-colors"
            >
              {lang === "id" ? "Halo!" : "Hello!"}
            </a>
            <a
              href="#tentang"
              className="hover:text-primary dark:hover:text-secondary transition-colors"
            >
              {lang === "id" ? "Tentang" : "About"}
            </a>
            <a
              href="#skill"
              className="hover:text-primary dark:hover:text-secondary transition-colors"
            >
              {lang === "id" ? "Skill" : "Skills"}
            </a>
            <a
              href="#projek"
              className="hover:text-primary dark:hover:text-secondary transition-colors"
            >
              {lang === "id" ? "Projek" : "Projects"}
            </a>
            <a
              href="#kontak"
              className="hover:text-primary dark:hover:text-secondary transition-colors"
            >
              {lang === "id" ? "Kontak" : "Contact"}
            </a>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={toggleLang}
              className="hidden md:flex items-center justify-center w-10 h-10 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-bold hover:bg-primary dark:hover:bg-secondary transition-colors shadow-sm"
              title="Ganti Bahasa"
            >
              <span>{lang === "id" ? "ID" : "EN"}</span>
            </button>
            <button
              onClick={toggleDarkMode}
              className="w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:text-primary dark:hover:text-secondary transition-colors shadow-sm"
            >
              <i
                className={`fa-solid ${isDarkMode ? "fa-sun" : "fa-moon"}`}
              ></i>
            </button>
            <button
              onClick={toggleMenu}
              className="md:hidden w-10 h-10 rounded-full bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300"
            >
              <i className="fa-solid fa-bars"></i>
            </button>
          </div>
        </nav>
      </div>

      <div
        className={`fixed inset-0 z-40 bg-white/95 dark:bg-dark-bg/95 backdrop-blur-sm flex-col items-center justify-center space-y-8 text-2xl font-display font-bold text-gray-900 dark:text-white transform transition-transform ${isMenuOpen ? "flex" : "hidden"}`}
      >
        <button
          onClick={toggleMenu}
          className="absolute top-8 right-8 text-3xl text-gray-500 hover:text-primary"
        >
          <i className="fa-solid fa-times"></i>
        </button>
        <a
          href="#beranda"
          onClick={toggleMenu}
          className="hover:text-primary transition-colors"
        >
          {lang === "id" ? "Halo!" : "Hello!"}
        </a>
        <a
          href="#tentang"
          onClick={toggleMenu}
          className="hover:text-primary transition-colors"
        >
          {lang === "id" ? "Tentang Saya" : "About Me"}
        </a>
        <a
          href="#skill"
          onClick={toggleMenu}
          className="hover:text-primary transition-colors"
        >
          {lang === "id" ? "Skill & Tools" : "Skills & Tools"}
        </a>
        <a
          href="#projek"
          onClick={toggleMenu}
          className="hover:text-primary transition-colors"
        >
          {lang === "id" ? "Projek" : "Projects"}
        </a>
        <a
          href="#kontak"
          onClick={toggleMenu}
          className="hover:text-primary transition-colors"
        >
          {lang === "id" ? "Kontak" : "Contact"}
        </a>
        <button
          onClick={() => {
            toggleLang();
            toggleMenu();
          }}
          className="px-8 py-3 mt-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-xl flex items-center gap-2"
        >
          <i className="fa-solid fa-language"></i>{" "}
          {lang === "id" ? "Switch to English" : "Ganti ke Indonesia"}
        </button>
      </div>
    </>
  );
}
