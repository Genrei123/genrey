// components/shared/Footer.tsx
"use client";

import { motion } from "framer-motion";
import SocialIcon from "@/app/components/shared/SocialIcon";

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/Genrei123" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/genrey-cristobal-9b0056267/" },
  { label: "Mail", href: "mailto:genreycristobal03@gmail.com" },
];

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-500 py-8">
      <div className="container mx-auto px-4 text-center">
        <p>© {new Date().getFullYear()} Genrey O. Cristobal. All rights reserved.</p>
        <div className="mt-5 flex justify-center items-center space-x-6">
          {SOCIAL_LINKS.map(({ label, href }) => {
            const isExternal = href.startsWith("http");

            return (
              <motion.a
                key={label}
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noreferrer noopener" : undefined}
                className="text-gray-400 hover:text-cyan-400 transition-colors duration-300"
                whileHover={{ y: -3, scale: 1.1 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <span className="sr-only">{label}</span>
                <SocialIcon label={label} className="h-6 w-6" />
              </motion.a>
            );
          })}
        </div>
      </div>
    </footer>
  );
};

export default Footer;