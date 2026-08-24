// Validación del formulario de contacto: al perder el foco, y en cada
// pulsación una vez que el campo ya falló. Mensajes específicos por campo.
//
// El envío real necesita un endpoint (ver nota al final del archivo).

const VALIDADORES = {
  nombre: (valor) => {
    if (!valor.trim()) return "Escriba su nombre.";
    if (valor.trim().length < 2) return "El nombre es demasiado corto.";
    return "";
  },
  correo: (valor) => {
    if (!valor.trim()) return "Escriba su correo.";
    const patron = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!patron.test(valor.trim())) return "Escriba un correo válido, por ejemplo nombre@correo.com.";
    return "";
  },
  telefono: (valor) => {
    if (!valor.trim()) return "";
    const digitos = valor.replace(/\D/g, "");
    if (digitos.length < 8) return "Escriba un teléfono válido, por ejemplo 7000 0000.";
    return "";
  },
  necesidad: (valor) => {
    if (!valor) return "Seleccione qué necesita.";
    return "";
  },
  proyecto: (valor) => {
    if (!valor.trim()) return "Cuéntenos brevemente sobre su proyecto.";
    if (valor.trim().length < 10) return "Cuéntenos un poco más (mínimo 10 caracteres).";
    return "";
  },
};

export function iniciarFormulario() {
  const formulario = document.getElementById("formularioContacto");
  if (!formulario) return;

  const camposFallidos = new Set();

  function validarCampo(campo) {
    const validador = VALIDADORES[campo.name];
    if (!validador) return true;

    const mensaje = validador(campo.value);
    const elementoError = document.getElementById(`error${capitalizar(campo.name)}`);

    if (mensaje) {
      camposFallidos.add(campo.name);
      campo.setAttribute("data-invalido", "true");
      campo.setAttribute("aria-invalid", "true");
      if (elementoError) elementoError.textContent = mensaje;
      return false;
    }

    camposFallidos.delete(campo.name);
    campo.removeAttribute("data-invalido");
    campo.removeAttribute("aria-invalid");
    if (elementoError) elementoError.textContent = "";
    return true;
  }

  function capitalizar(texto) {
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  }

  const campos = formulario.querySelectorAll(".formulario__control");
  campos.forEach((campo) => {
    campo.addEventListener("blur", () => validarCampo(campo));
    campo.addEventListener("input", () => {
      if (camposFallidos.has(campo.name)) validarCampo(campo);
    });
    campo.addEventListener("change", () => {
      if (campo.tagName === "SELECT") validarCampo(campo);
    });
  });

  formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    let formularioValido = true;
    let primerCampoInvalido = null;

    campos.forEach((campo) => {
      const valido = validarCampo(campo);
      if (!valido && !primerCampoInvalido) primerCampoInvalido = campo;
      if (!valido) formularioValido = false;
    });

    if (!formularioValido) {
      primerCampoInvalido?.focus();
      return;
    }

    enviar(formulario);
  });

  function enviar(form) {
    const mensajeExito = form.querySelector(".formulario__mensaje-exito");
    form.classList.add("formulario--enviando");

    // Marcador de posición: sustituir por una llamada real al endpoint
    // del cliente (por ejemplo, fetch a un servicio de formularios o
    // a su propio backend) antes de publicar el sitio.
    window.setTimeout(() => {
      form.classList.remove("formulario--enviando");
      form.reset();
      campos.forEach((campo) => {
        campo.removeAttribute("data-invalido");
        campo.removeAttribute("aria-invalid");
      });
      camposFallidos.clear();
      if (mensajeExito) {
        mensajeExito.textContent = "Solicitud enviada. Le responderemos en menos de 24 horas.";
      }
    }, 900);
  }
}
