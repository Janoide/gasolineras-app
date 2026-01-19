import { Fuel, MapPin, TrendingDown, Loader2 } from 'lucide-react';
import StationCard from './StationCard';
import { encontrarMasBarata } from '../utils/filters';
import './StationList.css';

export default function StationList({ gasolineras, tipoCarburante, cargando, error }) {
  if (cargando) {
    return (
      <div className="station-list loading">
        <Loader2 className="spinner" size={40} />
        <p>Buscando gasolineras cercanas...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="station-list error">
        <p>{error}</p>
      </div>
    );
  }

  if (!gasolineras || gasolineras.length === 0) {
    return (
      <div className="station-list empty">
        <Fuel size={48} strokeWidth={1.5} />
        <p>No se encontraron gasolineras con los filtros seleccionados.</p>
        <p className="hint">Prueba a aumentar el radio de búsqueda o cambiar los filtros.</p>
      </div>
    );
  }

  const masCercana = gasolineras[0];
  const masBarata = tipoCarburante ? encontrarMasBarata(gasolineras, tipoCarburante) : null;

  return (
    <div className="station-list">
      <div className="results-header">
        <h2><Fuel size={20} /> Resultados</h2>
        <span className="results-count">{gasolineras.length} gasolineras</span>
      </div>

      <div className="stats-bar">
        <div className="stat">
          <MapPin size={16} />
          <span className="stat-label">Más cercana:</span>
          <span className="stat-value">{masCercana?.Rótulo} ({masCercana?.distancia.toFixed(2)} km)</span>
        </div>
        {masBarata && tipoCarburante && (
          <div className="stat">
            <TrendingDown size={16} />
            <span className="stat-label">Más barata:</span>
            <span className="stat-value">
              {masBarata.Rótulo} ({parseFloat(masBarata[tipoCarburante]?.replace(',', '.')).toFixed(3)} €/L)
            </span>
          </div>
        )}
      </div>

      <div className="stations-grid">
        {gasolineras.map((gasolinera, index) => (
          <StationCard
            key={`${gasolinera.IDEESS}-${index}`}
            gasolinera={gasolinera}
            tipoCarburante={tipoCarburante}
            esMasCercana={gasolinera === masCercana}
            esMasBarata={gasolinera === masBarata}
          />
        ))}
      </div>
    </div>
  );
}
