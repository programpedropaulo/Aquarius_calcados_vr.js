import React, { useState, useRef } from "react";
import styles from "@/assets/menu_de_icones_pagina_principal/menu_perfil/assets_menu_perfil/Login/criar_usuario/criar_usuario.module.css";

const REGISTER_ENDPOINT = "/api/cadastrar.php";

export default function Pagina_novo_usuario({ onVoltar }) {
  const [erro, setErro] = useState("");
  const [mostrarSenha, setMostrarSenha] = useState(false);

  const formRef = useRef(null);
  const senhaRef = useRef(null);
  const confirmarRef = useRef(null);

  const handleValidate = (e) => {
    setErro("");
    const form = formRef.current;
    const nome = form.nome.value.trim();
    const usuario = form.usuario.value.trim();
    const email = form.email.value.trim();
    const senha = form.senha.value;
    const confirmar = form.confirmar_senha.value;

    if (!nome || !usuario || !email || !senha || !confirmar) {
      e.preventDefault(); return setErro("Preencha todos os campos.");
    }
    if (usuario.length < 4) {
      e.preventDefault(); return setErro("Usuário precisa ter pelo menos 4 caracteres.");
    }
    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(email)) {
      e.preventDefault(); return setErro("Use um e-mail @gmail.com para cadastro.");
    }
    if (senha.length < 6) {
      e.preventDefault(); return setErro("Senha precisa ter pelo menos 6 caracteres.");
    }
    if (senha !== confirmar) {
      e.preventDefault();
      setErro("As senhas não conferem.");
      setTimeout(() => confirmarRef.current?.focus(), 0);
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.wrap}>
        <h2 className={styles.title}>Cadastrar novo usuário</h2>
        <p className={styles.subtitle}>
          Use seu <strong>Gmail</strong> para contato/verificação. Depois o PHP valida e grava no banco.
        </p>

        {erro && <p className={styles.error}>{erro}</p>}

        <form
          ref={formRef}
          className={styles.form}
          action={REGISTER_ENDPOINT}
          method="POST"
          onSubmit={handleValidate}
          noValidate
        >
          <input type="hidden" name="origem" value="react-aquarius" />

          <div className={styles.columns}>
            {/* ESQUERDA */}
            <section className={styles.pane}>
              <input
                className={styles.input}
                type="text"
                name="nome"
                placeholder="Nome completo"
                autoComplete="name"
                required
              />
              <input
                className={styles.input}
                type="text"
                name="usuario"
                placeholder="Usuário (para login)"
                autoComplete="username"
                required
                minLength={4}
              />
              <input
                ref={senhaRef}
                className={styles.input}
                type={mostrarSenha ? "text" : "password"}
                name="senha"
                placeholder="Senha"
                autoComplete="new-password"
                required
                minLength={6}
              />
            </section>

            {/* DIREITA */}
            <section className={styles.pane}>
              <input
                className={styles.input}
                type="email"
                name="email"
                placeholder="E-mail (apenas @gmail.com)"
                autoComplete="email"
                required
                pattern="^[a-zA-Z0-9._%+-]+@gmail\\.com$"
                title="Digite um e-mail @gmail.com"
              />
              <input
                ref={confirmarRef}
                className={styles.input}
                type={mostrarSenha ? "text" : "password"}
                name="confirmar_senha"
                placeholder="Confirmar senha"
                autoComplete="new-password"
                required
                minLength={6}
              />
              <button
                type="button"
                className={styles.btnSecondary}
                onClick={() => setMostrarSenha(v => !v)}
              >
                {mostrarSenha ? "🙈 Ocultar senhas" : "👁️ Mostrar senhas"}
              </button>
            </section>
          </div>

          <div className={styles.actions}>
            <button className={styles.btnPrimary} type="submit">Cadastrar</button>
            <button className={styles.btnSecondary} type="button" onClick={() => onVoltar?.()}>
              ← Voltar para o login
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
