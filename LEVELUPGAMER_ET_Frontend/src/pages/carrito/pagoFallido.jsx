import { Link } from 'react-router-dom';
import './carrito.css';

function PagoFallido() {
    return (
        <main className="compra-exitosa">
            <h1 className="fuzzy-bubbles-bold compra-exitosa__title">
                No se pudo confirmar el pago
            </h1>
            <p>La boleta no fue creada. Revisa el estado del pago antes de volver a intentarlo.</p>
            <Link to="/carrito" className="carrito-pay-btn compra-exitosa__button">
                Volver a mi carrito
            </Link>
        </main>
    );
}

export default PagoFallido;
