# Evidencias RA1 Tarea 1

## Navegador, Vite, HTML, CSS y JSX
El navegador solo entiende HTML, CSS y JS normal, no entiende JSX. Vite hace de servidor mientras programamos y traduce el JSX a JS para que el navegador lo pueda leer, y cuando haces npm run build lo empaqueta todo en la carpeta dist

- HTML: es el archivo index.html que tiene el div root donde se mete toda la pagina
- CSS: es para poner los estilos, colores, tamaños y eso
- JSX: es lo que usamos en React para escribir etiquetas tipo HTML dentro del codigo JS

Ventajas:
- Arranca rapido y cuando guardas se actualiza solo en el navegador
- Puedes separar la pagina en componentes y queda mas ordenado

Limitaciones:
- No puedes abrir el archivo jsx directo en el navegador, hace falta Vite para compilarlo
- Tienes que tener Node instalado y la carpeta node_modules ocupa bastante

## Script directo, modulo externo y evento
- Script directo: es el codigo JS que pones dentro de la etiqueta script en el HTML, se ejecuta del tiron
- Modulo externo: es un archivo aparte que importas con import/export o type="module" para no tener todo mezclado
- Evento: es algo que hace el usuario, como hacer clic en un boton (onClick), y solo se ejecuta cuando pasa eso

## Recorrido desde index.html hasta App
Primero el navegador abre index.html, que tiene el div con id="root" y llama a src/main.jsx. Vite traduce main.jsx a JS normal. Luego main.jsx busca ese div root y pinta ahi dentro el componente App. Por ultimo App pinta Cabecera y ConciertoCard con los datos del objeto y ya se ve todo en pantalla

## Registro de acciones
- Elements: ![alt text](image-1.png)
- Console: ![alt text](image-2.png)
- Sources: ![alt text](image-3.png)
- Network: ![alt text](image-4.png)