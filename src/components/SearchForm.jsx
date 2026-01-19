import { useState, useEffect } from 'react';
import { MapPin, Navigation, Search, Filter, Building2, Fuel, ChevronDown } from 'lucide-react';
import { obtenerEmpresas, obtenerTiposCarburante } from '../services/api';
import './SearchForm.css';

export default function SearchForm({ onBuscar, cargando }) {
  const [latitud, setLatitud] = useState('');
  const [longitud, setLongitud] = useState('');
  const [radio, setRadio] = useState(10);
  const [tipoCarburante, setTipoCarburante] = useState('');
  const [empresas, setEmpresas] = useState([]);
  const [empresasSeleccionadas, setEmpresasSeleccionadas] = useState([]);
  const [modoFiltro, setModoFiltro] = useState('none');
  const [geolocalizando, setGeolocalizando] = useState(false);
  const [errorGeo, setErrorGeo] = useState('');

  const tiposCarburante = obtenerTiposCarburante();

  useEffect(() => {
    obtenerEmpresas().then(setEmpresas).catch(console.error);
  }, []);

  const handleGeolocalizacion = () => {
    if (!navigator.geolocation) {
      setErrorGeo('Tu navegador no soporta geolocalización');
      return;
    }

    setGeolocalizando(true);
    setErrorGeo('');

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setLatitud(position.coords.latitude.toFixed(6));
        setLongitud(position.coords.longitude.toFixed(6));
        setGeolocalizando(false);
      },
      (error) => {
        setErrorGeo('Error al obtener ubicación: ' + error.message);
        setGeolocalizando(false);
      }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!latitud || !longitud) {
      setErrorGeo('Por favor, introduce las coordenadas o usa la geolocalización');
      return;
    }

    onBuscar({
      latitud: parseFloat(latitud),
      longitud: parseFloat(longitud),
      radio: parseFloat(radio),
      tipoCarburante,
      empresasSeleccionadas,
      modoFiltroEmpresa: modoFiltro
    });
  };

  const toggleEmpresa = (empresa) => {
    setEmpresasSeleccionadas(prev => 
      prev.includes(empresa)
        ? prev.filter(e => e !== empresa)
        : [...prev, empresa]
    );
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <h2><Search size={20} /> Buscar Gasolineras</h2>
      
      <div className="form-section">
        <h3><MapPin size={16} /> Tu Ubicación</h3>
        
        <div className="coords-row">
          <div className="form-group">
            <label htmlFor="latitud">Latitud</label>
            <input
              type="number"
              id="latitud"
              step="any"
              value={latitud}
              onChange={(e) => setLatitud(e.target.value)}
              placeholder="Ej: 40.4168"
            />
          </div>
          
          <div className="form-group">
            <label htmlFor="longitud">Longitud</label>
            <input
              type="number"
              id="longitud"
              step="any"
              value={longitud}
              onChange={(e) => setLongitud(e.target.value)}
              placeholder="Ej: -3.7038"
            />
          </div>
        </div>

        <button 
          type="button" 
          className="btn-geo"
          onClick={handleGeolocalizacion}
          disabled={geolocalizando}
        >
          <Navigation size={16} />
          {geolocalizando ? 'Obteniendo ubicación...' : 'Usar mi ubicación'}
        </button>

        {errorGeo && <p className="error-msg">{errorGeo}</p>}
      </div>

      <div className="form-section">
        <h3><Filter size={16} /> Filtros</h3>
        
        <div className="form-group">
          <label htmlFor="radio">Radio de búsqueda (km)</label>
          <input
            type="range"
            id="radio"
            min="1"
            max="100"
            value={radio}
            onChange={(e) => setRadio(e.target.value)}
          />
          <span className="range-value">{radio} km</span>
        </div>

        <div className="form-group">
          <label htmlFor="carburante"><Fuel size={14} /> Tipo de Carburante</label>
          <select
            id="carburante"
            value={tipoCarburante}
            onChange={(e) => setTipoCarburante(e.target.value)}
          >
            <option value="">Todos los carburantes</option>
            {tiposCarburante.map(tipo => (
              <option key={tipo.id} value={tipo.id}>{tipo.nombre}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="form-section">
        <h3><Building2 size={16} /> Filtrar por Empresa</h3>
        
        <div className="filter-mode">
          <label>
            <input
              type="radio"
              name="modoFiltro"
              value="none"
              checked={modoFiltro === 'none'}
              onChange={(e) => setModoFiltro(e.target.value)}
            />
            No filtrar
          </label>
          <label>
            <input
              type="radio"
              name="modoFiltro"
              value="whitelist"
              checked={modoFiltro === 'whitelist'}
              onChange={(e) => setModoFiltro(e.target.value)}
            />
            Solo estas
          </label>
          <label>
            <input
              type="radio"
              name="modoFiltro"
              value="blacklist"
              checked={modoFiltro === 'blacklist'}
              onChange={(e) => setModoFiltro(e.target.value)}
            />
            Excluir estas
          </label>
        </div>

        {modoFiltro !== 'none' && (
          <div className="empresas-list">
            {empresas.slice(0, 20).map(empresa => (
              <label key={empresa} className="empresa-chip">
                <input
                  type="checkbox"
                  checked={empresasSeleccionadas.includes(empresa)}
                  onChange={() => toggleEmpresa(empresa)}
                />
                {empresa}
              </label>
            ))}
            {empresas.length > 20 && (
              <span className="more-empresas">+{empresas.length - 20} más</span>
            )}
          </div>
        )}
      </div>

      <button type="submit" className="btn-buscar" disabled={cargando}>
        <Search size={18} />
        {cargando ? 'Buscando...' : 'Buscar Gasolineras'}
      </button>
    </form>
  );
}
