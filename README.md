# Ludoteca familiar

Juegos de mesa clásicos para jugar en casa, también sin conexión (app instalable desde el navegador).

## Juegos
- **Parchís** (listo): de 2 a 6 jugadores; los puestos que no son personas los juega la máquina (fácil, media o difícil).
- **La escalera** (listo): de 2 a 6 jugadores, con escaleras, serpientes, rebote en la meta y el 6 repite (opcionales).
- **Dog** (próximamente)

## Publicar en GitHub Pages
1. Crea un repositorio (por ejemplo `ludoteca`) y sube `index.html`, `sw.js`, `manifest.json`, `icon.svg` y `README.md`. Los personajes animados ya van dentro de `index.html`; la carpeta `fichas/` es solo el original de los GIFs y no hace falta subirla. La carpeta `.claude/` tampoco.
2. Settings → Pages → Branch `main`, carpeta `/ (root)`.
3. Abre la dirección en el móvil o la tablet y elige "Añadir a pantalla de inicio". Tras la primera carga funciona sin internet.

## Añadir un juego nuevo
En `index.html`, al final del script, la lista `GAMES` es la estantería. Cada juego es una entrada con `id`, `name`, `desc`, `ready` y una función `open()` que muestra su pantalla. Añade la sección HTML del juego y su módulo (como `Parchis`), cambia `ready:true` y sube `VERSION` en `sw.js`.

## Fichas personalizadas
En la configuración del Parchís, el botón «Ficha ▾» de cada jugador permite elegir color (los 6, también con 4 jugadores), un personaje animado (carpeta `fichas/`), un dibujo o una foto propia. La foto se guarda en el navegador de ese dispositivo.
