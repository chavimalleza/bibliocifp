export default function Seccion({ titulo, mostrados, total, children }) {
  return (
    <section id="catalogo" className="col-12 col-lg-9">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h2 className="mb-0">{titulo}</h2>
        <span className="text-muted fw-semibold">
          Mostrando {mostrados} de {total} libros
        </span>
      </div>
      {children}
    </section>
  );
}
