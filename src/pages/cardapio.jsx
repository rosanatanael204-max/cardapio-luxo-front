export default function Cardapio() {
  const cardapio = {
    "Entradas Frias": [
      {
        nome: "Carpaccio de Filé Mignon",
        descricao: "Lâminas finas de filé, molho de alcaparras, rúcula e parmesão.",
        preco: "R$ 52,00",
        imagem: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?auto=format&fit=crop&w=800&q=80",
      },
      {
        nome: "Ceviche de Salmão",
        descricao: "Cubos de salmão marinado em limão siciliano e ervas frescas.",
        preco: "R$ 46,00",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.Dung0-d13kmvTrPtDoQOWgHaE8?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
    ],

    "Entradas Quentes": [
      {
        nome: "Bruschetta Clássica",
        descricao: "Pão italiano, tomate confit, azeite extravirgem e manjericão.",
        preco: "R$ 32,00",
        imagem: "https://blog.giallozafferano.com/stellaskitchen/wp-content/uploads/2022/01/Classic-italian-bruschetta-2-960x638.jpg",
      },
      {
        nome: "Mini Polvo Grelhado",
        descricao: "Tentáculos de polvo no azeite com purê de batata-doce e pimenta rosa.",
        preco: "R$ 59,00",
        imagem: "https://www.comidaereceitas.com.br/wp-content/uploads/2021/03/barbecue-grill-octopus-with-oregano-1.jpg",
      },
    ],

    "Saladas": [
      {
        nome: "Salada Mediterrânea",
        descricao: "Mix de folhas, azeitonas, queijo feta, tomates e azeite grego.",
        preco: "R$ 38,00",
        imagem: "https://tse4.mm.bing.net/th/id/OIP.mgmp_JfuW2tNQB7tiXuxXgHaE8?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Caesar Premium",
        descricao: "Alface romana, frango grelhado, parmesão e croutons crocantes.",
        preco: "R$ 42,00",
        imagem: "https://th.bing.com/th/id/R.3d6a6c7c65cf0a54ffc736eb90da6a67?rik=VMfwb4mrOp75Vw&pid=ImgRaw&r=0",
      },
    ],

    "Carnes Premium": [
      {
        nome: "Filé Mignon ao Molho Roti",
        descricao: "Purê de batatas trufado e legumes grelhados.",
        preco: "R$ 98,00",
        imagem: "https://tse4.mm.bing.net/th/id/OIP.IZJASLBmVzSPdhn8V0FRFgHaEK?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Picanha Angus",
        descricao: "Corte nobre grelhado com farofa de castanhas e vinagrete especial.",
        preco: "R$ 115,00",
        imagem: "https://blog-obahortifruti.redeoba.com.br/wp-content/uploads/2024/08/Picanha-Angus-em-uma-receita-especial-para-o-Dia-dos-Pais-1920x792px-1.jpg",
      },
    ],

    "Peixes & Frutos do Mar": [
      {
        nome: "Salmão Grelhado",
        descricao: "Com risoto de limão siciliano e molho de manteiga de ervas.",
        preco: "R$ 92,00",
        imagem: "https://diariodonordeste.verdesmares.com.br/image/contentid/policy:1.3271777:1661552221/Salm%C3%A3o.jpg?f=16x9&h=574&w=1020&$p$f$h$w=b1320a3",
      },
      {
        nome: "Camarão ao Creme de Coco",
        descricao: "Acompanha arroz com castanhas e purê de banana-da-terra.",
        preco: "R$ 108,00",
        imagem: "https://www.visiteobrasil.com.br/galerias/carac8-bahia-camarao-ao-coco/1283-020622-culinaria-baiana-camarao-ao-coco-foto-reproducao-receitas-e-comidas-com-brgr.jpg",
      },
    ],

    "Massas Artesanais": [
      {
        nome: "Ravioli de Ricota e Espinafre",
        descricao: "Com molho de manteiga, sálvia e parmesão fresco.",
        preco: "R$ 78,00",
        imagem: "https://static.wixstatic.com/media/540f1d_3fe65894eebe4cd2a932021d370cb8d7~mv2.jpg/v1/fill/w_767,h_576,al_c,lg_1,q_85/540f1d_3fe65894eebe4cd2a932021d370cb8d7~mv2.jpg",
      },
      {
        nome: "Fettuccine Alfredo",
        descricao: "Massa artesanal com molho cremoso de parmesão e noz-moscada.",
        preco: "R$ 72,00",
        imagem: "https://s2-receitas.glbimg.com/7ywa_GH92AgH5iHsomCbh0I0RRk=/1200x/smart/filters:cover():strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2023/R/u/J05jkAQBaiSuXZS4Yapw/fettuccine-alfredo-1400px-03.jpg",
      },
    ],

    "Risotos & Vegetarianos": [
      {
        nome: "Risoto de Funghi Secchi",
        descricao: "Arroz arbório com cogumelos e toque de vinho branco.",
        preco: "R$ 84,00",
        imagem: "https://www.al-bacio.it/wp-content/uploads/2023/09/Risotto-ai-funghi-secchi.jpg",
      },
      {
        nome: "Gnocchi de Batata-Doce",
        descricao: "Servido com molho de tomate rústico e manjericão fresco.",
        preco: "R$ 76,00",
        imagem: "https://www.receitasdeculinaria.tv/wp-content/uploads/2024/05/Receita-de-Gnocchi-de-batata-com-molho-de-tomate-de-Joana-Barrios-750x536.jpg",
      },
    ],

    "Sobremesas": [
      {
        nome: "Petit Gateau",
        descricao: "Bolo de chocolate com calda quente e sorvete artesanal.",
        preco: "R$ 39,00",
        imagem: "https://tse4.mm.bing.net/th/id/OIP.nsBF4tPXNooieI3rL4nUPQHaE8?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Cheesecake de Frutas Vermelhas",
        descricao: "Base crocante com cobertura artesanal de frutas vermelhas.",
        preco: "R$ 42,00",
        imagem: "https://togocongelados.com.br/wp-content/uploads/2022/05/Cheesecake-de-Frutas-Vermelhas-768x513.jpg",
      },
    ],

    "Bebidas & Coquetéis": [
      {
        nome: "Gin Tônica Premium",
        descricao: "Gin artesanal, tônica, limão siciliano e zimbro.",
        preco: "R$ 38,00",
        imagem: "https://www.trinkglaesermagazin.de/wp-content/uploads/2016/04/libbey-specials-gin-tonic-gallery-800x773.jpg",
      },
      {
        nome: "Clericot de Verão",
        descricao: "Vinho branco, frutas tropicais e toque de licor.",
        preco: "R$ 44,00",
        imagem: "https://th.bing.com/th/id/R.bf6094a0491c7befe1381d6f674516a1?rik=e4TpvvxUqRx1xw&riu=http%3a%2f%2f3.bp.blogspot.com%2f-zuVHBQGetX0%2fUuUS3Zyq7pI%2fAAAAAAAABQg%2fPHbQs55Duvk%2fs1600%2fclericot.jpg&ehk=SJ0VcQccm90QGsxsPHuWVhSfi3fPVTrzida%2fpiazf%2fM%3d&risl=&pid=ImgRaw&r=0",
      },
    ],

    "Cafés & Digestivos": [
      {
        nome: "Espresso Italiano",
        descricao: "Café intenso e encorpado, blend 100% arábica.",
        preco: "R$ 12,00",
        imagem: "https://tse1.explicit.bing.net/th/id/OIP.cLgUxNF8eljza6H1GqNYlQHaFj?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
      {
        nome: "Licor de Amêndoas",
        descricao: "Doce e aromático, servido gelado após o jantar.",
        preco: "R$ 28,00",
        imagem: "https://tse3.mm.bing.net/th/id/OIP.hmsc-BUk0zyEOW3KzMfllwHaF-?cb=ucfimgc2&rs=1&pid=ImgDetMain&o=7&rm=3",
      },
    ],
  };

  return (
    <div className="pt-28 bg-[#0c0c0c] min-h-screen text-white px-4 md:px-10 pb-20">
      <h1 className="text-5xl font-serif text-yellow-500 text-center mb-12">
        Cardápio  
      </h1>

      {Object.entries(cardapio).map(([categoria, pratos]) => (
        <section key={categoria} className="mb-16">
          <h2 className="text-3xl font-serif text-yellow-500 mb-6 capitalize border-b border-yellow-500/20 pb-2">
            {categoria}
          </h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {pratos.map((item) => (
              <div
                key={item.nome}
                className="bg-[#1a1a1a] rounded-2xl shadow-lg overflow-hidden hover:scale-[1.03] transition-transform duration-300"
              >
                <img
                  src={item.imagem}
                  alt={item.nome}
                  className="w-full h-56 object-cover"
                />
                <div className="p-5">
                  <h3 className="text-xl font-semibold text-yellow-400 mb-2">
                    {item.nome}
                  </h3>
                  <p className="text-white/70 text-sm mb-4">{item.descricao}</p>
                  <p className="text-yellow-500 font-bold">{item.preco}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
