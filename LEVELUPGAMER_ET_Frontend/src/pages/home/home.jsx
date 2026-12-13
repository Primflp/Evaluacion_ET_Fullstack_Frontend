import './home.css'

import homeImg from '../../assets/img/imagen-inicio-pagina.png'
import homeProductImg from '../../assets/img/img_inicio_productos.jpg'
import downArrow from '../../assets/img/downArrowBeige.png'
import img1 from '../../assets/img/microchip-icon.png'
import img2 from '../../assets/img/caja-escudo-icon.png'
import img3 from '../../assets/img/armado-icon.png'

import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function Home() {
    const [usuario, setUsuario] = useState(null);
    const location = useLocation();

    useEffect(() => {
        try {
            const raw = localStorage.getItem('usuario');
            setUsuario(raw ? JSON.parse(raw) : null);
        } catch {
            setUsuario(null);
        }
    }, [location]);

    const benefitCardRef = useRef(null);

    const scrollToBenefits = () => {
        benefitCardRef.current?.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    };

    return (
        <>
        {/* imagen */}
        <div className="menu-img-container">
            <img src={homeImg} alt="" className="menu-img" />
            <button
                type="button"
                className="menu-overlay__down-arrow"
                onClick={scrollToBenefits}
                aria-label="Desplazarse a los beneficios del café"
            >
            <img
                src={downArrow}
                alt=""
                className="spacer__icon"
            />
            </button>

            {usuario ? (
                <div className='account-acceded-container'>
                    <p className='account-acceded-container__text'>Bienvenid@ {usuario.nombresUsuario}</p>
                </div>
            ) : (
                <div className='account-access-container'>
                    <Link to="/register" className='account-access__sign-in__text'>Registrar usuario</Link>
                    <Link to="/login" className='account-access__log-in__text'>Iniciar Sesion</Link>
                </div>
            )}

            
        </div>
        {/* imagen */}

        {/* aviso productos */}
        <div className='products-link-menu-container'>
            <div className='products-link-menu__text-container'>
                <p className='fuzzy-bubbles-bold products-link-menu__text'>Productos de calidad</p>
                <p>
                    Descubre los mejores componentes y periféricos para hacer tu experiencia de juego
                    más cómoda trayendo la calidad en tus manos donde sea que estes.
                </p>
                <Link to="/productos" className='products-link-menu__button'>Catálogo</Link>
            </div>
            <div className='products-link-menu__img-container'>
                <img src={homeProductImg} alt="" className='products-link-menu__img' />
            </div>
        </div>
        {/* aviso productos */}

        <h2 className="feature-cards__title fuzzy-bubbles-bold font-readable">¿Por qué elegirnos?</h2>
        <hr className="divide-line" />
        {/* feautre card */}
        <div className="feature-cards-container">
            <div ref={benefitCardRef} className="feature-card">
            <img
                src={img1}
                alt=""
                className="feature-card__icon feature-card__icon-left-size"
            />
            <p className="feature-card__text">
                Nuestro catálogo reúne hardware seleccionado de los fabricantes 
                líderes en la industria, construido con materiales de grado 
                entusiasta y arquitectura de última generación. Disfruta de 
                componentes 100% originales con máxima durabilidad, disipación 
                térmica superior y un rendimiento estable bajo cualquier carga de trabajo.
            </p>
            </div>
            <div className="feature-card">
            <img
                src={img2}
                alt=""
                className="feature-card__icon feature-card__icon-center-size"
            />
            <p className="feature-card__text">
                Trabajamos con stock real y distribución oficial sin intermediarios dudosos, 
                garantizando productos sellados de fábrica y cobertura directa. Al despachar 
                con embalaje antiestático de alta protección, aseguramos que cada pieza llegue 
                intacta a tu escritorio, evitando fallos prematuros o componentes reacondicionados.
            </p>
            </div>
            <div className="feature-card">
            <img
                src={img3}
                alt=""
                className="feature-card__icon feature-card__icon-right-size"
            />
            <p className="feature-card__text">
                Cada componente está pensado para integrarse en perfecta armonía con tu configuración, 
                maximizando los FPS, tiempos de renderizado y velocidad de respuesta. Gracias a su 
                eficiencia energética y capacidad de expansión, obtendrás siempre un equipo fluido, 
                silencioso y listo para exigirle al máximo.
            </p>
            </div>
        </div>
        {/* feautre card */}
        </>

    );
}

export default Home;