// calcular distancia entre dos puntos usando la fórmula de Haversine
export function calcularDistancia(lat1, lon1, lat2, lon2) {
  const R = 6371; 
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

function toRad(deg) {
  return deg * (Math.PI / 180);
}

// parsear coordenadas que vienen en formato español (con coma decimal)
export function parsearCoordenada(valor) {
  if (!valor) return null;
  // reemplazamos coma por punto para parsear correctamente
  return parseFloat(valor.replace(',', '.'));
}
