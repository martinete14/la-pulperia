'use strict';

/**
 * Lo propio de La Pulpería sobre el script de la plantilla.
 * No hay backend: los formularios no mandan nada, arman la nota del pedido
 * como el ticket del almacén, para que la demo se vea completa.
 */

const encargoForm = document.querySelector("[data-encargo-form]");
const ticket = document.querySelector("[data-ticket]");

if (encargoForm) {
  encargoForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const datos = new FormData(encargoForm);
    const nombre = datos.get("nombre").trim();
    const fecha = datos.get("fecha")
      ? new Date(datos.get("fecha") + "T12:00").toLocaleDateString("es-ES", { day: "numeric", month: "long" })
      : "cuando puedas";

    ticket.innerHTML =
      "<strong>¡Anotado, " + nombre + "!</strong>" +
      "<span>" + datos.get("kit") + " · " + datos.get("entrega").toLowerCase() + " · " + fecha + "</span>" +
      "<small>Es una demo: no se envió ningún dato.</small>";
    ticket.hidden = false;
    encargoForm.reset();
  });
}

const listaForm = document.querySelector("[data-lista-form]");

if (listaForm) {
  listaForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const boton = listaForm.querySelector(".text-1");
    boton.textContent = "¡Anotado!";
    listaForm.reset();
  });
}
