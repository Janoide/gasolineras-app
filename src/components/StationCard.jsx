import { MapPin, Clock, Building2, Mail, CircleCheck, CircleX, CircleDashed, TrendingDown } from 'lucide-react';
import { estaAbierta } from '../utils/filters';
import './StationCard.css';

export default function StationCard({ gasolinera, tipoCarburante, esMasCercana, esMasBarata }) {
  const precio = gasolinera[tipoCarburante];
  const precioNum = precio ? parseFloat(precio.replace(',', '.')) : null;
  const abierta = estaAbierta(gasolinera.Horario);

  // campos de precios de la API
  const precios = [
    { campo: 'Precio Gasolina 95 E5', nombre: 'Gasolina 95 E5' },
    { campo: 'Precio Gasolina 95 E10', nombre: 'Gasolina 95 E10' },
    { campo: 'Precio Gasolina 95 E5 Premium', nombre: 'Gasolina 95 Premium' },
    { campo: 'Precio Gasolina 98 E5', nombre: 'Gasolina 98 E5' },
    { campo: 'Precio Gasolina 98 E10', nombre: 'Gasolina 98 E10' },
    { campo: 'Precio Gasoleo A', nombre: 'Gasóleo A' },
    { campo: 'Precio Gasoleo B', nombre: 'Gasóleo B' },
    { campo: 'Precio Gasoleo Premium', nombre: 'Gasóleo Premium' },
    { campo: 'Precio GLP', nombre: 'GLP' },
    { campo: 'Precio GNC', nombre: 'GNC' },
  ];

  const preciosDisponibles = precios.filter(p => {
    const valor = gasolinera[p.campo];
    return valor && valor !== '' && valor !== ' ';
  });

  return (
    <div className={`station-card ${esMasCercana ? 'cercana' : ''} ${esMasBarata ? 'barata' : ''}`}>
      {(esMasCercana || esMasBarata) && (
        <div className="badges">
          {esMasCercana && <span className="badge cercana"><MapPin size={12} /> Más cercana</span>}
          {esMasBarata && <span className="badge barata"><TrendingDown size={12} /> Más barata</span>}
        </div>
      )}
      
      <div className="station-header">
        <h3 className="station-name">{gasolinera.Rótulo || 'Sin nombre'}</h3>
        <span className={`status ${abierta === true ? 'abierta' : abierta === false ? 'cerrada' : 'desconocida'}`}>
          {abierta === true ? <><CircleCheck size={12} /> Abierta</> : 
           abierta === false ? <><CircleX size={12} /> Cerrada</> : 
           <><CircleDashed size={12} /> Horario variable</>}
        </span>
      </div>

      <p className="station-address">
        <MapPin size={14} /> {gasolinera.Dirección}, {gasolinera.Localidad}, {gasolinera.Provincia}
      </p>

      <div className="station-info">
        <div className="info-item distance">
          <span className="label">Distancia</span>
          <span className="value">{gasolinera.distancia.toFixed(2)} km</span>
        </div>
        
        {precioNum && (
          <div className="info-item price">
            <span className="label">Precio</span>
            <span className="value">{precioNum.toFixed(3)} €/L</span>
          </div>
        )}
      </div>

      <div className="station-details">
        <p><Building2 size={14} /> <strong>Empresa:</strong> {gasolinera.Rótulo}</p>
        <p><Clock size={14} /> <strong>Horario:</strong> {gasolinera.Horario || 'No disponible'}</p>
        <p><Mail size={14} /> <strong>C.P.:</strong> {gasolinera['C.P.']}</p>
      </div>

      {preciosDisponibles.length > 0 && (
        <div className="all-prices">
          <h4>Todos los precios:</h4>
          <div className="prices-grid">
            {preciosDisponibles.map(p => (
              <div key={p.campo} className="price-item">
                <span>{p.nombre}</span>
                <span>{gasolinera[p.campo]} €</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
