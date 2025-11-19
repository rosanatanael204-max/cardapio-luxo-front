import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { useState } from "react";

export default function Home() {
  const [form, setForm] = useState({ nome: "", email: "", data: "", pessoas: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Reserva solicitada por ${form.nome} para ${form.pessoas} pessoas em ${form.data}.`);
  };

  return (
    <div className="bg-[#0a0a0a] text-white overflow-hidden">
      {/* HERO / CAPA */}
      <section className="relative h-[90vh] flex flex-col justify-center items-center text-center bg-cover bg-center"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1601924579648-0d7e4b2e8c9f?auto=format&fit=crop&w=1950&q=80')" }}
      >
        <div className="absolute inset-0 bg-black/70" />
        <motion.div
          className="relative z-10"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <h1 className="text-5xl md:text-6xl font-serif text-yellow-500 mb-4 tracking-widest">
            Maison d’Or
          </h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Onde o sabor encontra a elegância.  
            Experimente uma noite inesquecível em nossa casa.
          </p>
          <a href="#reserva" className="bg-yellow-500 text-black font-semibold px-6 py-3 rounded-full hover:bg-yellow-600 transition">
            Reservar mesa
          </a>
        </motion.div>
      </section>

      {/* SEÇÃO DE RESERVAS */}
      <section id="reserva" className="py-20 bg-[#0c0c0c] text-center px-4">
        <motion.h2
          className="text-4xl font-serif text-yellow-500 mb-6"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Reserve sua experiência
        </motion.h2>
        <p className="text-white/60 max-w-2xl mx-auto mb-10">
          Faça sua reserva e descubra o prazer de uma gastronomia refinada, vinhos selecionados e um ambiente inesquecível.
        </p>

        <motion.form
          onSubmit={handleSubmit}
          className="max-w-lg mx-auto bg-black/50 border border-yellow-500/20 rounded-2xl p-8 backdrop-blur-md shadow-lg space-y-5"
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <input
            type="text"
            name="nome"
            placeholder="Seu nome"
            value={form.nome}
            onChange={handleChange}
            required
            className="w-full p-3 bg-transparent border-b border-yellow-500/40 text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition"
          />
          <input
            type="email"
            name="email"
            placeholder="Seu e-mail"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full p-3 bg-transparent border-b border-yellow-500/40 text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition"
          />
          <input
            type="date"
            name="data"
            value={form.data}
            onChange={handleChange}
            required
            className="w-full p-3 bg-transparent border-b border-yellow-500/40 text-white focus:outline-none focus:border-yellow-500 transition"
          />
          <input
            type="number"
            name="pessoas"
            placeholder="Número de pessoas"
            value={form.pessoas}
            onChange={handleChange}
            required
            min="1"
            className="w-full p-3 bg-transparent border-b border-yellow-500/40 text-white placeholder-white/40 focus:outline-none focus:border-yellow-500 transition"
          />
          <button
            type="submit"
            className="mt-4 w-full bg-gradient-to-r from-yellow-500 to-yellow-600 text-black font-semibold py-3 rounded-full hover:from-yellow-400 hover:to-yellow-500 transition-all"
          >
            Enviar Reserva
          </button>
        </motion.form>
      </section>

      {/* SEÇÃO DE CONTATO */}
      <section id="contato" className="py-20 bg-[#0a0a0a] border-t border-yellow-500/10 px-4">
        <motion.h2
          className="text-4xl font-serif text-yellow-500 mb-6 text-center"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Contato & Localização
        </motion.h2>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-10 text-white/80 text-center md:text-left">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-xl text-yellow-500 mb-4 font-semibold">Nosso Endereço</h3>
            <p className="flex items-center justify-center md:justify-start mb-2">
              <MapPin className="text-yellow-500 mr-2" size={18} />  
              Av. Trancredo Neves, 145 — Aracaju, SE
            </p>
            <p className="flex items-center justify-center md:justify-start mb-2">
              <Phone className="text-yellow-500 mr-2" size={18} />  
              (79) 99685-4383
            </p>
            <p className="flex items-center justify-center md:justify-start mb-2">
              <Mail className="text-yellow-500 mr-2" size={18} />  
              contato@maisondor.com.br
            </p>
            <p className="flex items-center justify-center md:justify-start">
              <Clock className="text-yellow-500 mr-2" size={18} />  
              Terça a Domingo — 18h às 00h
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <iframe
              title="Localização Maison d’Or"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3656.671746417081!2d-46.65657358447686!3d-23.58079246870566!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce59c6b2f24a4b%3A0x547ce0ef7b95c47a!2sAv.%20Champs-%C3%89lys%C3%A9es%2C%20888%20-%20S%C3%A3o%20Paulo!5e0!3m2!1spt-BR!2sbr!4v1690000000000!5m2!1spt-BR!2sbr"
              width="100%"
              height="250"
              style={{ border: "0", borderRadius: "12px" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
