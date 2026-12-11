import { useEffect } from "react";

import '../blogs.css'

import Articulo2_img from '../../../assets/img/upgrade-components.jpg'
import { Link } from "react-router-dom";

function Articulo2(){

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
                <p>articulo 2</p>
            </div>
            <div className="row">
                <div className="col-lg-12">
                    <div className="featured-post">
                            <img src={Articulo2_img} alt="" className="img-blog-1"/>
                            <h3>Mejoras clave para acelerar tu PC y mantenerlo fresco sin cambiar todo el equipo.</h3>
                            <p className="mt-4"></p>
                            <p className="text-divider">
                                No siempre hace falta comprar un procesador nuevo para sentir que tu computador vuela. 
                                A veces, el verdadero freno está en un disco antiguo, temperaturas altas o una pantalla 
                                que no muestra los cuadros por segundo que tu tarjeta gráfica ya genera.
                            </p>
                            <ol>
                                <li className="text-divider">
                                    <h4 className="text-divider">Almacenamiento NVMe: adiós a las pantallas de carga eternas</h4>
                                    Cambiar un disco duro mecánico (o incluso un SSD SATA tradicional) 
                                    por una unidad SSD M.2 NVMe transforma la respuesta diaria del sistema 
                                    operativo y reduce al mínimo los tiempos de carga en juegos pesados.
                                </li>
                                <li className="text-divider">
                                    <h4 className="text-divider">Refrigeración y flujo de aire: más silencio y rendimiento estable</h4>
                                    Cuando el procesador se calienta demasiado, reduce automáticamente su velocidad para protegerse. 
                                    Combinar un gabinete ventilado con un radiador líquido mantiene las frecuencias estables durante 
                                    sesiones largas.
                                </li>
                                <li className="text-divider">
                                    <h4 className="text-divider">Monitores de 144 Hz: aprovecha cada fotograma</h4>
                                    Tener un equipo potente conectado a un monitor básico de 60 Hz limita toda la experiencia. 
                                    Dar el salto a 144 Hz hace que el movimiento del cursor y las partidas competitivas se 
                                    sientan mucho más suaves.
                                </li>
                            </ol>
                            <h4 className="text-divider">Guía rápida antes de comprar una mejora</h4>
                            <ul>
                                <li className="text-divider">Revisa tu placa madre: Verifica que tenga una ranura M.2 
                                    disponible y si soporta PCIe 3.0 o 4.0 antes de elegir tu SSD.
                                </li>
                                <li className="text-divider">Mide tu gabinete: Asegúrate de que la parte superior o 
                                    frontal admita un radiador de 240 mm sin chocar con las memorias RAM.
                                </li>
                                <li className="text-divider">Usa el cable correcto: Para activar los 144 Hz reales en tu 
                                    monitor nuevo, conéctalo mediante DisplayPort o un cable HDMI de alta velocidad y 
                                    cambia la frecuencia en la configuración de pantalla de Windows.
                                </li>
                            </ul>
                            <p/>
                        </div>
                </div>
            </div>
        </div>
        </>
    );
}

export default Articulo2;