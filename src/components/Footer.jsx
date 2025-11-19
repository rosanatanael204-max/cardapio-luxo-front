import { Instagram, Facebook, MapPin, Phone, Clock, Mail } from "lucide-react";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative bg-gradient-to-b from-black to-[#0a0a0a] text-white overflow-hidden border-t border-yellow-500/20">
      {/* LUZ DE FUNDO DOURADA */}
      <div className="absolute inset-0 bg-gradient-to-t from-yellow-600/10 via-transparent to-transparent blur-3xl" />

      <motion.div
        className="relative max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-10 text-center md:text-left"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        {/* COLUNA 1 - LOGO E SLOGAN */}
        <div>
          <motion.h2
            className="text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-yellow-600 mb-4"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.3 }}
          >
            Maison d’Or
          </motion.h2>
          <p className="text-white/70 italic leading-relaxed">
            “A elegância está nos detalhes.  
            O sabor, em cada instante.”
          </p>
          <p className="mt-6 text-sm text-white/50">
            Maison d’Or — Gastronomia e Vinhos de Alta Classe
          </p>
        </div>

        {/* COLUNA 2 - CONTATO */}
        <div>
          <h3 className="text-lg text-yellow-500 font-semibold mb-4 uppercase tracking-wider">
            Contato & Localização
          </h3>
          <ul className="space-y-3 text-white/70">
            <li>
              <MapPin className="inline-block mr-2 text-yellow-500" size={18} />
              Av. Trancredo Neves, 145 — Aracaju, SE
            </li>
            <li>
              <Phone className="inline-block mr-2 text-yellow-500" size={18} />
              (79) 99685-4383
            </li>
            <li>
              <Mail className="inline-block mr-2 text-yellow-500" size={18} />
              reservas@maisondor.com.br
            </li>
            <li>
              <Clock className="inline-block mr-2 text-yellow-500" size={18} />
              Terça a Domingo — 18h às 00h
            </li>
          </ul>
        </div>

        {/* COLUNA 3 - REDES SOCIAIS */}
        <div>
          <h3 className="text-lg text-yellow-500 font-semibold mb-4 uppercase tracking-wider">
            Siga a Maison
          </h3>
          <p className="text-white/60 mb-4">
            Acompanhe nossas experiências, eventos e seleções exclusivas.
          </p>
          <div className="flex justify-center md:justify-start gap-6">
            <motion.a
              href="https://www.instagram.com"
              target="_blank"
              whileHover={{ scale: 1.1 }}
              className="text-yellow-500 hover:text-yellow-400 transition"
            >
              <Instagram size={26} />
            </motion.a>
            <motion.a
              href="https://www.facebook.com"
              target="_blank"
              whileHover={{ scale: 1.1 }}
              className="text-yellow-500 hover:text-yellow-400 transition"
            >
              <Facebook size={26} />
            </motion.a>
            <motion.a
              href="https://maps.google.com"
              target="_blank"
              whileHover={{ scale: 1.1 }}
              className="text-yellow-500 hover:text-yellow-400 transition"
            >
              <MapPin size={26} />
            </motion.a>
          </div>
        </div>
      </motion.div>

      {/* LINHA DE ASSINATURA */}
      <div className="border-t border-yellow-500/10 mt-10">
        <p className="text-center text-sm text-white/50 py-6">
          © {new Date().getFullYear()} <span className="text-yellow-500 font-semibold">Maison d’Or</span> — Onde a arte de servir encontra o prazer de degustar.
        </p>
      </div>
    </footer>
  );
}
