# La Pulpería · Almacén y bodegón porteño

Web de una sola página para **La Pulpería**, la tienda argentina que hice en PHP para el examen de servidor ([`daw2/WEBSERVICIO/ExamenTienda`](https://github.com/martinete14/daw2/tree/main/WEBSERVICIO/ExamenTienda)). Esta es la cara de afuera del almacén: el hero con los afiches, las categorías, la pizarra de precios, los consejos y el formulario de encargos.

La uso para la entrega de **Despliegue de Aplicaciones Web** (2.º DAW, Ilerna): se clona desde acá y la sirve nginx en un Ubuntu Server dentro de VirtualBox, en `http://localhost/pulperia/`.

![Captura de La Pulpería](docs/captura.jpg)

## De dónde sale

Parte de la plantilla [Grilli](https://github.com/codewithsadee/grilli) de codewithsadee (licencia MIT, que se mantiene en `LICENSE`). De Grilli queda la estructura y el JavaScript del slider, el header y el parallax. Lo demás lo cambié para que tenga la identidad de La Pulpería:

- **Las letras:** Anton para los títulos (las letras de madera de las imprentas de afiches), Permanent Marker para las notas a mano y Bricolage Grotesque para el texto. Reemplazan a Forum y DM Sans.
- **Las tintas:** el dorado de la plantilla pasa a ser el amarillo flúor, y cada categoría tiene su color como las chapas de La Boca: verde yerba, naranja calabaza, celeste termo, rosa alfajor, amarillo almacén y rojo regalo.
- **Las piezas:** bordes y sombras de tinta negra sin desenfoque, las palabras resaltadas como tiras de papel pegadas torcidas, el sello de oferta, la tira de chapas en el hero y en el pie, y el ticket del almacén cuando se anota un encargo.
- **Las imágenes:** las armé con los recortes y las fotos de producto de la tienda (`img/categorias` e `img/productos`), sobre afiches flúor con grano de impresión. Los tres afiches de consejos salen de las descripciones de producto de `pulperia.sql`.
- **Los datos:** los nombres, descripciones y precios de la pizarra y del kit del mes son los de la base de datos `pulperia`.
- **Todo en castellano**, y sin datos inventados de un local: la dirección es `localhost/pulperia` y el horario es "mientras la VM esté encendida".

Los formularios no tienen backend: el de encargos arma la nota del pedido en pantalla y avisa que es una demo, y el de la lista de la semana solo cambia el botón (`assets/js/pulperia.js`).

## Sin depender de internet

Las fuentes (`assets/fonts`) y los íconos de Ionicons (`assets/vendor/ionicons`, solo los que se usan) están dentro del repo. Así nginx sirve todo desde la VM y la página se ve completa aunque en clase no haya conexión.

## Estructura

```
index.html
assets/
  css/style.css        la hoja de Grilli, con las variables de color y letra cambiadas
  css/pulperia.css     la identidad de La Pulpería encima de la plantilla
  css/fonts.css        @font-face de Anton, Permanent Marker y Bricolage
  js/script.js         el de Grilli (slider, header, parallax)
  js/pulperia.js       los formularios de demo
  images/pulperia/     hero, categorías, kit, afiches, productos y el logo del mate
  fonts/  vendor/
docs/captura.jpg
```

## Despliegue

Con la guía de despliegue (nginx con una `location` por web en `/etc/nginx/webs/`), las tres primeras líneas son:

```bash
NOMBRE=pulperia
REPO=https://github.com/martinete14/la-pulperia.git
CARPETA=
```

El `index.html` está en la raíz y todas las rutas son relativas (`./assets/...`), así que funciona dentro de `/pulperia/` sin tocar nada. Para probarla sin servidor: abrir `index.html` con Live Server.
