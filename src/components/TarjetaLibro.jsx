import { useState } from 'react';
import Valoracion from './Valoracion';
import BotonFavorito from './BotonFavorito';

export default function TarjetaLibro({
  libro,
  esFavorito = false,
  onFavorito,
  onEliminar,
  onCambiarDisponible,
  onEditar
}) {
  const [hover, setHover] = useState(false);

  const {
    id,
    titulo,
    autor,
    anio,
    genero,
    portada,
    sinopsis,
    disponible = true,
    valoracion = 0
  } = libro;

  const manejarEliminar = () => {
    if (window.confirm(`¿Seguro que quieres eliminar «${titulo}» del catálogo?`)) {
      onEliminar(id);
    }
  };

  return (
    <div className="col">
      <div
        className={`card h-100 ${hover ? 'shadow' : 'shadow-sm'}`}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        <img
          src={portada}
          className="card-img-top bg-light"
          style={{ height: '250px', objectFit: 'cover' }}
          alt={`Portada de ${titulo}`}
        />
        <div className="card-body d-flex flex-column">
          <div className="d-flex flex-wrap gap-1 mb-2">
            <span className="badge bg-primary">{genero}</span>

            {disponible ? (
              <span className="badge bg-success">Disponible</span>
            ) : (
              <span className="badge bg-secondary">Prestado</span>
            )}

            {anio >= 2024 && (
              <span className="badge bg-warning text-dark">Novedad</span>
            )}
          </div>

          <h5 className="card-title">{titulo}</h5>
          <p className="card-text text-muted mb-1">
            {autor} ({anio})
          </p>

          <Valoracion puntuacion={valoracion} />

          <p className="card-text small text-secondary">{sinopsis}</p>

          <div className="mt-auto d-grid gap-2">
            <BotonFavorito
              esFavorito={esFavorito}
              onFavorito={() => onFavorito(id)}
            />

            <button
              type="button"
              className={`btn btn-sm ${disponible ? 'btn-outline-success' : 'btn-outline-secondary'}`}
              onClick={() => onCambiarDisponible(id)}
            >
              {disponible ? 'Prestar' : 'Devolver'}
            </button>

            <div className="btn-group btn-group-sm" role="group">
              <button
                type="button"
                className="btn btn-outline-warning text-dark"
                onClick={() => onEditar(libro)}
              >
                Editar
              </button>
              <button
                type="button"
                className="btn btn-outline-danger"
                onClick={manejarEliminar}
              >
                Eliminar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
