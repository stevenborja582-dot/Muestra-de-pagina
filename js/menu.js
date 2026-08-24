// Cabecera: borde al hacer scroll, menú móvil accesible y enlace activo
// de navegación según la sección visible.

export function iniciarCabecera() {
  const cabecera = document.getElementById("cabecera");
  if (!cabecera) return;

  const alUmbral = () => window.scrollY > 8;
  let conBorde = alUmbral();
  cabecera.classList.toggle("cabecera--con-borde", conBorde);

  window.addEventListener(
    "scroll",
    () => {
      const nuevoEstado = alUmbral();
      if (nuevoEstado !== conBorde) {
        conBorde = nuevoEstado;
        cabecera.classList.toggle("cabecera--con-borde", conBorde);
      }
    },
    { passive: true }
  );
}

export function iniciarMenuMovil() {
  const boton = document.getElementById("menuAlterna");
  const menu = document.getElementById("menuMovil");
  if (!boton || !menu) return;

  function abrir() {
    menu.classList.add("menu-movil--abierto");
    boton.setAttribute("aria-expanded", "true");
    boton.setAttribute("aria-label", "Cerrar menú de navegación");
  }

  function cerrar() {
    menu.classList.remove("menu-movil--abierto");
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-label", "Abrir menú de navegación");
  }

  boton.addEventListener("click", () => {
    const estaAbierto = menu.classList.contains("menu-movil--abierto");
    if (estaAbierto) cerrar();
    else abrir();
  });

  menu.querySelectorAll(".menu-movil__enlace, .boton").forEach((enlace) => {
    enlace.addEventListener("click", cerrar);
  });

  document.addEventListener("keydown", (evento) => {
    if (evento.key === "Escape" && menu.classList.contains("menu-movil--abierto")) {
      cerrar();
      boton.focus();
    }
  });
}

export function iniciarEnlaceActivo() {
  const enlaces = Array.from(document.querySelectorAll(".navegacion__enlace"));
  if (!enlaces.length) return;

  const secciones = enlaces
    .map((enlace) => document.querySelector(enlace.getAttribute("href")))
    .filter(Boolean);

  if (!secciones.length) return;

  const observador = new IntersectionObserver(
    (entradas) => {
      entradas.forEach((entrada) => {
        const enlace = enlaces.find(
          (item) => item.getAttribute("href") === `#${entrada.target.id}`
        );
        if (!enlace) return;
        if (entrada.isIntersecting) {
          enlaces.forEach((item) => item.removeAttribute("aria-current"));
          enlace.setAttribute("aria-current", "true");
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  secciones.forEach((seccion) => observador.observe(seccion));
}
