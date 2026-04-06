import styles from "./Produtos.module.css";

function Produtos() {
  const produtos = [
    {
      nome: "Globo Terrestre",
      desc: "Perfeito para estudos e decoração.",
      preco: "R$ 129,90",
      img: "https://http2.mlstatic.com/D_NQ_NP_939644-MLB94261163083_102025-O.webp"
    },
    {
      nome: "Mapa-Múndi Decorativo",
      desc: "Ideal para parede e aprendizado visual.",
      preco: "R$ 59,90",
      img: "https://d26lpennugtm8s.cloudfront.net/stores/001/157/803/products/11-189c7fe949a865fa5516060045361085-1024-1024.jpg"
    },
    {
      nome: "Kit Bandeiras",
      desc: "Aprenda países e capitais de forma divertida.",
      preco: "R$ 39,90",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRPQiIZib4rnBDLKZG9_G66XtrT4HRi3mZm_Q&s"
    },
    
    {
      nome: "Bússola",
      desc: "Essencial para aventuras e estudos.",
      preco: "R$ 49,90",
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSl8c6lvk7NaKDB1adR0ScCwhBiQK3xXpFWPA&s"
    },
  ];

  return (
    <div className={styles.container}>
      <h1>🛒 Produtos Geográficos</h1>
      <p>Explore itens incríveis para aprender geografia</p>

      <div className={styles.grid}>
        {produtos.map((item, index) => (
          <div className={styles.card} key={index}>
            <img src={item.img} alt={item.nome} />
            <h2>{item.nome}</h2>
            <p>{item.desc}</p>
            <span>{item.preco}</span>
            <button onClick={() => alert("Produto adicionado ao carrinho 🛒")}>
              Comprar
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Produtos;