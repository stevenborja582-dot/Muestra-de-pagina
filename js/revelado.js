// Revela elementos marcados con [data-revelar] cuando entran en el viewport.
// Cada observación se cancela después de disparar una sola vez.

export function iniciarRevelado() {
  const elementos = document.querySelectorAll("[data-revelar]");
  if (!elementos.length) return;

  const observador = new IntersectionObserver(
    (entradas, obs) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("revelar--visible");
          obs.unobserve(entrada.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
  );

  elementos.forEach((elemento) => observador.observe(elemento));
}
