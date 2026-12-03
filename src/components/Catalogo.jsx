import TarjetaLibro from './TarjetaLibro';

export default function Catalogo({
  libros,
  favoritos,
  onFavorito,
  onEliminar,
  onCambiarDisponible,
  onEditar,
  textoBusqueda
}) {
  if (libros.length === 0) {
    return (
      <div className="alert alert-warning" role="alert">
        {textoBusqueda
          ? `No hay libros que coincidan con «${textoBusqueda}»`
          : 'No hay libros que coincidan con los filtros seleccionados.'}
      </div>
    );
  }

  return (
    <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
      {libros.map((libro) => (
        <TarjetaLibro
          key={libro.id}
          libro={libro}
          esFavorito={favoritos.includes(libro.id)}
          onFavorito={onFavorito}
          onEliminar={onEliminar}
          onCambiarDisponible={onCambiarDisponible}
          onEditar={onEditar}
        />
      ))}
    </div>
  );
}
