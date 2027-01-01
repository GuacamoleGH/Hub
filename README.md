# GuacamoleGH Hub

Directorio estático de aplicaciones públicas y privadas. La rejilla usa una columna en móvil, dos desde 640 px y tres desde 1024 px. El tema inicial es oscuro y el navegador recuerda la elección del usuario.

## Configuración

Edita [assets/js/config.js](assets/js/config.js). Las listas `public` y `private` determinan el grupo y el orden de las tarjetas. Cada entrada contiene el nombre (`title`), la descripción breve (`description`), la dirección completa (`url`) y el nombre del archivo en [assets/logos](assets/logos/) (`logo`).

La sección privada muestra sus enlaces a todos los visitantes. El acceso a los servicios se restringe en la red o en cada aplicación.

## Ejecución

Abre [index.html](index.html) directamente o sirve la carpeta con un servidor HTTP local. El sitio funciona sin instalar paquetes ni compilar el frontend.

Para desplegar con la configuración del repositorio, ejecuta desde esta carpeta:

```sh
docker compose up -d --build
```

El servicio escucha en [localhost:8080](http://localhost:8080/). La comprobación de salud usa [`/health`](http://localhost:8080/health). Compose monta `assets/js/config.js` en modo de solo lectura. Puedes modificar los datos en el host y recargar la página. Si cambias el HTML, los estilos, las imágenes o el resto del JavaScript, vuelve a construir la imagen.

## Recursos locales

La cabecera usa la marca de GuacamoleGH de Landing. Las aplicaciones propias usan copias optimizadas de sus logos. Los iconos de terceros proceden de los proyectos originales:

- [LubeLogger](https://github.com/hargata/lubelog/blob/main/wwwroot/defaults/lubelogger_logo_small.png)
- [MeTube](https://github.com/alexta69/metube/blob/954c4a21e74d8691a643498ac7ce4fdfa09a6ce8/ui/src/assets/icons/apple-touch-icon.png)
- [Uptime Kuma](https://github.com/louislam/uptime-kuma/blob/f890e8941de7c53c782f225b5ed4012b097bd699/public/icon-192x192.png)
- [Beszel](https://github.com/henrygd/beszel/blob/53cedefe2a58fa75c79c97155a6103a0b5e5f172/internal/site/public/static/icon.svg)
- [Stirling PDF](https://github.com/Stirling-Tools/Stirling-PDF/blob/cfbd89dd476bbfb0a71b24ef4f3408724725b4fa/frontend/src/editor/core/assets/brand/modern-logo/logo192.png)

La fuente [Inter](https://fontsource.org/fonts/inter) se sirve desde el propio Hub con su [licencia OFL](assets/fonts/OFL.txt).

## Licencia

El código del proyecto se distribuye bajo licencia MIT.
