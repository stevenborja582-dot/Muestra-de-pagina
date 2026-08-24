// Punto de entrada. Une la cabecera, el menú móvil, el revelado al scroll,
// el formulario y la constelación del hero, que corre en el único
// requestAnimationFrame global del sitio.

import { crearConstelacion } from "./constelacion.js";
import { iniciarCabecera, iniciarMenuMovil, iniciarEnlaceActivo } from "./menu.js";
import { iniciarRevelado } from "./revelado.js";
import { iniciarFormulario } from "./formulario.js";

iniciarCabecera();
iniciarMenuMovil();
iniciarEnlaceActivo();
iniciarRevelado();
iniciarFormulario();

const anioActual = document.getElementById("anioActual");
if (anioActual) anioActual.textContent = String(new Date().getFullYear());

iniciarConstelacionHero();

function iniciarConstelacionHero() {
  const lienzo = document.getElementById("constelacion");
  if (!lienzo) return;

  const prefiereMovimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefiereMovimientoReducido) {
    lienzo.remove();
    return;
  }

  const constelacion = crearConstelacion(lienzo);

  let visible = false;
  let pestanaActiva = document.visibilityState === "visible";
  let cuadroAnimacion = null;

  function activa() {
    return visible && pestanaActiva;
  }

  function bucle() {
    if (activa()) constelacion.pintar();
    cuadroAnimacion = window.requestAnimationFrame(bucle);
  }

  cuadroAnimacion = window.requestAnimationFrame(bucle);

  const observadorHero = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        visible = entrada.isIntersecting;
      });
    },
    { threshold: 0 }
  );
  observadorHero.observe(lienzo.closest(".hero"));

  document.addEventListener("visibilitychange", () => {
    pestanaActiva = document.visibilityState === "visible";
  });

  let temporizadorRedimension = null;
  window.addEventListener(
    "resize",
    () => {
      window.clearTimeout(temporizadorRedimension);
      temporizadorRedimension = window.setTimeout(() => {
        constelacion.redimensionar();
      }, 180);
    },
    { passive: true }
  );

  window.addEventListener("beforeunload", () => {
    if (cuadroAnimacion) window.cancelAnimationFrame(cuadroAnimacion);
  });
}
