export default function Cabecera({ numFavoritos = 0, modoLectura, onToggleModoLectura }) {
  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container">
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img
              src="./logo.png"
              alt="Logo BiBliTec"
              width="32"
              height="32"
              className="d-inline-block align-text-top me-2"
            />
            BiBliTec
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#menuPrincipal"
            aria-controls="menuPrincipal"
            aria-expanded="false"
            aria-label="Alternar navegación"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="menuPrincipal">
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-lg-center gap-lg-2">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#catalogo">
                  Catálogo
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#novedades">
                  Novedades
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link d-flex align-items-center gap-1" href="#catalogo">
                  Favoritos
                  <span className="badge rounded-pill bg-danger">{numFavoritos}</span>
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  id="dropdownGeneros"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Géneros
                </a>
                <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="dropdownGeneros">
                  <li><a className="dropdown-item" href="#catalogo">Novela</a></li>
                  <li><a className="dropdown-item" href="#catalogo">Ensayo</a></li>
                  <li><a className="dropdown-item" href="#catalogo">Poesía</a></li>
                  <li><a className="dropdown-item" href="#catalogo">Cómic</a></li>
                </ul>
              </li>
              <li className="nav-item ms-lg-2">
                <button
                  type="button"
                  className={`btn btn-sm ${modoLectura ? 'btn-info' : 'btn-outline-info'}`}
                  onClick={onToggleModoLectura}
                >
                  {modoLectura ? 'Ocultar modo lectura' : 'Modo lectura'}
                </button>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <header className="bg-primary text-white text-center py-5 mb-4">
        <div className="container-fluid">
          <h1 className="display-4 fw-bold">BiBliTec</h1>
          <p className="lead mb-0">
            Bienvenido a tu espacio de lectura, estudio y descubrimiento digital.
          </p>
        </div>
      </header>
    </>
  );
}
