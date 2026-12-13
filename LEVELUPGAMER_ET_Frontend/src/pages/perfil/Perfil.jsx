import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Perfil.css';

const Perfil = () => {
  const navigate = useNavigate();

  const usuario = {
    nombre: 'Alex Mercer',
    email: 'alex.mercer@ejemplo.com',
    miembroDesde: 'Octubre 2025',
    direccion: 'Av. Tecnológica 404, Ciudad',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/PlaceholderLC.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original'
  };

  const pedidos = [
    { id: '#HW-9042', fecha: '04 Dic 2026', items: 'RTX 5080, Fuente 850W Modular', total: '$1,180.00', estado: 'Entregado' },
    { id: '#HW-8819', fecha: '19 Nov 2026', items: 'Teclado Mecánico 75%, Mouse Wireless', total: '$215.00', estado: 'Entregado' },
    { id: '#HW-8410', fecha: '02 Oct 2026', items: 'SSD NVMe 2TB Gen5, Cooler Líquido 360mm', total: '$340.00', estado: 'En camino' }
  ];

  return (
    <div className="perfil-page">
      <div className="perfil-wrapper">
        {/* Fila superior: Avatar (izq) + Datos del usuario (der) */}
        <div className="perfil-top">
          <div className="avatar-box">
            <div className="avatar-frame">
              <img src={usuario.avatar} alt={usuario.nombre} className="perfil-avatar" />
            </div>
          </div>

          <div className="datos-box">
            <div className="datos-header">
              <div>
                <h1 className="perfil-title">{usuario.nombre}</h1>
                <p className="perfil-subtitle">Cuenta verificada y activa</p>
              </div>
              <button
                type="button"
                className="btn-outline"
                onClick={() => navigate('/editar-perfil')}
              >
                Editar perfil
              </button>
            </div>

            <hr className="perfil-divider" />

            <div className="datos-grid">
              <div className="dato-item">
                <span className="dato-label">Correo electrónico</span>
                <span className="dato-value">{usuario.email}</span>
              </div>
              <div className="dato-item">
                <span className="dato-label">Miembro desde</span>
                <span className="dato-value">{usuario.miembroDesde}</span>
              </div>
              <div className="dato-item dato-full">
                <span className="dato-label">Dirección de envío</span>
                <span className="dato-value">{usuario.direccion}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Fila inferior: Lista de pedidos realizados */}
        <div className="pedidos-box">
          <h2 className="pedidos-title">Lista de pedidos realizados</h2>
          <hr className="perfil-divider" />

          <div className="pedidos-tabla-wrap">
            <table className="pedidos-tabla">
              <thead>
                <tr>
                  <th>Pedido</th>
                  <th>Fecha</th>
                  <th>Productos</th>
                  <th>Estado</th>
                  <th>Total</th>
                </tr>
              </thead>
              <tbody>
                {pedidos.map((pedido) => (
                  <tr key={pedido.id}>
                    <td className="pedido-id">{pedido.id}</td>
                    <td>{pedido.fecha}</td>
                    <td>{pedido.items}</td>
                    <td>
                      <span className={`estado-badge ${pedido.estado === 'Entregado' ? 'estado-ok' : 'estado-ruta'}`}>
                        {pedido.estado}
                      </span>
                    </td>
                    <td className="pedido-total">{pedido.total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Perfil;