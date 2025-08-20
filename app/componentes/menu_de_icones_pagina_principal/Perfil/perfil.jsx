"use client";

export default function Perfil({ onOpen, onClose }) {
  return (
    <div className="perfil-overlay">
      <div className="perfil-card">
        <div className="perfil-header">
          <strong>Perfil</strong>
          <button className="close" onClick={onClose}>✖</button>
        </div>

        <ul className="perfil-menu">
          <li><button onClick={() => onOpen('Login')}>Login</button></li>
          <li><button onClick={() => onOpen('NovoUsuario')}>Criar conta</button></li>
          <li><button onClick={() => onOpen('Usuario')}>Minha conta</button></li>

          <hr />

          <li><button onClick={() => onOpen('Favoritos')}>Favoritos</button></li>
          <li><button onClick={() => onOpen('Compras')}>Minhas compras</button></li>
          <li><button onClick={() => onOpen('Configuracoes')}>Configurações</button></li>
          <li><button onClick={() => onOpen('Ajuda')}>Ajuda</button></li>

          <hr />

          <li><button onClick={() => onOpen('Admin')}>Área do administrador</button></li>
        </ul>
      </div>
    </div>
  );
}
