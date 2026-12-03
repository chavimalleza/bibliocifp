import { useState, useReducer, useEffect, useMemo } from 'react';
import generos from './data/generos.json';
import { librosReducer, estadoInicialLibros } from './reducers/librosReducer';
import { useEstanteria } from './context/EstanteriaContext';
import Cabecera from './components/Cabecera';
import Catalogo from './components/Catalogo';
import FormularioLibro from './components/FormularioLibro';
import TemporizadorLectura from './components/TemporizadorLectura';
import PieDePagina from './components/PieDePagina';

export default function App() {
  const [estadoLibros, dispatch] = useReducer(librosReducer, estadoInicialLibros);
  const { libros, cargando, error } = estadoLibros;

  const { estanteria, alternarEnEstanteria, quitarDeEstanteria } = useEstanteria();

  const [intentos, setIntentos] = useState(0);
  const [libroEnEdicion, setLibroEnEdicion] = useState(null);
  const [modoLectura, setModoLectura] = useState(false);

  const [busqueda, setBusqueda] = useState('');
  const [generoSeleccionado, setGeneroSeleccionado] = useState('Todos');
  const [soloDisponibles, setSoloDisponibles] = useState(false);
  const [ordenPor, setOrdenPor] = useState('titulo');

  // Carga del catálogo enviando acciones al reducer
  useEffect(() => {
    async function cargarLibros() {
      dispatch({ type: 'cargaIniciada' });

      try {
        const response = await fetch('./libros.json');
        if (!response.ok) {
          throw new Error(`Error HTTP: ${response.status}`);
        }
        const datos = await response.json();
        dispatch({ type: 'cargaCorrecta', libros: datos });
      } catch (err) {
        dispatch({
          type: 'cargaFallida',
          mensaje: 'No se ha podido cargar el catálogo'
        });
      }
    }

    cargarLibros();
  }, [intentos]);

  useEffect(() => {
    document.title = `BiblioCIFP (${estanteria.length} en estantería)`;
  }, [estanteria.length]);

  // El id se genera en el manejador antes del dispatch (reducer puro)
  const agregarLibro = (nuevoLibro) => {
    const libroConId = {
      ...nuevoLibro,
      id: crypto.randomUUID ? crypto.randomUUID() : Date.now()
    };
    dispatch({ type: 'agregado', libro: libroConId });
  };

  const eliminarLibro = (id) => {
    dispatch({ type: 'eliminado', id });
    quitarDeEstanteria(id);
    if (libroEnEdicion && libroEnEdicion.id === id) {
      setLibroEnEdicion(null);
    }
  };

  const cambiarDisponible = (id) => {
    dispatch({ type: 'disponibilidadCambiada', id });
  };

  const guardarEdicion = (libroActualizado) => {
    dispatch({ type: 'editado', libro: libroActualizado });
    setLibroEnEdicion(null);
  };

  const limpiarFiltros = () => {
    setBusqueda('');
    setGeneroSeleccionado('Todos');
    setSoloDisponibles(false);
    setOrdenPor('titulo');
  };

  const librosFiltradosYOrdenados = useMemo(() => {
    const textoNormalizado = busqueda.trim().toLowerCase();

    const filtrados = libros.filter((libro) => {
      const coincideTexto =
        libro.titulo.toLowerCase().includes(textoNormalizado) ||
        libro.autor.toLowerCase().includes(textoNormalizado);

      const coincideGenero =
        generoSeleccionado === 'Todos' || libro.genero === generoSeleccionado;

      const coincideDisponible = !soloDisponibles || libro.disponible;

      return coincideTexto && coincideGenero && coincideDisponible;
    });

    return [...filtrados].sort((a, b) => {
      if (ordenPor === 'titulo') return a.titulo.localeCompare(b.titulo, 'es');
      if (ordenPor === 'autor') return a.autor.localeCompare(b.autor, 'es');
      if (ordenPor === 'anio') return b.anio - a.anio;
      return 0;
    });
  }, [libros, busqueda, generoSeleccionado, soloDisponibles, ordenPor]);

  return (
    <div className="bg-light min-vh-100 d-flex flex-column">
      <Cabecera
        numFavoritos={estanteria.length}
        modoLectura={modoLectura}
        onToggleModoLectura={() => setModoLectura((prev) => !prev)}
      />

      <main className="container my-5 flex-grow-1">
        {modoLectura && <TemporizadorLectura />}

        <form
          onSubmit={(event) => event.preventDefault()}
          className="card card-body shadow-sm mb-4"
        >
          <div className="row g-3 align-items-end">
            <div className="col-12 col-md-4">
              <label htmlFor="buscadorTexto" className="form-label fw-semibold">
                Buscar por título o autor
              </label>
              <input
                type="text"
                id="buscadorTexto"
                className="form-control"
                placeholder="Ej. Orwell, Sapiens, 1984..."
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
              />
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="filtroGenero" className="form-label fw-semibold">
                Género
              </label>
              <select
                id="filtroGenero"
                className="form-select"
                value={generoSeleccionado}
                onChange={(e) => setGeneroSeleccionado(e.target.value)}
              >
                <option value="Todos">Todos los géneros</option>
                {generos.map((genero) => (
                  <option key={genero} value={genero}>
                    {genero}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-12 col-md-3">
              <label htmlFor="ordenarPor" className="form-label fw-semibold">
                Ordenar por
              </label>
              <select
                id="ordenarPor"
                className="form-select"
                value={ordenPor}
                onChange={(e) => setOrdenPor(e.target.value)}
              >
                <option value="titulo">Título (A-Z)</option>
                <option value="anio">Año (más reciente primero)</option>
                <option value="autor">Autor (A-Z)</option>
              </select>
            </div>

            <div className="col-12 col-md-2 d-grid">
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={limpiarFiltros}
              >
                Limpiar filtros
              </button>
            </div>

            <div className="col-12">
              <div className="form-check form-switch">
                <input
                  className="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="switchDisponibles"
                  checked={soloDisponibles}
                  onChange={(e) => setSoloDisponibles(e.target.checked)}
                />
                <label className="form-check-label" htmlFor="switchDisponibles">
                  Solo disponibles
                </label>
              </div>
            </div>
          </div>
        </form>

        <div className="row g-4">
          <div className="col-12 col-lg-8">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h2 className="mb-0">Catálogo destacado</h2>
              {!cargando && !error && (
                <span className="text-muted fw-semibold">
                  Mostrando {librosFiltradosYOrdenados.length} de {libros.length} libros
                </span>
              )}
            </div>

            {cargando && (
              <div className="text-center my-5">
                <div className="spinner-border text-primary" role="status">
                  <span className="visually-hidden">Cargando catálogo…</span>
                </div>
                <p className="mt-2 text-muted fw-semibold">Cargando catálogo…</p>
              </div>
            )}

            {!cargando && error && (
              <div className="alert alert-danger d-flex justify-content-between align-items-center" role="alert">
                <span>{error}</span>
                <button
                  type="button"
                  className="btn btn-danger btn-sm"
                  onClick={() => setIntentos((prev) => prev + 1)}
                >
                  Reintentar
                </button>
              </div>
            )}

            {!cargando && !error && (
              <Catalogo
                libros={librosFiltradosYOrdenados}
                favoritos={estanteria}
                onFavorito={alternarEnEstanteria}
                onEliminar={eliminarLibro}
                onCambiarDisponible={cambiarDisponible}
                onEditar={(libro) => setLibroEnEdicion(libro)}
                textoBusqueda={busqueda}
              />
            )}
          </div>

          <aside className="col-12 col-lg-4">
            <FormularioLibro
              onAgregar={agregarLibro}
              libroEnEdicion={libroEnEdicion}
              onGuardarEdicion={guardarEdicion}
              onCancelarEdicion={() => setLibroEnEdicion(null)}
            />
          </aside>
        </div>
      </main>

      <PieDePagina />
    </div>
  );
}
