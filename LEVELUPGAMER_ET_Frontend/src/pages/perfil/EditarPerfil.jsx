import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './EditarPerfil.css';

const EditarPerfil = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    nombre: 'Alex Mercer',
    rol: 'Entusiasta de Hardware',
    email: 'alex.mercer@ejemplo.com',
    telefono: '+56 9 1234 5678',
    direccion: 'Av. Tecnológica 404, Ciudad',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/PlaceholderLC.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original',
    passwordActual: '',
    passwordNueva: '',
    confirmarPassword: ''
  });

  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setFormData((prev) => ({
        ...prev,
        avatar: imageUrl
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.passwordNueva && formData.passwordNueva !== formData.confirmarPassword) {
      setMensaje('Error: Las contraseñas nuevas no coinciden.');
      return;
    }
    setMensaje('Cambios guardados correctamente.');
    setTimeout(() => setMensaje(''), 4000);
  };

  return (
    <div className="editar-page">
      <form className="editar-wrapper" onSubmit={handleSubmit}>
        <div className="editar-top">
          <div className="avatar-box">
            <div className="avatar-frame">
              <img src={formData.avatar} alt={formData.nombre} className="editar-avatar" />
            </div>

          </div>

          {/* Bloque Derecho: Formulario de datos */}
          <div className="form-box">
            <div className="form-header">
              <div>
                <h1 className="editar-title">Editar perfil</h1>
                <p className="editar-subtitle">Actualiza tu información personal y de envío</p>
              </div>
              <button
                type="button"
                className="btn-outline btn-volver"
                onClick={() => navigate('/perfil')}
              >
                ← Volver
              </button>
            </div>

            <hr className="editar-divider" />

            <div className="form-grid">
              <div className="form-group">
                <label className="color-text-cyan" htmlFor="nombre">Nombre completo</label>
                <input
                  id="nombre"
                  type="text"
                  name="nombre"
                  value={formData.nombre}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="color-text-cyan" htmlFor="email">Correo electrónico</label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="color-text-cyan" htmlFor="telefono">Teléfono de contacto</label>
                <input
                  id="telefono"
                  type="tel"
                  name="telefono"
                  value={formData.telefono}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group form-full">
                <label className="color-text-cyan" htmlFor="direccion">Dirección principal de envío</label>
                <input
                  id="direccion"
                  type="text"
                  name="direccion"
                  value={formData.direccion}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Fila inferior: Seguridad y botones de acción */}
        <div className="seguridad-box">
          <h2 className="seguridad-title">Cambiar contraseña (opcional)</h2>
          <hr className="editar-divider" />

          <div className="seguridad-grid">
            <div className="form-group">
              <label className="color-text-cyan" htmlFor="passwordActual">Contraseña actual</label>
              <input
                id="passwordActual"
                type="password"
                name="passwordActual"
                placeholder="••••••••"
                value={formData.passwordActual}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="color-text-cyan" htmlFor="passwordNueva">Nueva contraseña</label>
              <input
                id="passwordNueva"
                type="password"
                name="passwordNueva"
                placeholder="••••••••"
                value={formData.passwordNueva}
                onChange={handleChange}
                className="form-input"
              />
            </div>

            <div className="form-group">
              <label className="color-text-cyan" htmlFor="confirmarPassword">Confirmar nueva contraseña</label>
              <input
                id="confirmarPassword"
                type="password"
                name="confirmarPassword"
                placeholder="••••••••"
                value={formData.confirmarPassword}
                onChange={handleChange}
                className="form-input"
              />
            </div>
          </div>

          <div className="form-footer">
            {mensaje && <span className="form-feedback">{mensaje}</span>}
            <div className="form-actions">
              <button
                type="button"
                className="btn-outline"
                onClick={() => navigate('/perfil')}
              >
                Cancelar
              </button>
              <button type="submit" className="btn-outline btn-primary">
                Guardar cambios
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditarPerfil;