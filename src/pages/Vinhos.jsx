export default function Vinhos() {
  const vinhos = {
    "Tintos": [
      {
        nome: "Cabernet Sauvignon Reserva",
        pais: "Chile",
        uva: "Cabernet Sauvignon",
        descricao: "Encorpado, com notas de frutas vermelhas, especiarias e leve toque de carvalho.",
        harmonizacao: "Perfeito com carnes vermelhas e massas com molho intenso.",
        preco: "R$ 189,00",
        imagem: "https://bargenial.com.br/wp-content/uploads/2024/12/image-26.png",
      },
      {
        nome: "Malbec Premium",
        pais: "Argentina",
        uva: "Malbec",
        descricao: "Aromas de ameixa, baunilha e chocolate. Taninos aveludados e final persistente.",
        harmonizacao: "Combina com grelhados, cordeiro e queijos curados.",
        preco: "R$ 215,00",
        imagem: "https://i0.wp.com/www.cafeviagem.com/wp-content/uploads/2020/04/Malbec-Brasil.jpg?fit=1800%2C990&ssl=1",
      },
      {
        nome: "Brunello di Montalcino DOCG",
        pais: "Itália",
        uva: "Sangiovese Grosso",
        descricao: "Complexo e elegante, com notas de frutas secas, couro e especiarias finas.",
        harmonizacao: "Ideal com carnes assadas e pratos com cogumelos.",
        preco: "R$ 780,00",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.1vwt6T6ioo-cO25Wi2RJfAHaHa?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
    ],

    "Brancos": [
      {
        nome: "Chardonnay Reserva",
        pais: "França",
        uva: "Chardonnay",
        descricao: "Equilibrado, com notas de maçã verde, manteiga e baunilha do carvalho francês.",
        harmonizacao: "Perfeito com peixes e massas leves.",
        preco: "R$ 178,00",
        imagem: "https://restaurante.polomar.com.br/wp-content/uploads/2023/12/don_guerino_reserva_chardonnay.jpg",
      },
      {
        nome: "Sauvignon Blanc",
        pais: "Nova Zelândia",
        uva: "Sauvignon Blanc",
        descricao: "Aromático e fresco, com toques de maracujá e ervas cítricas.",
        harmonizacao: "Ideal com saladas, queijos leves e frutos do mar.",
        preco: "R$ 162,00",
        imagem: "https://restaurante.polomar.com.br/wp-content/uploads/2019/11/argenta_sauvignon_blanc.jpg",
      },
    ],

    "Rosés": [
      {
        nome: "Rosé Provence",
        pais: "França",
        uva: "Grenache, Cinsault",
        descricao: "Seco, leve e refrescante, com aromas de morango e flores brancas.",
        harmonizacao: "Excelente com entradas, saladas e pratos leves.",
        preco: "R$ 145,00",
        imagem: "https://tse1.explicit.bing.net/th/id/OIP.MbnJK1qFqNoMZskV7wVsXAHaLH?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Rosé Pinot Noir",
        pais: "Chile",
        uva: "Pinot Noir",
        descricao: "Elegante e vibrante, com notas de framboesa e leve mineralidade.",
        harmonizacao: "Ideal para acompanhar queijos brancos e risotos de camarão.",
        preco: "R$ 132,00",
        imagem: "https://tse1.mm.bing.net/th/id/OIP.4OyqezQEP5k5uCZorZ3m_QHaJQ?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
    ],

    "Espumantes": [
      {
        nome: "Brut Champagne",
        pais: "França",
        uva: "Chardonnay, Pinot Noir",
        descricao: "Clássico francês, com bolhas finas e notas de brioche e frutas secas.",
        harmonizacao: "Perfeito para celebrações, ostras e frutos do mar.",
        preco: "R$ 820,00",
        imagem: "https://tse2.mm.bing.net/th/id/OIP.piilZksqYf_vFlDGyrlikwHaE7?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Prosecco DOC",
        pais: "Itália",
        uva: "Glera",
        descricao: "Leve e aromático, com notas de pera e flores brancas.",
        harmonizacao: "Excelente como aperitivo ou com canapés.",
        preco: "R$ 165,00",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.A1iIefgh6Rprhjf7lgeHGgHaG9?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
    ],

    "Sobremesa & Fortificados": [
      {
        nome: "Vinho do Porto Tawny 10 anos",
        pais: "Portugal",
        uva: "Touriga Nacional, Tinta Roriz",
        descricao: "Doce e encorpado, com notas de nozes, figos e chocolate.",
        harmonizacao: "Perfeito com sobremesas de chocolate ou queijos azuis.",
        preco: "R$ 390,00",
        imagem: "https://tse2.mm.bing.net/th/id/OIP.eAGmIAxizUV_IhauurTqNwHaE8?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Late Harvest Riesling",
        pais: "Alemanha",
        uva: "Riesling",
        descricao: "Doce e delicado, com acidez equilibrada e aroma de mel e damasco.",
        harmonizacao: "Excelente com tortas, frutas e queijos suaves.",
        preco: "R$ 210,00",
        imagem: "https://tse2.mm.bing.net/th/id/OIP.t1usHcKbyHbWXKGtt94NhwHaHa?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
    ],
  };

  return (
    <div className="pt-28 bg-[#0c0c0c] min-h-screen text-white px-4 md:px-10 pb-20">
      <h1 className="text-5xl font-serif text-yellow-500 text-center mb-12">
        Carta de Vinhos
      </h1>

      {Object.entries(vinhos).map(([categoria, lista]) => (
        <section key={categoria} className="mb-16">
          <h2 className="text-3xl font-serif text-yellow-500 mb-6 capitalize border-b border-yellow-500/20 pb-2">
            {categoria}
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {lista.map((vinho) => (
              <div
                key={vinho.nome}
                className="bg-[#1a1a1a] rounded-2xl shadow-lg overflow-hidden hover:scale-[1.03] transition-transform duration-300"
              >
                <img
                  src={vinho.imagem}
                  alt={vinho.nome}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                    {vinho.nome}
                  </h3>
                  <p className="text-white/60 text-sm italic mb-1">
                    {vinho.pais} • {vinho.uva}
                  </p>
                  <p className="text-white/70 text-sm mb-3">{vinho.descricao}</p>
                  <p className="text-white/60 text-xs mb-3">
                    Harmonização: {vinho.harmonizacao}
                  </p>
                  <p className="text-yellow-500 font-bold">{vinho.preco}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
