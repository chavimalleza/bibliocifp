# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the Oxlint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and Oxlint's TypeScript related rules in your project.

## Ejecución doble de `useEffect` en desarrollo

En modo desarrollo, React envuelve la aplicación con `<StrictMode>`, que monta, desmonta y vuelve a montar cada componente una vez al inicio para comprobar que los efectos tienen una función de limpieza adecuada y no dejan fugas de memoria o suscripciones abiertas. En producción (`npm run build`), `<StrictMode>` no realiza este doble ciclo y cada efecto se ejecuta únicamente una vez por montaje real.

## Persistencia de los datos

Los libros añadidos, editados o eliminados desde la interfaz se guardan únicamente en la memoria del navegador mediante el estado de React (`useState`). Al recargar la página, la aplicación vuelve a ejecutar el `fetch` sobre el archivo estático `public/libros.json`, perdiendo los cambios realizados en la sesión.