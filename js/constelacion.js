// Constelación del hero: red de nodos que se mueven despacio y se conectan
// cuando quedan cerca. No corre su propio requestAnimationFrame: expone
// pintar() para que principal.js la llame desde el único bucle global.

const NUMERO_NODOS = 60;
const DISTANCIA_ENLACE = 130;
const VELOCIDAD_MAXIMA = 0.018;
const RADIO_PIXEL_MAXIMO = 2;

export function crearConstelacion(lienzo) {
  const contexto = lienzo.getContext("2d");
  let ancho = 0;
  let alto = 0;
  let radioPixel = 1;
  let nodos = [];

  function crearNodos() {
    nodos = Array.from({ length: NUMERO_NODOS }, () => ({
      x: Math.random() * ancho,
      y: Math.random() * alto,
      vx: (Math.random() - 0.5) * VELOCIDAD_MAXIMA * ancho,
      vy: (Math.random() - 0.5) * VELOCIDAD_MAXIMA * alto,
    }));
  }

  function redimensionar() {
    const rectangulo = lienzo.getBoundingClientRect();
    radioPixel = Math.min(window.devicePixelRatio || 1, RADIO_PIXEL_MAXIMO);
    ancho = rectangulo.width;
    alto = rectangulo.height;
    lienzo.width = Math.round(ancho * radioPixel);
    lienzo.height = Math.round(alto * radioPixel);
    contexto.setTransform(radioPixel, 0, 0, radioPixel, 0, 0);
    crearNodos();
  }

  function pintar() {
    if (ancho === 0 || alto === 0) return;
    contexto.clearRect(0, 0, ancho, alto);

    for (const nodo of nodos) {
      nodo.x += nodo.vx;
      nodo.y += nodo.vy;
      if (nodo.x < 0 || nodo.x > ancho) nodo.vx *= -1;
      if (nodo.y < 0 || nodo.y > alto) nodo.vy *= -1;
    }

    contexto.lineWidth = 1;
    for (let i = 0; i < nodos.length; i++) {
      for (let j = i + 1; j < nodos.length; j++) {
        const dx = nodos[i].x - nodos[j].x;
        const dy = nodos[i].y - nodos[j].y;
        const distancia = Math.hypot(dx, dy);
        if (distancia < DISTANCIA_ENLACE) {
          const opacidad = 1 - distancia / DISTANCIA_ENLACE;
          contexto.strokeStyle = `rgba(215, 165, 63, ${opacidad * 0.35})`;
          contexto.beginPath();
          contexto.moveTo(nodos[i].x, nodos[i].y);
          contexto.lineTo(nodos[j].x, nodos[j].y);
          contexto.stroke();
        }
      }
    }

    contexto.fillStyle = "rgba(233, 198, 116, 0.75)";
    for (const nodo of nodos) {
      contexto.beginPath();
      contexto.arc(nodo.x, nodo.y, 1.6, 0, Math.PI * 2);
      contexto.fill();
    }
  }

  redimensionar();

  return { pintar, redimensionar };
}
