import { useState, useEffect } from 'react';
import { Fuel, MapPin, Search, TrendingDown, Loader2 } from 'lucide-react';
import SearchForm from './components/SearchForm';
import StationList from './components/StationList';
import { obtenerGasolineras, precargarDatos } from './services/api';
import { filtrarGasolineras } from './utils/filters';
import './App.css';

function App() {
  const [gasolineras, setGasolineras] = useState([]);
  const [tipoCarburante, setTipoCarburante] = useState('');
  const [cargando, setCargando] = useState(false);
  const [precargando, setPrecargando] = useState(true);
  const [error, setError] = useState('');
  const [buscado, setBuscado] = useState(false);

 
  useEffect(() => {
    precargarDatos().finally(() => setPrecargando(false));
  }, []);

  const handleBuscar = async (filtros) => {
    setCargando(true);
    setError('');
    setTipoCarburante(filtros.tipoCarburante);
    
    try {
      const todasGasolineras = await obtenerGasolineras();
      const gasolinerasFiltradas = filtrarGasolineras(todasGasolineras, filtros);
      setGasolineras(gasolinerasFiltradas);
      setBuscado(true);
    } catch (err) {
      console.error('Error:', err);
      setError('Error al obtener datos de la API. Por favor, inténtalo de nuevo.');
    } finally {
      setCargando(false);
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1><Fuel size={28} /> Buscador de Gasolineras</h1>
        <p>Encuentra las gasolineras más cercanas y baratas cerca de ti</p>
        {precargando && (
          <div className="preload-status">
            <Loader2 size={14} className="spinner-inline" /> Cargando datos...
          </div>
        )}
      </header>

      <main className="app-main">
        <section className="input-section">
          <SearchForm onBuscar={handleBuscar} cargando={cargando} />
        </section>

        <section className="output-section">
          {buscado ? (
            <StationList 
              gasolineras={gasolineras} 
              tipoCarburante={tipoCarburante}
              cargando={cargando}
              error={error}
            />
          ) : (
            <div className="welcome-message">
              <Fuel size={64} strokeWidth={1} className="welcome-icon" />
              <h2>Bienvenido</h2>
              <p>Introduce tu ubicación o usa la geolocalización para encontrar las gasolineras más cercanas.</p>
              <div className="features">
                <div className="feature">
                  <MapPin size={24} />
                  <span>Encuentra la más cercana</span>
                </div>
                <div className="feature">
                  <TrendingDown size={24} />
                  <span>Compara precios</span>
                </div>
                <div className="feature">
                  <Search size={24} />
                  <span>Filtra por empresa</span>
                </div>
              </div>
            </div>
          )}
        </section>
      </main>

      <footer className="app-footer">
      </footer>
    </div>
  );
}

export default App;
