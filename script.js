document.getElementById("test").addEventListener("submit", function(e) {

  e.preventDefault();

  // Contar respuestas por sabor
  const respuestas = {};

  document.querySelectorAll("input[type='radio']:checked")
    .forEach(r => {
      respuestas[r.value] = (respuestas[r.value] || 0) + 1;
    });

  // Determinar el sabor ganador
  let resultado = Object.keys(respuestas).reduce((a, b) =>
    respuestas[a] > respuestas[b] ? a : b
  );

  // Datos de cada resultado
  const datos = {

    morron: {
      titulo: "¡Sos Spaghetti Morrón!",
      imagen: "morron.png",
      descripcion:
        "Tenés una personalidad creativa, expresiva y llena de ideas. Te gusta innovar y darle tu toque personal a todo lo que hacés. Sos una persona sociable, optimista y capaz de contagiar entusiasmo a quienes te rodean.",
      fondo: "fondomorron.png"
    },

    clasico: {
      titulo: "¡Sos Spaghetti Clásico!",
      imagen: "original.png",
      descripcion:
        "Sos alguien confiable, auténtico y cercano. Valorás las tradiciones, los vínculos y los momentos compartidos. Tu presencia transmite seguridad y equilibrio, convirtiéndote en alguien en quien los demás pueden confiar.",
      fondo: "fondoor-04.png"
    },

    remolacha: {
      titulo: "¡Sos Spaghetti Remolacha!",
      imagen: "remo.png",
      descripcion:
        "Sos original y diferente. Disfrutás explorar nuevas perspectivas y destacarte por tu autenticidad. Tenés una mirada creativa del mundo y una sensibilidad especial para encontrar belleza donde otros no la ven.",
      fondo: "fondoremo-05.png"
    },

    huevo: {
      titulo: "¡Sos Spaghetti Huevo!",
      imagen: "huevo.png",
      descripcion:
        "Sos una persona enérgica, decidida y perseverante. Cuando te proponés algo, avanzás con determinación. Tu entusiasmo inspira a los demás y siempre encontrás la forma de convertir las ideas en acción.",
      fondo: "huevofondo-03.png"
    }

  };

  // Cambiar la imagen de fondo del body según el resultado
  document.body.style.backgroundImage = "url('" + datos[resultado].fondo + "')";
  document.body.style.backgroundSize = "cover";
  document.body.style.backgroundPosition = "center";
  document.body.style.backgroundAttachment = "fixed";

  // Mostrar resultado y ocultar formulario
  document.getElementById("test").style.display = "none";
  document.getElementById("resultado").classList.remove("oculto");

  document.getElementById("tituloResultado").innerText      = datos[resultado].titulo;
  document.getElementById("imagenResultado").src            = datos[resultado].imagen;
  document.getElementById("descripcionResultado").innerText = datos[resultado].descripcion;

});
