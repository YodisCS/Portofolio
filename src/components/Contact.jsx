import React from "react";

export default function Contact({ lang }) {
  return (
    <section id="kontak" className="py-24 relative">
      <div className="max-w-3xl mx-6 md:mx-auto px-6 sm:px-8 text-center bg-primary/5 dark:bg-primary/10 rounded-[3rem] py-16 border border-primary/10 reveal">
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-gray-900 dark:text-white">
          {lang === "id" ? "Kontak Saya" : "Contact Me"}
        </h2>
        <p className="text-gray-600 dark:text-gray-400 mb-10 max-w-xl mx-auto text-lg">
          {lang === "id"
            ? "Punya ide brilian atau sekadar ingin ngobrol santai seputar web development? Jangan sungkan untuk menyapa melalui kontak di bawah ini."
            : "Have a brilliant idea or just want to chat about web development? Don't hesitate to reach out through the contacts below."}
        </p>

        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mb-12">
          <a
            href="mailto:yodis.spt@gmail.com"
            className="w-full sm:w-auto px-8 py-4 bg-primary text-white rounded-full font-bold shadow-lg shadow-primary/30 hover:bg-indigo-600 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
          >
            <i className="fa-solid fa-envelope text-xl"></i>
            <span className="flex flex-col text-left">
              <span className="text-xs font-normal opacity-80 uppercase tracking-wider">
                {lang === "id" ? "Email Saya" : "My Email"}
              </span>
              <span>yodis.spt@gmail.com</span>
            </span>
          </a>
          <a
            href="https://wa.me/6281234567890"
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto px-8 py-4 bg-white dark:bg-dark-card text-gray-900 dark:text-white border border-gray-200 dark:border-gray-700 rounded-full font-bold hover:border-green-500 hover:text-green-500 hover:-translate-y-1 transition-all flex items-center justify-center gap-3"
          >
            <i className="fa-brands fa-whatsapp text-xl text-green-500"></i>
            <span className="flex flex-col text-left">
              <span className="text-xs font-normal text-gray-500 uppercase tracking-wider">
                {lang === "id" ? "WhatsApp / Telp" : "WhatsApp / Call"}
              </span>
              <span>+62 812 3456 7890</span>
            </span>
          </a>
        </div>

        <div className="flex justify-center gap-4">
          <a
            href="https://github.com/YodisCS"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white hover:border-gray-900 hover:-translate-y-1 transition-all shadow-sm"
          >
            <i className="fa-brands fa-github text-xl"></i>
          </a>
          <a
            href="https://www.linkedin.com/in/yodis-saputra-07674b303"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 hover:border-blue-600 hover:-translate-y-1 transition-all shadow-sm"
          >
            <i className="fa-brands fa-linkedin-in text-xl"></i>
          </a>
          <a
            href="https://www.instagram.com/ysptttt"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-pink-600 hover:border-pink-600 hover:-translate-y-1 transition-all shadow-sm"
          >
            <i className="fa-brands fa-instagram text-xl"></i>
          </a>
          <a
            href="https://www.threads.net/@ysptttt"
            target="_blank"
            rel="noreferrer"
            className="w-12 h-12 rounded-full bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-black dark:hover:text-white hover:border-black dark:hover:border-white hover:-translate-y-1 transition-all shadow-sm"
          >
            <i className="fa-brands fa-threads text-xl"></i>
          </a>
        </div>
      </div>
    </section>
  );
}
