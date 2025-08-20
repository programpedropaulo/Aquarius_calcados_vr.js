'use client'

import { useState } from 'react'

const base = '/pagina_principal/Imagens'
const IMG = {
  logo:   `${base}/logo_aquarius-removebg-preview.png`,
  lupa:   `${base}/lupa_menu-removebg-preview.png`,
  sacola: `${base}/sacola_menu-removebg-preview.png`,
  perfil: `${base}/icone_perfil-removebg-preview.png`,
  chat:   `${base}/icone_de_chat-removebg-preview.png`,
}

export default function Home() {
  const [pagina, setPagina] = useState<'home' | 'Novidades' | 'Promoções' | 'Masculino' | 'Feminino'>('home')
  const [ativo, setAtivo]   = useState<null | 'pesquisa' | 'sacola' | 'perfil'>(null)
  const [mostrarChat, setMostrarChat] = useState(false)

  const toggleAtivo = (nome: 'pesquisa' | 'sacola' | 'perfil') =>
    setAtivo(prev => (prev === nome ? null : nome))

  return (
    <>
      {/* HEADER */}
      <header className="top-bar">
        <div className="header-content">
          {/* Logo */}
          <img src={IMG.logo} alt="Logo Aquarius" className="logo_aquarius" />

          {/* Divisor entre logo e menu */}
          <div className="divisor-logo-menu" />

          {/* Menu escrito */}
          <nav className="menu">
            <ul>
              <li onClick={() => setPagina('Novidades')}>Novidades</li>
              <li onClick={() => setPagina('Promoções')}>Promoções</li>
              <li onClick={() => setPagina('Masculino')}>Masculino</li>
              <li onClick={() => setPagina('Feminino')}>Feminino</li>
            </ul>
          </nav>

          {/* Ícones do header */}
          <div className="header-icons">
            <img src={IMG.lupa}   alt="Buscar"            onClick={() => toggleAtivo('pesquisa')} />
            <img src={IMG.chat}   alt="Chat com vendedor" onClick={() => setMostrarChat(true)} />
            <img src={IMG.sacola} alt="Sacola"            onClick={() => toggleAtivo('sacola')} />
            <div className="divisor-linha-perfil" />
            <img src={IMG.perfil} alt="Perfil" className="perfil_do_usuario" onClick={() => toggleAtivo('perfil')} />
          </div>
        </div>

        {/* Janelas simples pra teste (substitui depois) */}
        {ativo === 'pesquisa' && (
          <div className="container py-3">
            <div className="alert alert-secondary d-flex justify-content-between">
              <span>Pesquisa</span>
              <button className="btn btn-sm btn-outline-dark" onClick={() => setAtivo(null)}>Fechar</button>
            </div>
          </div>
        )}
        {ativo === 'sacola' && (
          <div className="container py-3">
            <div className="alert alert-secondary d-flex justify-content-between">
              <span>Sacola</span>
              <button className="btn btn-sm btn-outline-dark" onClick={() => setAtivo(null)}>Fechar</button>
            </div>
          </div>
        )}
        {ativo === 'perfil' && (
          <div className="container py-3">
            <div className="alert alert-secondary d-flex justify-content-between">
              <span>Perfil</span>
              <button className="btn btn-sm btn-outline-dark" onClick={() => setAtivo(null)}>Fechar</button>
            </div>
          </div>
        )}
        {mostrarChat && (
          <div className="container py-3">
            <div className="alert alert-dark d-flex justify-content-between">
              <span>Chat com vendedor</span>
              <button className="btn btn-sm btn-outline-light" onClick={() => setMostrarChat(false)}>Fechar</button>
            </div>
          </div>
        )}
      </header>

      {/* CONTEÚDO / HERO */}
      <main className="conteudo">
        <section className="container text-center">
          <h1 className="display-5 fw-bold text-light">Aquarius Calçados</h1>
          <p className="lead text-light-50">Seu e-commerce em Next.js com Bootstrap</p>
          <div className="mt-3">
            <button className="btn btn-primary me-2" onClick={() => setPagina('Novidades')}>Ver novidades</button>
            <button className="btn btn-outline-light" onClick={() => setPagina('Promoções')}>Promoções</button>
          </div>
        </section>
      </main>
    </>
  )
}
