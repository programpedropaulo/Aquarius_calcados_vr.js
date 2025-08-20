'use client';

import { useState } from 'react';

// ===== COMPONENTES (alias "@/") =====
import Chat_com_vendedor from '@/app/componentes/menu_de_icones_pagina_principal/Chat_com_vendedor/chat_com_vendedor';
import Busca from '@/app/componentes/menu_de_icones_pagina_principal/Funcao_de_pesquisa/buscar';
import Perfil from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/perfil';

import Pagina_de_ajuda from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_ajuda/Pagina_de_ajuda';
import Pagina_de_compras from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_compras/Pagina_de_compras';
import Pagina_de_configuracoes from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_configuracoes/pagina_de_configuracoes';
import Pagina_de_favoritos from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_favoritos/Pagina_de_favoritos';

import Pagina_novo_usuario from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/Pagina_de_cadastro_novo_usuario/Pagina_novo_usuario';
import Pagina_de_login from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_de_login/pagina_de_login';
import Pagina_do_usuario from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_de_usuario/pagina_do_usuario';

import Pagina_do_administrador from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/pagina_do_administrador';
import Configuracoes from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Admin_configuracoes/configuracoes';
import Cadastro_de_produtos from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Cadastro_de_produtos/cadastro_de_produtos';
import Relatorios from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Relatorios/Relatorios';
import Vendas_online from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Vendas_online/vendas_online';
import Caixa_finaceiro from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Ver_caixa_financeiro/Caixa_finaceiro';
import Estoque from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Ver_estoque/Estoque';

import Pagina_sobre_nos from '@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_sobre_nos/Pagina_sobre_nos';

// ===== SACOLA (três abas) =====
import SacolaCarrinho from '@/app/componentes/menu_de_icones_pagina_principal/Sacola/Sacola_carrinho/sacola_carrinho';
import SacolaSugestoes from '@/app/componentes/menu_de_icones_pagina_principal/Sacola/Sacola_das_sugestoes/Sacola_das_sugestoes';
import SacolaFavoritos from '@/app/componentes/menu_de_icones_pagina_principal/Sacola/Sacola_dos_favoritos/sacola_dos_favoritos';

// ===== MENUS ESCRITOS =====
import Pagina_feminina from '@/app/componentes/menu_escrito_pagina_principal/Pagina_feminino/Pagina_feminina';
import Pagina_masculino from '@/app/componentes/menu_escrito_pagina_principal/Pagina_masculino/Pagina_masculina';
import Pagina_novidades from '@/app/componentes/menu_escrito_pagina_principal/Pagina_novidades/Pagina_novidades';
import Pagina_promocoes from '@/app/componentes/menu_escrito_pagina_principal/Pagina_promocoes/pagina_de_promocoes';

// ===== IMAGENS (em /public) =====
const base = '/pagina_principal/Imagens';
const IMG = {
  logo:   `${base}/logo_aquarius-removebg-preview.png`,
  lupa:   `${base}/lupa_menu-removebg-preview.png`,
  sacola: `${base}/sacola_menu-removebg-preview.png`,
  perfil: `${base}/icone_perfil-removebg-preview.png`,
  chat:   `${base}/icone_de_chat-removebg-preview.png`,
};

// ===== TIPOS =====
type Pagina =
  | 'home' | 'Novidades' | 'Promoções' | 'Masculino' | 'Feminino' | 'SobreNos'
  | 'Ajuda' | 'Compras' | 'Configuracoes' | 'Favoritos'
  | 'Login' | 'NovoUsuario' | 'Usuario'
  | 'Admin' | 'Admin_Config' | 'Admin_Cadastro' | 'Admin_Relatorios'
  | 'Admin_Vendas' | 'Admin_Caixa' | 'Admin_Estoque';

type Ativo = null | 'pesquisa' | 'sacola' | 'perfil';

