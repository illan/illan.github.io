# Página personal de Illan Palao

Sitio estático hecho con HTML, CSS y JavaScript, pensado para publicarse en GitHub Pages.

## Archivos

- `index.html`: contenido y enlaces a LinkedIn y GitHub.
- `styles.css`: diseño adaptable a móviles y ordenadores.
- `script.js`: carga los repositorios públicos de `illanpalao` desde la API de GitHub, excluye los archivados y pagina los resultados.

Los repositorios fork que no estén archivados también se muestran si son públicos y pertenecen a la cuenta. Para ocultarlos, añade `&& !repo.fork` al filtro de `script.js`.

## Publicación

1. Haz una copia de seguridad de los archivos actuales del repositorio que publica `illan.github.io`.
2. Descarga y descomprime este paquete.
3. Copia `index.html`, `styles.css` y `script.js` a la carpeta raíz de la rama/carpeta que publica el sitio. Si ya existe un `index.html`, reemplázalo solo después de guardar una copia.
4. En GitHub, abre el repositorio del sitio y entra en **Settings → Pages**.
5. Comprueba que la fuente de publicación sea la rama y carpeta correctas (por ejemplo, `main` y `/(root)`), o conserva la configuración que ya funcione.
6. Guarda los cambios y espera a que termine la publicación.
7. Abre `https://illan.github.io/` y prueba los enlaces y la carga de repositorios.

Si editas directamente desde la web de GitHub: abre cada archivo, pulsa el lápiz para editarlo o crea un archivo nuevo, pega el contenido, y confirma los cambios con un commit.

## Notas

- La lista necesita conexión a Internet para consultar la API pública de GitHub.
- No se requiere token ni clave API.
- GitHub puede limitar temporalmente las peticiones anónimas; en ese caso se muestra un aviso y queda disponible el enlace directo al perfil.
- El sitio es público: no incluyas datos personales que no quieras publicar.
