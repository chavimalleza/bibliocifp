
import { useState, useEffect, useRef } from 'react';
import generos from '../data/generos.json';

export default function FormularioLibro({
  onAgregar,
  libroEnEdicion = null,
  onGuardarEdicion,
  onCancelarEdicion
}) {
  const anioActual = new Date().getFullYear();

  // Estados del formulario
  const [titulo, setTitulo] = useState('');
  const [autor, setAutor] = useState('');
  const [anio, setAnio] = useState(anioActual);
  const [genero, setGenero] = useState('');
  const [portada, setPortada] = useState('./logo.png');
  const [sinopsis, setSinopsis] = useState('');
  const [disponible, setDisponible] = useState(true);

  // Estados de validación y mensajes
  const [errores, setErrores] = useState({});
  const [mensajeExito, setMensajeExito] = useState('');
  const [buscandoOL, setBuscandoOL] = useState(false);
  const [errorOL, setErrorOL] = useState('');

  // Referencias para controlar el foco
  const tituloRef = useRef(null);
  const autorRef = useRef(null);
  const anioRef = useRef(null);
  const generoRef = useRef(null);

  // Ocultar mensaje de éxito después de 3 segundos
  useEffect(() => {
    if (!mensajeExito) return;

    const temporizador = setTimeout(() => {
      setMensajeExito('');
    }, 3000);

    return () => clearTimeout(temporizador);
  }, [mensajeExito]);

  // Cargar datos cuando se edita un libro
  useEffect(() => {
    if (libroEnEdicion) {
      setTitulo(libroEnEdicion.titulo);
      setAutor(libroEnEdicion.autor);
      setAnio(libroEnEdicion.anio);
      setGenero(libroEnEdicion.genero);
      setPortada(libroEnEdicion.portada || '/logo.png');
      setSinopsis(libroEnEdicion.sinopsis || '');
      setDisponible(libroEnEdicion.disponible);
      setErrores({});
      setMensajeExito('');
      setErrorOL('');

      tituloRef.current?.focus();
    } else {
      limpiarFormulario();
    }
  }, [libroEnEdicion]);

  // Limpiar formulario
  const limpiarFormulario = () => {
    setTitulo('');
    setAutor('');
    setAnio(anioActual);
    setGenero('');
    setPortada('/logo.png');
    setSinopsis('');
    setDisponible(true);
    setErrores({});
    setErrorOL('');
  };

  // ==========================================
  // BUSCAR LIBROS EN OPEN LIBRARY
  // ==========================================

  const buscarEnOpenLibrary = async () => {
    const consulta = titulo.trim();

    if (!consulta) {
      setErrorOL('Escribe primero un título para buscar en Open Library.');
      tituloRef.current?.focus();
      return;
    }

    setBuscandoOL(true);
    setErrorOL('');

    try {
      // URL correcta de la API de Open Library
      const url = `https://openlibrary.org/search.json?title=${encodeURIComponent(consulta)}&limit=5`;

      const respuesta = await fetch(url);

      if (!respuesta.ok) {
        throw new Error(`Error HTTP ${respuesta.status}`);
      }

      const datos = await respuesta.json();

      // Comprobar si existen resultados
      if (!datos.docs || datos.docs.length === 0) {
        setErrorOL(
          `No se encontraron resultados en Open Library para «${consulta}».`
        );
        return;
      }

      // Obtener el primer resultado
      const primerResultado = datos.docs[0];

      // Recuperar título
      if (primerResultado.title) {
        setTitulo(primerResultado.title);
      }

      // Recuperar autor
      if (primerResultado.author_name?.length > 0) {
        setAutor(primerResultado.author_name[0]);
      }

      // Recuperar año de publicación
      if (primerResultado.first_publish_year) {
        setAnio(primerResultado.first_publish_year);
      }

      // Recuperar portada
      if (primerResultado.cover_i) {
        setPortada(
          `https://covers.openlibrary.org/b/id/${primerResultado.cover_i}-M.jpg`
        );
      }

      // Recuperar sinopsis si está disponible
      if (primerResultado.first_sentence) {
        const frase = Array.isArray(primerResultado.first_sentence)
          ? primerResultado.first_sentence[0]
          : primerResultado.first_sentence;

        setSinopsis(frase);
      }

      setErrorOL('');

    } catch (err) {
      console.error('Error al conectar con Open Library:', err);

      setErrorOL(
        'No se pudo conectar con Open Library. Comprueba tu conexión e inténtalo de nuevo.'
      );

    } finally {
      setBuscandoOL(false);
    }
  };

  // ==========================================
  // VALIDAR Y GUARDAR LIBRO
  // ==========================================

  const handleSubmit = (e) => {
    e.preventDefault();
    setMensajeExito('');

    const nuevosErrores = {};
    let primerCampoErroneo = null;

    // Validar título
    if (!titulo.trim()) {
      nuevosErrores.titulo = 'El título es obligatorio.';

      if (!primerCampoErroneo) {
        primerCampoErroneo = tituloRef;
      }
    }

    // Validar autor
    if (!autor.trim()) {
      nuevosErrores.autor = 'El autor o autora es obligatorio.';

      if (!primerCampoErroneo) {
        primerCampoErroneo = autorRef;
      }
    }

    // Validar año
    const anioNum = Number(anio);

    if (
      !Number.isInteger(anioNum) ||
      anioNum < 1450 ||
      anioNum > anioActual
    ) {
      nuevosErrores.anio = `Indica un año entre 1450 y ${anioActual}.`;

      if (!primerCampoErroneo) {
        primerCampoErroneo = anioRef;
      }
    }

    // Validar género
    if (!genero) {
      nuevosErrores.genero = 'Selecciona un género.';

      if (!primerCampoErroneo) {
        primerCampoErroneo = generoRef;
      }
    }

    setErrores(nuevosErrores);

    if (primerCampoErroneo) {
      primerCampoErroneo.current?.focus();
      return;
    }

    // Preparar objeto del libro
    const datosLibro = {
      titulo: titulo.trim(),
      autor: autor.trim(),
      anio: anioNum,
      genero,
      portada: portada.trim() || '/logo.png',
      sinopsis: sinopsis.trim() || 'Sin sinopsis disponible.',
      disponible,
      valoracion: libroEnEdicion
        ? libroEnEdicion.valoracion
        : 0
    };

    // Actualizar libro existente
    if (libroEnEdicion) {
      onGuardarEdicion({
        ...datosLibro,
        id: libroEnEdicion.id
      });

      setMensajeExito(
        `Libro «${datosLibro.titulo}» actualizado correctamente.`
      );

    } else {
      // Añadir libro nuevo
      onAgregar(datosLibro);

      limpiarFormulario();

      setMensajeExito(
        `Libro «${datosLibro.titulo}» añadido al catálogo.`
      );

      tituloRef.current?.focus();
    }
  };

  // ==========================================
  // INTERFAZ DEL FORMULARIO
  // ==========================================

  return (
    <div className="card shadow-sm">

      {/* Cabecera */}
      <div
        className={`card-header fw-bold ${
          libroEnEdicion
            ? 'bg-warning text-dark'
            : 'bg-dark text-white'
        }`}
      >
        {libroEnEdicion
          ? 'Editar libro'
          : 'Agregar nuevo libro'}
      </div>

      <div className="card-body">

        {/* Mensaje de éxito */}
        {mensajeExito && (
          <div
            className="alert alert-success alert-dismissible fade show"
            role="alert"
          >
            {mensajeExito}

            <button
              type="button"
              className="btn-close"
              aria-label="Cerrar"
              onClick={() => setMensajeExito('')}
            ></button>
          </div>
        )}

        {/* Mensajes de Open Library */}
        {errorOL && (
          <div
            className="alert alert-warning py-2 small"
            role="alert"
          >
            {errorOL}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate>

          {/* TÍTULO Y BÚSQUEDA */}
          <div className="mb-3">
            <label
              htmlFor="formTitulo"
              className="form-label"
            >
              Título *
            </label>

            <div className="input-group">
              <input
                ref={tituloRef}
                type="text"
                id="formTitulo"
                className={`form-control ${
                  errores.titulo ? 'is-invalid' : ''
                }`}
                value={titulo}
                onChange={(e) => setTitulo(e.target.value)}
                placeholder="Ej. El Quijote"
              />

              <button
                type="button"
                className="btn btn-outline-primary"
                onClick={buscarEnOpenLibrary}
                disabled={buscandoOL}
              >
                {buscandoOL
                  ? 'Buscando...'
                  : 'Buscar en Open Library'}
              </button>

              {errores.titulo && (
                <div className="invalid-feedback">
                  {errores.titulo}
                </div>
              )}
            </div>
          </div>

          {/* AUTOR */}
          <div className="mb-3">
            <label
              htmlFor="formAutor"
              className="form-label"
            >
              Autor/a *
            </label>

            <input
              ref={autorRef}
              type="text"
              id="formAutor"
              className={`form-control ${
                errores.autor ? 'is-invalid' : ''
              }`}
              value={autor}
              onChange={(e) => setAutor(e.target.value)}
              placeholder="Ej. Miguel de Cervantes"
            />

            {errores.autor && (
              <div className="invalid-feedback">
                {errores.autor}
              </div>
            )}
          </div>

          {/* AÑO */}
          <div className="mb-3">
            <label
              htmlFor="formAnio"
              className="form-label"
            >
              Año de publicación *
            </label>

            <input
              ref={anioRef}
              type="number"
              id="formAnio"
              className={`form-control ${
                errores.anio ? 'is-invalid' : ''
              }`}
              value={anio}
              onChange={(e) => setAnio(e.target.value)}
            />

            {errores.anio && (
              <div className="invalid-feedback">
                {errores.anio}
              </div>
            )}
          </div>

          {/* GÉNERO */}
          <div className="mb-3">
            <label
              htmlFor="formGenero"
              className="form-label"
            >
              Género *
            </label>

            <select
              ref={generoRef}
              id="formGenero"
              className={`form-select ${
                errores.genero ? 'is-invalid' : ''
              }`}
              value={genero}
              onChange={(e) => setGenero(e.target.value)}
            >
              <option value="">
                Selecciona un género...
              </option>

              {generos.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>

            {errores.genero && (
              <div className="invalid-feedback">
                {errores.genero}
              </div>
            )}
          </div>

          {/* PORTADA */}
          <div className="mb-3">
            <label
              htmlFor="formPortada"
              className="form-label"
            >
              URL de la portada
            </label>

            <input
              type="text"
              id="formPortada"
              className="form-control"
              value={portada}
              onChange={(e) => setPortada(e.target.value)}
              placeholder="/logo.png o https://..."
            />
          </div>

          {/* SINOPSIS */}
          <div className="mb-3">
            <label
              htmlFor="formSinopsis"
              className="form-label"
            >
              Sinopsis (opcional)
            </label>

            <textarea
              id="formSinopsis"
              className="form-control"
              rows="2"
              value={sinopsis}
              onChange={(e) => setSinopsis(e.target.value)}
              placeholder="Breve descripción del libro..."
            ></textarea>
          </div>

          {/* DISPONIBILIDAD */}
          <div className="form-check mb-3">
            <input
              type="checkbox"
              className="form-check-input"
              id="formDisponible"
              checked={disponible}
              onChange={(e) => setDisponible(e.target.checked)}
            />

            <label
              className="form-check-label"
              htmlFor="formDisponible"
            >
              Disponible
            </label>
          </div>

          {/* BOTONES */}
          <div className="d-grid gap-2">

            <button
              type="submit"
              className={`btn ${
                libroEnEdicion
                  ? 'btn-warning'
                  : 'btn-primary'
              }`}
            >
              {libroEnEdicion
                ? 'Guardar cambios'
                : 'Añadir libro'}
            </button>

            {libroEnEdicion && (
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={onCancelarEdicion}
              >
                Cancelar edición
              </button>
            )}

          </div>

        </form>
      </div>
    </div>
  );
}