// ===== OVERLAY DA SACOLA (tabs internas) =====
function SacolaOverlay({ onClose }: { onClose: () => void }) {
  const [aba, setAba] = useState<'carrinho' | 'favoritos' | 'sugestoes'>('carrinho');

  const renderAba = () => {
    switch (aba) {
      case 'carrinho':  return <SacolaCarrinho />;
      case 'favoritos': return <SacolaFavoritos />;
      case 'sugestoes': return <SacolaSugestoes />;
    }
  };

  return (
    <div className="sacola-overlay">
      <div className="sacola-header">
        <strong>Sacola</strong>
        <div className="tabs">
          <button className={aba === 'carrinho' ? 'active' : ''} onClick={() => setAba('carrinho')}>Carrinho</button>
          <button className={aba === 'favoritos' ? 'active' : ''} onClick={() => setAba('favoritos')}>Favoritos</button>
          <button className={aba === 'sugestoes' ? 'active' : ''} onClick={() => setAba('sugestoes')}>Sugestões</button>
        </div>
        <button className="close" onClick={onClose}>✖</button>
      </div>
      <div className="sacola-body">{renderAba()}</div>
    </div>
  );
}

// ===== PAGE =====
export default function Home() {
  const [pagina, setPagina] = useState<Pagina>('home');
  const [ativo, setAtivo] = useState<Ativo>(null);
  const [mostrarChat, setMostrarChat] = useState(false);

  const toggleAtivo = (nome: Exclude<Ativo, null>) =>
    setAtivo(prev => (prev === nome ? null : nome));

  const renderConteudo = () => {
    switch (pagina) {
      case 'Novidades':         return <Pagina_novidades />;
      case 'Promoções':         return <Pagina_promocoes />;
      case 'Masculino':         return <Pagina_masculino />;
      case 'Feminino':          return <Pagina_feminina />;
      case 'SobreNos':          return <Pagina_sobre_nos />;

      case 'Ajuda':             return <Pagina_de_ajuda />;
      case 'Compras':           return <Pagina_de_compras />;
      case 'Configuracoes':     return <Pagina_de_configuracoes />;
      case 'Favoritos':         return <Pagina_de_favoritos />;

      case 'Login':             return <Pagina_de_login />;
      case 'NovoUsuario':       return <Pagina_novo_usuario />;
      case 'Usuario':           return <Pagina_do_usuario />;

      case 'Admin':             return <Pagina_do_administrador />;
      case 'Admin_Config':      return <Configuracoes />;
      case 'Admin_Cadastro':    return <Cadastro_de_produtos />;
      case 'Admin_Relatorios':  return <Relatorios />;
      case 'Admin_Vendas':      return <Vendas_online />;
      case 'Admin_Caixa':       return <Caixa_finaceiro />;
      case 'Admin_Estoque':     return <Estoque />;

      default:                  return <h2>Bem-vindo à Aquarius Calçados</h2>;
    }
  };

  return (
    <>
      {/* HEADER */}
      <header className="top-bar">
        <div className="header-content">
          <img src={IMG.logo} alt="Logo Aquarius" className="logo_aquarius" />
          <div className="divisor-logo-menu" />

          <nav className="menu">
            <ul>
              <li onClick={() => setPagina('Novidades')}>Novidades</li>
              <li onClick={() => setPagina('Promoções')}>Promoções</li>
              <li onClick={() => setPagina('Masculino')}>Masculino</li>
              <li onClick={() => setPagina('Feminino')}>Feminino</li>
              {/* Removido: <li onClick={() => setPagina('SobreNos')}>Sobre nós</li> */}
            </ul>
          </nav>

          <div className="header-icons">
            <img src={IMG.lupa}   alt="Buscar"            onClick={() => toggleAtivo('pesquisa')} />
            <img src={IMG.chat}   alt="Chat com vendedor" onClick={() => setMostrarChat(true)} />
            <img src={IMG.sacola} alt="Sacola"            onClick={() => toggleAtivo('sacola')} />
            <div className="divisor-linha-perfil" />
            <img src={IMG.perfil} alt="Perfil" className="perfil_do_usuario" onClick={() => toggleAtivo('perfil')} />
          </div>
        </div>

        {/* Janelas flutuantes */}
        {ativo === 'pesquisa' && <Busca />}
        {ativo === 'perfil'   && (
          <Perfil onOpen={(destino: Pagina) => setPagina(destino)} onClose={() => setAtivo(null)} />
        )}
        {ativo === 'sacola'   && <SacolaOverlay onClose={() => setAtivo(null)} />}
        {mostrarChat && <Chat_com_vendedor onClose={() => setMostrarChat(false)} />}
      </header>

      {/* CONTEÚDO */}
      <main className="conteudo">{renderConteudo()}</main>
    </>
  );
}
