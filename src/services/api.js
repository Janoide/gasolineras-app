// API para obtener datos de gasolineras 
const BASE_URL = 'https://sedeaplicaciones.minetur.gob.es/ServiciosRESTCarburantes/PreciosCarburantes';

// cache para almacenar los datos y evitar múltiples llamadas a la API
let cacheGasolineras = null;
let cacheEmpresas = null;
let cacheFechaActualizacion = null;

// todas las gasolineras con precios 
export async function obtenerGasolineras() {
  // si tenemos datos en cache recientes los usamos
  if (cacheGasolineras && cacheFechaActualizacion) {
    const ahora = Date.now();
    const diferencia = ahora - cacheFechaActualizacion;
    if (diferencia < 10 * 60 * 1000) { 
      return cacheGasolineras;
    }
  }

  const response = await fetch(`${BASE_URL}/EstacionesTerrestres/`, {
    headers: {
      'Accept': 'application/json'
    }
  });
  
  if (!response.ok) {
    throw new Error('Error al obtener datos de gasolineras');
  }
  
  const data = await response.json();
  cacheGasolineras = data.ListaEESSPrecio || [];
  cacheFechaActualizacion = Date.now();
  
  return cacheGasolineras;
}

// precargar datos al iniciar la app
export async function precargarDatos() {
  try {
    await obtenerGasolineras();
    console.log('Datos de gasolineras precargados correctamente');
  } catch (error) {
    console.error('Error al precargar datos:', error);
  }
}

// lista de empresas/marcas
export async function obtenerEmpresas() {
  if (cacheEmpresas) {
    return cacheEmpresas;
  }
  
  const gasolineras = await obtenerGasolineras();
  cacheEmpresas = [...new Set(gasolineras.map(g => g.Rótulo).filter(Boolean))].sort();
  return cacheEmpresas;
}

// tipos de carburantes disponibles
export function obtenerTiposCarburante() {
  return [
    { id: 'Precio Gasolina 95 E5', nombre: 'Gasolina 95 E5' },
    { id: 'Precio Gasolina 95 E10', nombre: 'Gasolina 95 E10' },
    { id: 'Precio Gasolina 95 E5 Premium', nombre: 'Gasolina 95 Premium' },
    { id: 'Precio Gasolina 98 E5', nombre: 'Gasolina 98 E5' },
    { id: 'Precio Gasolina 98 E10', nombre: 'Gasolina 98 E10' },
    { id: 'Precio Gasoleo A', nombre: 'Gasóleo A' },
    { id: 'Precio Gasoleo B', nombre: 'Gasóleo B' },
    { id: 'Precio Gasoleo Premium', nombre: 'Gasóleo Premium' },
    { id: 'Precio GLP', nombre: 'GLP' },
    { id: 'Precio GNC', nombre: 'GNC' },
    { id: 'Precio Hidrogeno', nombre: 'Hidrógeno' }
  ];
}
