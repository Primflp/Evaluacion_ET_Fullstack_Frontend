import { useEffect, useState } from 'react';
import Form from 'react-bootstrap/Form';
import { useNavigate, useParams } from 'react-router-dom';
import SidebarAdmin from '../../../components/AdminSideBar';
import './adminHome.css';
import { apiUsuarios } from '../../../services/api';

const initialForm = {
    runUsuario: '',
    nombresUsuario: '',
    apellidosUsuario: '',
    correoUsuario: '',
    fechaNacimientoUsuario: '',
    direccionUsuario: '',
    telefonoUsuario: '',
    rolUsuario: '',
    estadoCuentaUsuario: '',
};

function AdminEditarUsuario() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [usuarioActual, setUsuarioActual] = useState(null);
    const [form, setForm] = useState(initialForm);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const cargarUsuario = async () => {
            setCargando(true);
            setError('');

            try {
                const respuesta = await apiUsuarios.get(`/api/v2/usuario/buscarporid/${id}`);
                const usuario = respuesta.data;

                if (!usuario) {
                    throw new Error('No se encontró el usuario solicitado.');
                }

                setUsuarioActual(usuario);
                setForm({
                    runUsuario: usuario.runUsuario ?? '',
                    nombresUsuario: usuario.nombresUsuario ?? '',
                    apellidosUsuario: usuario.apellidosUsuario ?? '',
                    correoUsuario: usuario.correoUsuario ?? '',
                    fechaNacimientoUsuario: usuario.fechaNacimientoUsuario ?? '',
                    direccionUsuario: usuario.direccionUsuario ?? '',
                    telefonoUsuario: usuario.telefonoUsuario ?? '',
                    rolUsuario: usuario.rolUsuario ?? '',
                    estadoCuentaUsuario: usuario.estadoCuentaUsuario ?? '',
                });
            } catch (err) {
                console.error('Error al cargar los datos del usuario:', err);
                setError('No se pudo cargar el usuario.');
            } finally {
                setCargando(false);
            }
        };

        cargarUsuario();
    }, [id]);

    const handleChange = (event) => {
        const { name, value } = event.target;
        setForm((valores) => ({ ...valores, [name]: value }));
    };

    const handleSubmit = async (event) => {
        event.preventDefault();

        if (!usuarioActual) return;

        setError('');

        try {
            await apiUsuarios.put(`/api/v2/usuario/actualizar/${id}`, {
                runUsuario: form.runUsuario.trim(),
                nombresUsuario: form.nombresUsuario.trim(),
                apellidosUsuario: form.apellidosUsuario.trim(),
                correoUsuario: form.correoUsuario.trim(),
                fechaNacimientoUsuario: form.fechaNacimientoUsuario || null,
                direccionUsuario: form.direccionUsuario.trim(),
                telefonoUsuario: form.telefonoUsuario.trim(),
                contrasenaUsuario: usuarioActual.contrasenaUsuario,
                rolUsuario: form.rolUsuario,
                estadoCuentaUsuario: form.estadoCuentaUsuario.trim(),
            });

            navigate('/admin/usuarios');
        } catch (err) {
            console.error('Error al actualizar el usuario:', err);
            setError('No se pudieron guardar los cambios del usuario.');
        }
    };

    const roles = ['Admin', 'Cliente', 'Vendedor'];

    return (
        <div className="admin-layout">
            <SidebarAdmin />

            <main className="admin-content">
                <div className="admin-header">
                    <h1 className="admin-header__title fuzzy-bubbles-bold">Editar usuario</h1>
                </div>

                {cargando && <p role="status">Cargando usuario...</p>}
                {error && <p className="text-danger" role="alert">{error}</p>}

                {!cargando && usuarioActual && (
                    <div className="admin-edit-form-box">
                        <Form onSubmit={handleSubmit}>
                            <h2 className="h5 mb-4">Editar datos</h2>

                            <Form.Group className="mb-3">
                                <Form.Label>RUN (sin puntos ni guion)</Form.Label>
                                <Form.Control
                                    name="runUsuario"
                                    type="text"
                                    maxLength={9}
                                    value={form.runUsuario}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Nombre</Form.Label>
                                <Form.Control
                                    name="nombresUsuario"
                                    type="text"
                                    maxLength={50}
                                    value={form.nombresUsuario}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Apellidos</Form.Label>
                                <Form.Control
                                    name="apellidosUsuario"
                                    type="text"
                                    maxLength={100}
                                    value={form.apellidosUsuario}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Correo</Form.Label>
                                <Form.Control
                                    name="correoUsuario"
                                    type="email"
                                    maxLength={100}
                                    value={form.correoUsuario}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Fecha de nacimiento</Form.Label>
                                <Form.Control
                                    name="fechaNacimientoUsuario"
                                    type="date"
                                    value={form.fechaNacimientoUsuario}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Dirección</Form.Label>
                                <Form.Control
                                    name="direccionUsuario"
                                    type="text"
                                    maxLength={300}
                                    value={form.direccionUsuario}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Teléfono</Form.Label>
                                <Form.Control
                                    name="telefonoUsuario"
                                    type="tel"
                                    value={form.telefonoUsuario}
                                    onChange={handleChange}
                                />
                            </Form.Group>

                            <Form.Group className="mb-3">
                                <Form.Label>Rol</Form.Label>
                                <Form.Select
                                    name="rolUsuario"
                                    value={form.rolUsuario}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Selecciona un rol</option>
                                    {!roles.includes(form.rolUsuario) && form.rolUsuario && (
                                        <option value={form.rolUsuario}>{form.rolUsuario}</option>
                                    )}
                                    {roles.map((rol) => (
                                        <option key={rol} value={rol}>{rol}</option>
                                    ))}
                                </Form.Select>
                            </Form.Group>

                            <Form.Group className="mb-5">
                                <Form.Label>Estado de la cuenta</Form.Label>
                                <Form.Control
                                    name="estadoCuentaUsuario"
                                    type="text"
                                    value={form.estadoCuentaUsuario}
                                    onChange={handleChange}
                                    required
                                />
                            </Form.Group>

                            <button type="submit" className="admin-form-submit fuzzy-bubbles-bold">
                                Confirmar cambios
                            </button>
                        </Form>
                    </div>
                )}
            </main>
        </div>
    );
}

export default AdminEditarUsuario;
