"use client";

import { useState } from "react";

// IMPORTS (padronizados com "@/app/..." para bater com o page.tsx)
import Pagina_do_administrador from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/pagina_do_administrador";
import Pagina_novo_usuario from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/Pagina_de_cadastro_novo_usuario/Pagina_novo_usuario";

export default function Pagina_de_login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [logado, setLogado] = useState(false);
  const [mostrarCadastro, setMostrarCadastro] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();

    const emailAdmin = "AndreAquariusCalcadosVr";
    const senhaAdmin = "@VrCalcadosAquariusAndre";

    if (email === emailAdmin && senha === senhaAdmin) {
      setErro("");
      sessionStorage.setItem("usuario", "admin");
      setLogado(true);
    } else {
      setErro("Usuário ou senha incorretos");
    }
  };

  if (logado) return <Pagina_do_administrador />;
  if (mostrarCadastro)
    return <Pagina_novo_usuario onVoltar={() => setMostrarCadastro(false)} />;

  return (
    <div className="pagina-de-login">
      <div className="login-card">
        <h2 className="login-title">Login</h2>

        {erro && <p className="login-error">{erro}</p>}

        <form className="login-form" onSubmit={handleLogin}>
          <input
            className="login-input"
            type="text"
            placeholder="Usuário"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            className="login-input"
            type="password"
            placeholder="Senha"
            value={senha}
            onChange={(e) => setSenha(e.target.value)}
            required
          />

          <button className="btn-primary" type="submit">Entrar</button>

          <button
            className="btn-secondary"
            type="button"
            onClick={() => setMostrarCadastro(true)}
          >
            Cadastrar
          </button>
        </form>
      </div>
    </div>
  );
}
