import styles from "./Vitrine.module.css";
import { Link } from "react-router-dom";

function Vitrine() {
  return (
    <div className={styles.container}>

      {/* 🌍 HERO */}
      <section className={styles.hero}>
        <h1>🌍 Explore o Mundo</h1>
        <p>Descubra curiosidades incríveis sobre o planeta Terra</p>

        {/* ✅ BOTÃO CORRETO */}
        <Link to="/contato" className={styles.btn}>
          Fale conosco 📞
        </Link>
      </section>

      {/* 🌎 CARDS */}
      <section className={styles.grid}>

        <div className={styles.card}>
          <h2>🌎 Planeta Terra</h2>
          <p>A Terra é composta por cerca de 70% de água.</p>
        </div>

        <div className={styles.card}>
          <h2>🏔️ Monte Everest</h2>
          <p>Possui 8.848 metros e é o ponto mais alto do mundo.</p>
        </div>

        <div className={styles.card}>
          <h2>🌡️ Temperatura</h2>
          <p>-89,6°C já foram registrados na Antártica.</p>
        </div>

        <div className={styles.card}>
          <h2>🌍 Países</h2>
          <p>Existem cerca de 194 países no mundo.</p>
        </div>

        <div className={styles.card}>
          <h2>🌋 Curiosidade</h2>
          <p>O Everest cresce alguns milímetros por ano.</p>
        </div>

        <div className={styles.card}>
          <h2>🌊 Oceanos</h2>
          <p>Os oceanos cobrem a maior parte do planeta.</p>
        </div>

        <div className={styles.card}>
          <h2>🗺️ Menor País</h2>
          <p>O Vaticano é o menor país do mundo.</p>
        </div>

        <div className={styles.card}>
          <h2>🌪️ Fenômenos</h2>
          <p>Furacões podem ultrapassar 300 km/h.</p>
        </div>

      </section>

      {/* 💡 EXTRA */}
      <section className={styles.info}>
        <h2>💡 Você sabia?</h2>
        <p>
          O ponto mais distante do centro da Terra não é o Everest,
          mas o Monte Chimborazo!
        </p>
      </section>

    </div>
  );
}

export default Vitrine;