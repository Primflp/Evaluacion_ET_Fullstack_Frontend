import { useEffect } from "react";

import '../blogs.css'

import Articulo1_img from '../../../assets/img/blog-armado-pc.png'
import { Link } from "react-router-dom";

function Articulo1(){

    useEffect(() => {
        document.body.classList.add('blogs');

    return () => {
        document.body.classList.remove('blogs');
    };
    }, []);

    return(
        <>
        {/* Blogs */}
        <div className="container mt-5 mb-5">
            <div className="route-container-grid">
                <Link as={Link} to="/blogs">Blogs</Link>
                <p>/</p>
                <p>articulo 1</p>
            </div>
            <div className="row">
                <div className="col-lg-12">
                    <div className="featured-post">
                            <img src={Articulo1_img} alt="" className="img-blog-1"/>
                            <h3>Cómo elegir las piezas ideales para armar tu PC sin errores de compatibilidad.</h3>
                            <p className="mt-4"></p>
                            <p className="text-divider">
                                Armar o mejorar un computador no significa comprar las piezas más caras, 
                                sino lograr que trabajen en equipo sin generar cuellos de botella. 
                                Para no gastar de más ni quedarte corto de energía, la regla de oro 
                                es elegir las piezas en orden y equilibrar el presupuesto.
                            </p>
                            <h5 className="text-divider">Las 3 reglas básicas de compatibilidad</h5>
                            <ul>
                                <li className="text-divider">Procesador y placa madre van de la mano: Ambos deben compartir el mismo 
                                    zócalo o socket (por ejemplo, AM4 o AM5 en AMD; LGA1700 en Intel). 
                                    Si no coinciden, el chip simplemente no encajará.
                                </li>
                                <li className="text-divider">Tipo de memoria RAM: La placa madre y el procesador definen si usarás 
                                    memoria DDR4 (más económica) o DDR5 (más rápida y moderna). 
                                    Además, instalar dos módulos iguales activa el doble canal (dual-channel) 
                                    y mejora la fluidez.
                                </li>
                                <li className="text-divider">La fuente de poder protege tu inversión: Nunca ahorres demasiado aquí. 
                                    Busca siempre certificación 80 Plus (Bronze, Silver o Gold) y calcula 
                                    los vatios (W) pensando en si agregarás una tarjeta de video exigente a futuro.
                                </li>
                            </ul>
                            <h4>Resumen</h4>
                            <ol>
                                <li className="text-divider">
                                Define primero tu tarjeta gráfica: Ella decide cuántos vatios necesitará tu fuente de poder.
                                </li>
                                <li className="text-divider">
                                Verifica la letra final del procesador: Modelos terminados en "F" o "KF" 
                                (como el Ryzen 5 8400F o el i5-14600KF) no traen gráficos integrados, así que 
                                obligatoriamente requieren una tarjeta de video dedicada para dar imagen.
                                </li>
                                <li className="text-divider">
                                Piensa a futuro: Elegir sockets vigentes como AM5 te permitirá actualizar 
                                solo el procesador en un par de años sin cambiar toda la base.
                                </li>
                            </ol>
                            <p/>
                        </div>
                </div>
            </div>
        </div>
        </>
    );
}

export default Articulo1;