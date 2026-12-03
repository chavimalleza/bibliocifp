export const estadoInicialLibros = {
  libros: [],
  cargando: true,
  error: null
};

export function librosReducer(estado, accion) {
  switch (accion.type) {
    case 'cargaIniciada':
      return {
        ...estado,
        cargando: true,
        error: null
      };

    case 'cargaCorrecta':
      return {
        libros: accion.libros,
        cargando: false,
        error: null
      };

    case 'cargaFallida':
      return {
        ...estado,
        cargando: false,
        error: accion.mensaje
      };

    case 'agregado':
      return {
        ...estado,
        libros: [...estado.libros, accion.libro]
      };

    case 'eliminado':
      return {
        ...estado,
        libros: estado.libros.filter((libro) => libro.id !== accion.id)
      };

    case 'disponibilidadCambiada':
      return {
        ...estado,
        libros: estado.libros.map((libro) =>
          libro.id === accion.id
            ? { ...libro, disponible: !libro.disponible }
            : libro
        )
      };

    case 'editado':
      return {
        ...estado,
        libros: estado.libros.map((libro) =>
          libro.id === accion.libro.id ? accion.libro : libro
        )
      };

    default:
      return estado;
  }
}
