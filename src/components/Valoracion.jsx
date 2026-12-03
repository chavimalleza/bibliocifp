export default function Valoracion({ puntuacion = 0 }) {
  const estrellas = Array.from({ length: 5 }, (_, i) => i + 1);

  return (
    <div className="mb-2 text-warning fs-5" aria-label={`Valoración: ${puntuacion} de 5`}>
      {estrellas.map((posicion) => (
        <span key={posicion}>
          {posicion <= puntuacion ? '★' : '☆'}
        </span>
      ))}
    </div>
  );
}
