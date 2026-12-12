const RUTA_BASE_PRODUCTOS = '/productos/';
const IMAGEN_POR_DEFECTO = '/productos/default.png';

const MAPA_POR_ID = {
  1: `${RUTA_BASE_PRODUCTOS}grafica5050.png`,
  2: `${RUTA_BASE_PRODUCTOS}mouseRazer.png`,
  3: `${RUTA_BASE_PRODUCTOS}procesadorRyzen.png`,
  4: `${RUTA_BASE_PRODUCTOS}discoKingston.png`,
  5: `${RUTA_BASE_PRODUCTOS}monitor1.png`,
  6: `${RUTA_BASE_PRODUCTOS}ramNorvm.png`,
  7: `${RUTA_BASE_PRODUCTOS}procesadorIntel.png`,
  8: `${RUTA_BASE_PRODUCTOS}mouseGTC.png`,
  9: `${RUTA_BASE_PRODUCTOS}monitor2.png`,
  10: `${RUTA_BASE_PRODUCTOS}ramPatriot.png`,
  11: `${RUTA_BASE_PRODUCTOS}graficaRx.png`,
  12: `${RUTA_BASE_PRODUCTOS}discoWestern.png`,
};

export function obtenerImagenProducto(producto) {
  const valor = producto?.imagen || producto?.imagenUrl || producto?.img;

  if (typeof valor === 'string' && valor.trim()) {
    const limpio = valor.trim();
    if (limpio.startsWith('http://') || limpio.startsWith('https://') || limpio.startsWith('/')) {
      return limpio;
    }
    return `${RUTA_BASE_PRODUCTOS}${limpio}`;
  }

  const id = producto?.idProducto ?? producto?.id;
  if (id != null && MAPA_POR_ID[id]) {
    return MAPA_POR_ID[id];
  }

  return IMAGEN_POR_DEFECTO;
}

export default obtenerImagenProducto;