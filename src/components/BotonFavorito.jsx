export default function BotonFavorito({ esFavorito, onFavorito }) {
  return (
    <button
      type="button"
      className={`btn btn-sm ${esFavorito ? 'btn-danger' : 'btn-outline-danger'}`}
      onClick={onFavorito}
    >
      {esFavorito ? '♥ En favoritos' : '♡ Añadir a favoritos'}
    </button>
  );
}
