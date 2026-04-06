import { useState } from "react";
import styles from "./Contato.module.css";

function Contato() {
  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [mensagem, setMensagem] = useState("");
  const [erro, setErro] = useState("");
  const [sucesso, setSucesso] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!nome || !email || !mensagem) {
      setErro("Preencha todos os campos!");
      setSucesso("");
      return;
    }

    if (!email.includes("@")) {
      setErro("Email inválido!");
      setSucesso("");
      return;
    }

    if (mensagem.length < 10) {
      setErro("Mensagem deve ter no mínimo 10 caracteres!");
      setSucesso("");
      return;
    }

    setErro("");
    setSucesso("Mensagem enviada com sucesso!");
  }

  return (
    <div className={styles.container}>
      <h1>Fale Conosco</h1>

      {/* 📌 SEU CONTATO REAL */}
      <div className={styles.info}>
        <p>📧 Email: seuemail@gmail.com</p>
        <p>📍 Atendimento online - GeoMundo</p>
      </div>

      {/* 📝 FORMULÁRIO */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Seu nome"
          onChange={(e) => setNome(e.target.value)}
        />

        <input
          type="email"
          placeholder="Seu email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Digite sua mensagem"
          onChange={(e) => setMensagem(e.target.value)}
        />

        <button type="submit">Enviar</button>
      </form>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {sucesso && <p style={{ color: "green" }}>{sucesso}</p>}
    </div>
  );
}

export default Contato;