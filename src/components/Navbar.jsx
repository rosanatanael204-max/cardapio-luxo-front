import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Detecta rolagem para aplicar blur e sombra
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fecha menu ao trocar de rota
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  return (
    <motion.nav
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all ${
        scrolled
          ? "bg-black/80 backdrop-blur-md shadow-lg border-b border-yellow-500/20"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
        {/* LOGO COM BRILHO ANIMADO */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.3 }}
          className="relative cursor-pointer select-none"
        >
          <Link
            to="/"
            className="text-3xl font-serif font-semibold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-yellow-200 to-yellow-600 animate-gradient-move"
          >
            Maison d’Or
          </Link>
          <style>
            {`
              @keyframes gradientMove {
                0% { background-position: 0% 50%; }
                50% { background-position: 100% 50%; }
                100% { background-position: 0% 50%; }
              }
              .animate-gradient-move {
                background-size: 300% 300%;
                animation: gradientMove 6s ease-in-out infinite;
              }
            `}
          </style>
        </motion.div>

        {/* LINKS DESKTOP */}
        <ul className="hidden md:flex space-x-10 text-white/80 font-medium tracking-wide">
          <li>
            <Link
              to="/"
              className="hover:text-yellow-500 transition-colors duration-300"
            >
              Início
            </Link>
          </li>
          <li>
            <Link
              to="/cardapio"
              className="hover:text-yellow-500 transition-colors duration-300"
            >
              Cardápio
            </Link>
          </li>
          <li>
            <Link
              to="/vinhos"
              className="hover:text-yellow-500 transition-colors duration-300"
            >
              Vinhos
            </Link>
          </li>
          <li>
            <a
              href="#reserva"
              className="hover:text-yellow-500 transition-colors duration-300"
            >
              Reservas
            </a>
          </li>
          <li>
            <a
              href="#contato"
              className="hover:text-yellow-500 transition-colors duration-300"
            >
              Contato
            </a>
          </li>
        </ul>

        {/* BOTÃO MOBILE */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-yellow-500 md:hidden focus:outline-none"
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="md:hidden bg-black/95 text-center py-8 space-y-6 border-t border-yellow-500/10"
          >
            {[
              { name: "Início", path: "/" },
              { name: "Cardápio", path: "/cardapio" },
              { name: "Vinhos", path: "/vinhos" },
              { name: "Reservas", path: "#reserva" },
              { name: "Contato", path: "#contato" },
            ].map((item) => (
              <motion.div
                key={item.name}
                whileHover={{ scale: 1.1 }}
                transition={{ duration: 0.2 }}
              >
                <Link
                  to={item.path}
                  className="block text-lg text-yellow-500 hover:text-yellow-400 transition"
                >
                  {item.name}
                </Link>
              </motion.div>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
