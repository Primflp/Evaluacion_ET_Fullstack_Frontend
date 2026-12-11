import { useEffect } from "react";

import './blogs.css'

import img_portada_articulo1 from '../../assets/img/componentes-articulo1.jpeg'
import img_portada_articulo2 from '../../assets/img/upgrade-componentes-articulo2.png'
import { Link } from "react-router-dom";

function Blogs(){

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
            </div>
            <div className="row">
                <div className="col-lg-12 mt-3">
                    <div className="blog-article-selector">
                        <img src={img_portada_articulo1} alt="imagen portada" className=""/>
                        <div className="blog-title-content-container">
                            <h3>
                                <Link to="/blogs/articulo1" className="blog-link__text">
                                    Cómo elegir las piezas ideales para armar tu PC sin errores de compatibilidad.
                                </Link>
                            </h3>
                            <p>
                                Aqui te mostramos conocimiento que te sera útil cuando 
                                no sabes que componentes elegir para arma tu computadora.
                                Así como consejos importantes que te ayudaran a que
                                el proceso de selección de componentes sea lo más cómodo posible.
                            </p>
                        </div>               
                    </div>
                    <p></p>
                    <div className="blog-article-selector">
                        <img src={img_portada_articulo2} alt="imagen portada" className=""/>
                        <div className="blog-title-content-container">
                            <h3>
                                <Link to="/blogs/articulo2" className="blog-link__text">
                                    Cómo elegir las piezas ideales para armar tu PC sin errores de compatibilidad.
                                </Link>
                            </h3>
                            <p>
                                Aqui te mostramos conocimiento que te sera útil cuando 
                                no sabes que componentes elegir para arma tu computadora.
                                Así como consejos importantes que te ayudaran a que
                                el proceso de selección de componentes sea lo más cómodo posible.
                            </p>
                        </div>               
                    </div>
                </div>
            </div>
        </div>
        </>
    );
}

export default Blogs;