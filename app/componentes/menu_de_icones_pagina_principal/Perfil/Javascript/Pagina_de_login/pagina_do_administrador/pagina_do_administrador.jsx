"use client";

import { useState } from "react";

import CadastrarProduto from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Cadastro_de_produtos/cadastro_de_produtos";
import Estoque from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Ver_estoque/Estoque";
import Caixa from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Ver_caixa_financeiro/Caixa_finaceiro";
import VendasOnline from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Vendas_online/vendas_online";
import Relatorios from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Relatorios/Relatorios";
import Configuracoes from "@/app/componentes/menu_de_icones_pagina_principal/Perfil/Javascript/Pagina_de_login/pagina_do_administrador/Admin_configuracoes/configuracoes";

// Nada de auto-import de si mesmo aqui

export default function Pagina_do_administrador() {
  const [abaAtiva, setAbaAtiva] = useState("menu");

  const voltarParaMenu = () => setAbaAtiva("menu");

  const renderAba = () => {
    switch (abaAtiva) {
      case "cadastro":   return <CadastrarProduto />;
      case "estoque":    return <Estoque />;
      case "caixa":      return <Caixa />;
      case "vendas":     return <VendasOnline />;
      case "relatorios": return <Relatorios />;
      case "config":     return <Configuracoes />;
      default:
        return (
          <div className="admin-menu">
            <h3>Painel do Administrador</h3>
            <div className="grid-botoes">
              <button onClick={() => setAbaAtiva("cadastro")}>Cadastro de Produtos</button>
              <button onClick={() => setAbaAtiva("estoque")}>Estoque</button>
              <button onClick={() => setAbaAtiva("caixa")}>Caixa</button>
              <button onClick={() => setAbaAtiva("vendas")}>Vendas Online</button>
              <button onClick={() => setAbaAtiva("relatorios")}>Relatórios</button>
              <button onClick={() => setAbaAtiva("config")}>Configurações</button>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="pagina-admin">
      {abaAtiva !== "menu" && (
        <button className="btn-voltar" onClick={voltarParaMenu}>← Voltar</button>
      )}
      {renderAba()}
    </div>
  );
}
