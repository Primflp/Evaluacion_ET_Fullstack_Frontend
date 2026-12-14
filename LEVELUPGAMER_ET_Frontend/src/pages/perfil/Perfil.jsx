
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { apiBoletas, apiProductos, apiUsuarios, extraerLista } from '../../services/api';
import './Perfil.css';

const Perfil = () => {

    const navigate = useNavigate();
    const [usuario, setUsuario] = useState(null);
    const [pedidos, setPedidos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const cargarPerfil = async () => {
            try {
                const usuarioGuardado = JSON.parse(localStorage.getItem('usuario') || 'null');
                const idUsuario = usuarioGuardado?.idUsuario;

                if (!idUsuario) {
                    setError('Inicia sesión para ver tu perfil.');
                    setCargando(false);
                    return;
                }

                const [respuestaUsuario, respuestaBoletas, respuestaProductos] = await Promise.all([
                    apiUsuarios.get(`/api/v2/usuario/buscarporid/${idUsuario}`),
                    apiBoletas.get('/api/v2/msboleta/boleta/mis-compras'),
                    apiProductos.get('/api/v2/producto/buscartodos')
                ]);

                setUsuario(respuestaUsuario.data);

                const boletas = extraerLista(respuestaBoletas);
                const productos = extraerLista(respuestaProductos);
                const productosPorId = new Map(
                    productos.map((producto) => [String(producto.idProducto), producto])
                );

                const pedidosMapeados = boletas.map((boleta) => {
                    const detalles = boleta.detalleBoleta ?? [];
                    const nombres = detalles.map((detalle) => {
                        const producto = productosPorId.get(String(detalle.idProducto));
                        const nombre = producto?.nombreProducto ?? `Producto #${detalle.idProducto}`;
                        return detalle.cantidadBoleta > 1
                            ? `${nombre} x${detalle.cantidadBoleta}`
                            : nombre;
                    });

                    const fecha = boleta.fechaBoleta
                        ? new Date(boleta.fechaBoleta).toLocaleDateString('es-CL', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                        })
                        : 'Sin fecha';

                    return {
                        id: `#${boleta.idBoleta}`,
                        fecha,
                        items: nombres.join(', ') || 'Sin productos',
                        total: new Intl.NumberFormat('es-CL', {
                            style: 'currency',
                            currency: 'CLP',
                            maximumFractionDigits: 0
                        }).format(boleta.totalBoleta ?? 0),
                        estado: 'Pagado'
                    };
                });

                setPedidos(pedidosMapeados);
                setError('');
            } catch (err) {
                console.error('Error al cargar el perfil:', err);
                setError('No se pudieron cargar los datos del perfil.');
            } finally {
                setCargando(false);
            }
        };

        cargarPerfil();
    }, []);

    const nombreUsuario = usuario
        ? `${usuario.nombresUsuario ?? ''} ${usuario.apellidosUsuario ?? ''}`.trim()
        : 'Usuario';
    const datosUsuario = {
        nombre: nombreUsuario || 'Usuario',
        email: usuario?.correoUsuario ?? '',
        direccion: usuario?.direccionUsuario ?? '',
        avatar: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/PlaceholderLC.png?utm_source=es.wikipedia.org&utm_campaign=index&utm_content=original'
    };

    return (
        <div className="perfil-page">
        <div className="perfil-wrapper">
            {error && <p className="text-danger" role="alert">{error}</p>}
            {cargando && <p>Cargando perfil...</p>}
            <div className="perfil-top">
            <div className="avatar-box">
                <div className="avatar-frame">
                <img src={datosUsuario.avatar} alt={datosUsuario.nombre} className="perfil-avatar" />
                </div>
            </div>

            <div className="datos-box">
                <div className="datos-header">
                <div>
                    <h1 className="perfil-title">{datosUsuario.nombre}</h1>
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
                    <span className="dato-value">{datosUsuario.email || 'Sin correo'}</span>
                </div>
                <div className="dato-item dato-full">
                    <span className="dato-label">Dirección de envío</span>
                    <span className="dato-value">{datosUsuario.direccion || 'Sin dirección'}</span>
                </div>
                </div>
            </div>
            </div>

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