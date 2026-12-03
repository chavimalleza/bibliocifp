import { createContext, useContext, useReducer } from 'react';

const EstanteriaContext = createContext(null);

function estanteriaReducer(estado, accion) {
  switch (accion.type) {
    case 'alternar':
      return estado.includes(accion.id)
        ? estado.filter((item) => item !== accion.id)
        : [...estado, accion.id];

    case 'quitar':
      return estado.filter((item) => item !== accion.id);

    case 'vaciar':
      return [];

    default:
      return estado;
  }
}

export function EstanteriaProvider({ children }) {
  const [estanteria, dispatch] = useReducer(estanteriaReducer, []);

  const alternarEnEstanteria = (id) => dispatch({ type: 'alternar', id });
  const quitarDeEstanteria = (id) => dispatch({ type: 'quitar', id });

  return (
    <EstanteriaContext.Provider
      value={{ estanteria, alternarEnEstanteria, quitarDeEstanteria }}
    >
      {children}
    </EstanteriaContext.Provider>
  );
}

export function useEstanteria() {
  return useContext(EstanteriaContext);
}
