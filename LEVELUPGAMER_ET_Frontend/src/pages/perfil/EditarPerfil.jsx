import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiUsuarios } from '../../services/api';
import './EditarPerfil.css';

const EditarPerfil = () => {
  const navigate = useNavigate();

  const [usuarioActual, setUsuarioActual] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    telefono: '',
    direccion: '',
    avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/PlaceholderLC.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original',
    passwordActual: '',
    passwordNueva: '',
    confirmarPassword: ''
  });

  const [mensaje, setMensaje] = useState('');
  const [cargando, setCargando] = useState(true);
  const [guardando, setGuardando] = useState(false);

  useEffect(() => {
    const cargarUsuario = async () => {
      try {
        const usuarioGuardado = JSON.parse(localStorage.getItem('usuario') || 'null');
        const idUsuario = usuarioGuardado?.idUsuario;

        if (!idUsuario) {
          setMensaje('Inicia sesión para editar tu perfil.');
          return;
        }

        const respuesta = await apiUsuarios.get(`/api/v2/usuario/buscarporid/${idUsuario}`);
        const usuario = respuesta.data;

        if (!usuario) {
          throw new Error('No se encontró el usuario solicitado.');
        }
        
        setUsuarioActual(usuario);
        setFormData((prev) => ({
          ...prev,
          nombre: `${usuario.nombresUsuario ?? ''} ${usuario.apellidosUsuario ?? ''}`.trim(),
          email: usuario.correoUsuario ?? '',
          telefono: usuario.telefonoUsuario ?? '',
          direccion: usuario.direccionUsuario ?? ''
        }));
      } catch (err) {
        console.error('Error al cargar los datos del usuario:', err);
        setMensaje('No se pudo cargar el usuario.');
      } finally {
        setCargando(false);
      }
    };

    cargarUsuario();
  }, []);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!usuarioActual) return;

    if (formData.passwordNueva || formData.confirmarPassword || formData.passwordActual) {
      if (!formData.passwordActual) {
        setMensaje('Error: Debes ingresar tu contraseña actual.');
        return;
      }
      if (formData.passwordActual !== usuarioActual.contrasenaUsuario) {
        setMensaje('Error: La contraseña actual no es correcta.');
        return;
      }
      if (!formData.passwordNueva) {
        setMensaje('Error: Debes ingresar una nueva contraseña.');
        return;
      }
      if (formData.passwordNueva !== formData.confirmarPassword) {
        setMensaje('Error: Las contraseñas nuevas no coinciden.');
        return;
      }
    }
    
    const nombreCompleto = formData.nombre.trim();
    const [nombresUsuario, ...restoApellidos] = nombreCompleto.split(/\s+/);
    const apellidosUsuario = restoApellidos.join(' ');

    setGuardando(true);
    setMensaje('');

    try {
      const idUsuario = usuarioActual.idUsuario;
      await apiUsuarios.put(`/api/v2/usuario/actualizar/${idUsuario}`, {
        runUsuario: usuarioActual.runUsuario ?? '',
        nombresUsuario: nombresUsuario || '',
        apellidosUsuario,
        correoUsuario: formData.email.trim(),
        fechaNacimientoUsuario: usuarioActual.fechaNacimientoUsuario ?? null,
        direccionUsuario: formData.direccion.trim(),
        telefonoUsuario: formData.telefono.trim(),
        contrasenaUsuario: formData.passwordNueva || usuarioActual.contrasenaUsuario,
        rolUsuario: usuarioActual.rolUsuario ?? '',
        estadoCuentaUsuario: usuarioActual.estadoCuentaUsuario ?? 'ACTIVA'
      });

      const usuarioLocal = JSON.parse(localStorage.getItem('usuario') || 'null');
      if (usuarioLocal) {
        localStorage.setItem('usuario', JSON.stringify({
          ...usuarioLocal,
          correoUsuario: formData.email.trim(),
          nombresUsuario: nombresUsuario || '',
          apellidosUsuario
        }));
      }

      setMensaje('Cambios guardados correctamente.');
      setFormData((prev) => ({
        ...prev,
        passwordActual: '',
        passwordNueva: '',
        confirmarPassword: ''
      }));
    } catch (err) {
      console.error('Error al actualizar el usuario:', err);
      setMensaje('No se pudieron guardar los cambios.');
    } finally {
      setGuardando(false);
    }
  };

  return (
    <div className="editar-page">
      <form className="editar-wrapper" onSubmit={handleSubmit}>
        {cargando && <p>Cargando datos del perfil...</p>}
        <div className="editar-top">
          <div className="avatar-box">
            <div className="avatar-frame">
              <img src={formData.avatar} alt={formData.nombre} className="editar-avatar" />
            </div>

          </div>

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
              <button type="submit" className="btn-outline btn-primary" disabled={cargando || guardando}>
                {guardando ? 'Guardando...' : 'Guardar cambios'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
};

export default EditarPerfil;