import { useEffect } from "react";

import './nosotros.css'
import Logo from '../../assets/img/LEVEL-UPGAMER-Logo.png'

function Nosotros(){

    useEffect(() => {
        document.body.classList.add('nosotros');

    return () => {
        document.body.classList.remove('nosotros');
    };
    }, []);

    return(
        <>
        <main>
            <div className="background__logo-container">
            <img src={Logo} alt="" className="background__logo"/>
            </div>

            <div className="info-card-container">
                <div className="info-card__title-container">
                <h1 className="info-card__title">Sobre Level-Up Gamer</h1>
                </div>
                <p className="info-card__text">
                En LevelUpGamer, el rendimiento y la precisión son nuestro idioma favorito. 
                Todo comenzó con una búsqueda simple pero exigente: encontrar el hardware 
                perfecto capaz de llevar cada partida al siguiente nivel, ofreciendo potencia 
                y respuesta inmediata en cada clic. Así nació este espacio, pensado para quienes 
                entienden el PC gaming no como un simple pasatiempo, sino como una experiencia 
                inmersiva y competitiva.
                </p>
            </div>

            <div className="info-card-container">
                <div className="info-card__title-container">
                <h2 className="info-card__title">Nuestro Compromiso</h2>
                </div>
                <p className="info-card__text">
                Creemos firmemente que una gran partida comienza mucho antes de encender el monitor. 
                Por eso, trabajamos directamente con las marcas y distribuidores líderes que priorizan 
                la innovación, durabilidad y potencia bruta en cada pieza. Cada componente y periférico 
                que ofrecemos en LevelUpGamer ha sido cuidadosamente seleccionado y evaluado 
                por entusiastas del hardware para garantizar un rendimiento excepcional, máxima 
                compatibilidad y una estética impecable. <br />
                Queremos acompañarte en tus sesiones competitivas, en tus horas de creación de contenido 
                o en tus maratones nocturnas de juego. Te invitamos a explorar nuestro catálogo y descubrir 
                un mundo de tecnología hecha a la medida de los verdaderos gamers.
                </p>
                <p className="info-card__text" style={{ marginTop: '15px' }}>
                Queremos acompañarte en tus mañanas, en tus momentos de enfoque o en tus pausas de descanso. Te 
                invamos a explorar nuestra selección y descubrir un mundo de sabores hechos a la medida de los 
                verdaderos amantes del café.
                </p>
            </div>

            <div className="info-card-container">
                <div className="info-card__title-container">
                <h2 className="info-card__title">Equipo de Desarrollo</h2>
                </div>
                <p className="info-card__text">
                <strong>Javier Canales</strong> — <em>Desarrollador Full-Stack Principal</em>
                </p>
                <p className="info-card__text" style={{ marginTop: '10px' }}>
                Creador y diseñador de la infraestructura digital de LevelUpGamer. 
                Esta plataforma e-commerce fue desarrollada completamente en React, 
                aplicando una arquitectura de componentes modulares y un diseño responsivo 
                pensado para simular la experiencia de armado y compra de una tienda 
                especializada en hardware.
                </p>
                <p className="info-card__text">
                <strong>Constanza Barrera</strong> — <em>Desarrolladora Full-Stack & UI/UX</em>
                </p>
                <p className="info-card__text">
                Co-fundadora de LevelUpGamer, encargada de la estrategia de marca, la curaduría de 
                la experiencia del cliente y la dirección de diseño. Su enfoque está en conectar la 
                pasión por el gaming con nuestros usuarios, diseñando una plataforma digital donde 
                cada detalle visual y comunicativo refleje la calidad y potencia de nuestros 
                componentes y periféricos.
                </p>
            </div>
        </main>
        </>

    );
}

export default Nosotros;