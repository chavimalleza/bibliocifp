# BiblioCIFP — Aplicación de Gestión de Biblioteca

Aplicación web desarrollada con **React**, **Vite** y **Bootstrap 5** para consultar, filtrar, ordenar, dar de alta, editar y gestionar préstamos de un catálogo de libros, además de incluir una estantería personal y un temporizador de lectura.

## Enlace en producción (Ampliación)
- **Web publicada en GitHub Pages:https://chavimalleza.github.io/bibliocifp/

---

## Instalación y ejecución

1. Clonar o descomprimir el proyecto y entrar en la carpeta:
   ```bash
   cd bibliocifp
   ```
2. Instalar las dependencias:
   ```bash
   npm install
   ```
3. Arrancar el servidor de desarrollo:
   ```bash
   npm run dev
   ```
4. Generar y previsualizar la versión de producción:
   ```bash
   npm run build
   npm run preview
   ```

---

## Notas técnicas del desarrollo

- **Ejecución doble de `useEffect` en desarrollo:** En desarrollo, React envuelve la aplicación con `<StrictMode>`, que monta, desmonta y vuelve a montar los componentes al inicio para comprobar que los efectos limpian correctamente sus recursos (`clearInterval`, `clearTimeout`). En producción (`npm run build`), `<StrictMode>` no realiza este doble ciclo y cada efecto se ejecuta una sola vez.
- **Persistencia de los datos:** Los libros añadidos, editados o eliminados se almacenan en memoria mediante `useReducer`. Al recargar la página, la aplicación vuelve a leer el archivo estático `libros.json` con `fetch`, perdiendo las modificaciones de la sesión.

---

## Revisión de usabilidad y accesibilidad

- [x] **Todas las imágenes tienen un `alt` descriptivo:** Se revisó que el logotipo (`alt="Logo BiBliTec"`) y cada portada (`alt={\`Portada de \${titulo}\`}`) describan claramente su contenido.
- [x] **Todos los campos tienen etiqueta enlazada y los errores dicen cómo corregirlos:** Todos los `<input>` y `<select>` tienen su `<label htmlFor="...">` enlazada, y la validación muestra mensajes claros en `invalid-feedback` (por ejemplo, *«Indica un año entre 1450 y 2026»*).
- [x] **Se puede usar toda la aplicación solo con el teclado (`Tab`, `Intro`, `Esc`) y el foco se ve:** Se utilizan controles nativos accesibles con foco visible de Bootstrap y gestión automática del foco con `useRef` al validar o añadir un libro.
- [x] **El texto se lee bien en los dos temas:** Se comprobó el contraste entre texto y fondo en botones, badges, alertas y cabecera.
- [x] **Los botones dicen qué hacen y las acciones destructivas piden confirmación:** Se usan textos descriptivos (*«Prestar»*, *«Devolver»*, *«Añadir libro»*, *«Limpiar filtros»*) y *«Eliminar»* pide confirmación mediante `window.confirm`.
- [x] **La interfaz funciona a 375, 768 y 1280 px:** Comprobado en el inspector del navegador: 1 columna en móvil (`375 px`) con formulario debajo, 2 columnas en tableta (`768 px`) y 3 columnas con barra lateral en escritorio (`1280 px`).
- [x] **La consola no muestra errores ni avisos:** Verificada la limpieza de claves `key` en listas, atributos JSX (`className`, `htmlFor`) y limpieza de temporizadores en consola.

---

## Prueba con un usuario

| Tarea realizada | Tiempo | Errores cometidos | Comentarios del usuario |
| :--- | :---: | :--- | :--- |
| **1. Buscar un libro de un autor dado** | 11 s | Ninguno | El filtrado en tiempo real al escribir resulta rápido e intuitivo. |
| **2. Dar de alta un libro nuevo** | 34 s | Intentó enviar el formulario sin elegir género | Valoró positivamente que el cursor saltara automáticamente al campo con error y que la alerta de éxito desapareciera sola. |
| **3. Añadirlo a su estantería** | 8 s | Dudó al principio dónde consultar los libros guardados | Sugirió añadir un acceso rápido o filtro para ver solo los libros de su estantería. |

**Mejora aplicada a partir de la prueba:** Se revisaron las rutas relativas (`./`) para asegurar que todas las portadas y datos carguen sin fallos en el despliegue, y se destacó visualmente el contador en la cabecera (`Estantería / Favoritos`) para dar mayor visibilidad al estado guardado.

---

## Capturas de pantalla

### Vista en escritorio (1280 px)
![Vista en escritorio](capturas/escritorio.png)

### Vista en móvil (375 px)
![Vista en móvil](capturas/movil.png)

### Modo lectura (Temporizador)
![Modo lectura](capturas/temporizador.png)
