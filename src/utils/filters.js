import { calcularDistancia, parsearCoordenada } from './distance';

// filtrar gasolineras por distancia, empresa y tipo de carburante
export function filtrarGasolineras(gasolineras, opciones) {
  const { 
    latitud, 
    longitud, 
    radio, 
    tipoCarburante, 
    empresasSeleccionadas,
    modoFiltroEmpresa 
  } = opciones;

  let resultado = gasolineras.map(g => {
    const lat = parsearCoordenada(g.Latitud);
    const lon = parsearCoordenada(g['Longitud (WGS84)']);
    
    if (lat === null || lon === null) return null;
    
    const distancia = calcularDistancia(latitud, longitud, lat, lon);
    
    return {
      ...g,
      distancia,
      latitudNum: lat,
      longitudNum: lon
    };
  }).filter(g => g !== null);

  // filtrar por radio
  if (radio) {
    resultado = resultado.filter(g => g.distancia <= radio);
  }

  // filtrar por empresa 
  if (modoFiltroEmpresa !== 'none' && empresasSeleccionadas && empresasSeleccionadas.length > 0) {
    if (modoFiltroEmpresa === 'whitelist') {
      resultado = resultado.filter(g => 
        empresasSeleccionadas.includes(g.Rótulo)
      );
    } else if (modoFiltroEmpresa === 'blacklist') {
      resultado = resultado.filter(g => 
        !empresasSeleccionadas.includes(g.Rótulo)
      );
    }
  }

  // filtrar por tipo de carburante
  if (tipoCarburante && tipoCarburante !== '') {
    resultado = resultado.filter(g => {
      const precio = g[tipoCarburante];
      return precio && precio !== '' && precio !== '0';
    });
  }

  // ordenar por distancia
  resultado.sort((a, b) => a.distancia - b.distancia);

  return resultado;
}

// encontrar la gasolinera mas barata para un carburante
export function encontrarMasBarata(gasolineras, tipoCarburante) {
  if (!tipoCarburante || gasolineras.length === 0) return null;
  
  let masBarata = null;
  let precioMinimo = Infinity;
  
  for (const g of gasolineras) {
    const precioStr = g[tipoCarburante];
    if (!precioStr || precioStr === '') continue;
    
    const precio = parseFloat(precioStr.replace(',', '.'));
    if (!isNaN(precio) && precio > 0 && precio < precioMinimo) {
      precioMinimo = precio;
      masBarata = g;
    }
  }
  
  return masBarata;
}

// verificar si una gasolinera está abierta
export function estaAbierta(horario) {
  if (!horario) return null; 
  
  const horarioLower = horario.toLowerCase();
  
  
  if (horarioLower.includes('24h') || horarioLower.includes('24 h')) {
    return true;
  }
  
 
  if (horarioLower.includes('l-d') && horarioLower.includes('24')) {
    return true;
  }
  
  
  return null; 
}
