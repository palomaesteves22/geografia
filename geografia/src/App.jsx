import { BrowserRouter, Routes, Route } from "react-router-dom";

import Header from "./Components/Header";

import Home from "./pages/Home/home";
import Sobre from "./pages/Sobre/Sobre";
import Vitrine from "./pages/Vitrine/Vitrine";
import Cadastro from "./pages/Produtos/Produtos";
import Contato from "./pages/Contato/contato";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sobre" element={<Sobre />} />
        <Route path="/vitrine" element={<Vitrine />} />
        <Route path="/produtos" element={<Cadastro />} />
        <Route path="/contato" element={<Contato />} />

        {/* 404 */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;