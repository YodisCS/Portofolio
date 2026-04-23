import React from "react";

export default function Footer({ lang }) {
  return (
    <footer className="py-8 text-center text-gray-500 dark:text-gray-400 text-sm font-medium">
      <p>
        &copy; {new Date().getFullYear()} Yodis Saputra.{" "}
        {lang === "id" ? "Hak cipta dilindungi." : "All rights reserved."}
      </p>
    </footer>
  );
}
