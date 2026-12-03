import { useReducer, useEffect } from 'react';

const LIMITE_DESCANSO = 25 * 60; // 1500 segundos

const estadoInicialTemporizador = {
  segundos: 0,
  enMarcha: false
};

function temporizadorReducer(estado, accion) {
  switch (accion.type) {
    case 'iniciar':
      if (estado.segundos >= LIMITE_DESCANSO) return estado;
      return { ...estado, enMarcha: true };

    case 'pausar':
      return { ...estado, enMarcha: false };

    case 'reiniciar':
      return { segundos: 0, enMarcha: false };

    case 'tic': {
      const siguiente = estado.segundos + 1;
      if (siguiente >= LIMITE_DESCANSO) {
        return { segundos: LIMITE_DESCANSO, enMarcha: false };
      }
      return { ...estado, segundos: siguiente };
    }

    default:
      return estado;
  }
}

export default function TemporizadorLectura() {
  const [estado, dispatch] = useReducer(
    temporizadorReducer,
    estadoInicialTemporizador
  );

  const { segundos, enMarcha } = estado;
  const descansoAlcanzado = segundos >= LIMITE_DESCANSO;

  useEffect(() => {
    if (!enMarcha) return;

    const intervalo = setInterval(() => {
      dispatch({ type: 'tic' });
    }, 1000);

    return () => {
      console.log('Limpieza del temporizador: intervalo detenido');
      clearInterval(intervalo);
    };
  }, [enMarcha]);

  const minutosFormateados = String(Math.floor(segundos / 60)).padStart(2, '0');
  const segundosFormateados = String(segundos % 60).padStart(2, '0');

  return (
    <div className="card shadow-sm border-primary mb-4">
      <div className="card-body d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
        <div>
          <h5 className="card-title mb-1">Temporizador de lectura</h5>
          <p className="display-6 fw-bold font-monospace mb-0 text-primary">
            {minutosFormateados}:{segundosFormateados}
          </p>
        </div>

        {descansoAlcanzado && (
          <div className="alert alert-info mb-0 py-2 px-3 fw-semibold" role="alert">
            Descansa cinco minutos
          </div>
        )}

        <div className="btn-group" role="group" aria-label="Controles del temporizador">
          <button
            type="button"
            className="btn btn-success"
            onClick={() => dispatch({ type: 'iniciar' })}
            disabled={enMarcha || descansoAlcanzado}
          >
            Iniciar
          </button>
          <button
            type="button"
            className="btn btn-warning"
            onClick={() => dispatch({ type: 'pausar' })}
            disabled={!enMarcha}
          >
            Pausar
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={() => dispatch({ type: 'reiniciar' })}
            disabled={segundos === 0 && !enMarcha}
          >
            Reiniciar
          </button>
        </div>
      </div>
    </div>
  );
}
