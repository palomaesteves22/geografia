import { Link } from "react-router-dom";

function Header() {
  return (
    <header>
      <h2>🌍 GeoMundo</h2>

      <nav>

        <Link to="/">   Home   </Link>

        <Link to="/sobre">    Sobre    </Link>

        <Link to="/vitrine">    Vitrine    </Link>

        <Link to="/contato">    Contato    </Link>

        <Link to="/produtos">    Produtos    </Link>

      </nav>
    </header>
  );
}

export default Header;