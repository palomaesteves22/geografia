import styles from "./Home.module.css";

function Home() {
  return (
    <div className={styles.container}>
      <h1>🌍 GeoMundo</h1>
      <p>Explore o mundo sem sair de casa!</p>

      <img
        src="https://www.panoramamoveis.com.br/blog-wp/wp-content/uploads/2023/03/image-199.png"
        alt="Paisagem do mundo"
        className={styles.banner}
      />
    </div>
  );
}

export default Home;