import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './carrito.css';
import { apiBoletas, apiProductos } from '../../services/api'
import { obtenerImagenProducto } from '../../services/imagenes'

function Carrito() {

    const [carrito, setCarrito] = useState(null);
    const [productosMap, setProductosMap] = useState(new Map());
    const [error, setError] = useState('');
    const [procesandoCompra, setProcesandoCompra] = useState(false);

    useEffect(() => {
    const cargarDatos = async () => {
        try {
            const usuarioGuardado = JSON.parse(localStorage.getItem('usuario') || 'null');
            const idUsuario = usuarioGuardado?.idUsuario;

            if (!idUsuario) {
                setError('Inicia sesión para ver tu carrito.');
                return;
            }
            
            const [resCarrito, resProductos] = await Promise.all([
                apiBoletas.get(`/api/v2/msboleta/carrito/obtenerCarrito/${idUsuario}`),
                apiProductos.get('/api/v2/producto/buscartodos')
            ]);

            setCarrito(resCarrito.data);

            const listaProductos = Array.isArray(resProductos.data) ? resProductos.data : [];

            const mapa = new Map();

            for (const prod of listaProductos) {
                const id = prod.idProducto ?? prod.id;
                mapa.set(id, prod);
            }

            setProductosMap(mapa);

            setError('');
        } catch (err) {
            console.error('Error al cargar carrito o productos:', err);
            setError('No existen productos en el carrito');
        }
    };

    cargarDatos();
    }, []);


    const detalles = carrito?.listaDetalleCarritos ?? [];
    const detallesConInfo = detalles.map((item) => {
    const prod = productosMap.get(item.idProducto);
    const nombre = prod?.nombreProducto ?? prod?.nombre ?? `Producto #${item.idProducto}`;
    const precio = prod?.precioProducto ?? prod?.precio ?? 0;
    const subtotal = precio * item.cantidad;

    return {
        ...item,
        nombre,
        precio,
        subtotal,
    };
    });

    const totalCarrito = detallesConInfo.reduce((acc, item) => acc + item.subtotal, 0);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError('');

        if (detallesConInfo.length === 0) {
            setError('El carrito está vacío.');
            return;
        }

        setProcesandoCompra(true);
        try {
            const response = await apiBoletas.post('/api/v2/msboleta/iniciar', {});
            const { url, token } = response.data ?? {};

            if (!url || !token) {
                throw new Error('La API no devolvió los datos para iniciar el pago.');
            }

            const form = document.createElement('form');
            form.method = 'POST';
            form.action = url;

            const tokenInput = document.createElement('input');
            tokenInput.type = 'hidden';
            tokenInput.name = 'token_ws';
            tokenInput.value = token;

            form.appendChild(tokenInput);
            document.body.appendChild(form);
            form.submit();

        } catch (err) {
            console.error('Error al iniciar el pago:', err);
            setError('No se pudo iniciar el pago. Inténtalo nuevamente.');
        } finally {
            setProcesandoCompra(false);
        }
    }

    return (
        <div className="carrito-page">
            <h1 className="fuzzy-bubbles-bold carrito-page__title">Mi carrito de compras</h1>

            <div className="carrito-container">
                <div className="carrito-list-section">
                    <div className="admin-table-container">
                        <table className="admin-table">
                            <thead>
                                <tr>
                                    <th>Producto</th>
                                    <th>Precio</th>
                                    <th>Cantidad</th>
                                </tr>
                            </thead>
                            <tbody>
                                {detallesConInfo.map((item) => (
                                    <tr key={item.idProducto ?? item.idDetalleCarrito}>
                                        <td>
                                            <div className="carrito-product-item">
                                                <div className="carrito-product-img">
                                                    <img
                                                        src={obtenerImagenProducto(productosMap.get(item.idProducto) ?? item)}
                                                        alt={item.nombre}
                                                        onError={(e) => {
                                                            if (!e.currentTarget.src.endsWith('/productos/default.png')) {
                                                                e.currentTarget.src = '/productos/default.png';
                                                            }
                                                        }}
                                                    />
                                                </div>
                                                <div>
                                                    <Link
                                                        to={`/detalle/${item.idProducto}`}
                                                        className="admin-table__link-product carrito-product-name"
                                                    >
                                                        {item.nombre}
                                                    </Link>
                                                    <small className="carrito-product-desc"></small>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="carrito-product-price">
                                            ${item.precio}
                                        </td>
                                        <td>
                                            {item.cantidad}
                                        </td>
                                    </tr>
                                ))}
                                {detallesConInfo.length === 0 && (
                                    <tr>
                                        <td colSpan="3" className="carrito-product-desc">
                                            {error || 'El carrito está vacío.'}
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>

                <div className="carrito-summary-card">
                    <div className="carrito-summary-header">
                        <h3 className="fuzzy-bubbles-bold carrito-summary-title">TOTAL:</h3>
                        <span className="fuzzy-bubbles-bold carrito-summary-total">
                            ${totalCarrito}
                        </span>
                    </div>

                    {error && <p role="alert">{error}</p>}
                    <button
                        type="button"
                        onClick={handleSubmit}
                        className="fuzzy-bubbles-bold carrito-pay-btn"
                        disabled={procesandoCompra || detallesConInfo.length === 0}
                    >
                        {procesandoCompra ? 'PROCESANDO...' : 'PAGAR'}
                    </button>
                </div>
            </div>
        </div>
    );
}

export default Carrito;