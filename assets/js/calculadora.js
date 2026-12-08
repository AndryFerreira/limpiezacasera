/* ============================================================
   Limpieza Casera — calculadora.js
   Calculadora de mezclas de limpieza casera (JS vanilla).
   Calcula proporciones de vinagre, bicarbonato y agua según la
   tarea y el tamaño del recipiente. Solo limpieza del hogar:
   ninguna mezcla es medicinal ni se aplica sobre el cuerpo.
   ============================================================ */
(function () {
  "use strict";

  /* Recetas base. ratioVinagre y ratioAgua son partes de la mezcla;
     bicarbonatoCucharadas es por cada litro de agua (0 = no aplica);
     pasta indica mezcla en forma de pasta (sin agua libre). */
  var RECETAS = {
    general: {
      nombre: "Limpieza general de la cocina",
      vinagre: 1, agua: 1, bicPorLitro: 0,
      uso: "Pulveriza sobre encimeras, fregadero y azulejos, deja actuar 5 minutos y retira con un paño húmedo.",
      nota: "No usar en mármol, granito sin sellar ni piedra natural: el ácido del vinagre puede dañarlas."
    },
    horno: {
      nombre: "Grasa del horno",
      vinagre: 0, agua: 0, bicPorLitro: 0, pasta: true,
      uso: "Mezcla 3 partes de bicarbonato con 1 parte de agua hasta lograr una pasta espesa. Úntala sobre la grasa, deja actuar toda la noche y retira con un paño húmedo. Pulveriza vinagre para el aclarado final.",
      nota: "No aplicar la pasta sobre las resistencias ni sobre los ventiladores del horno."
    },
    bano: {
      nombre: "Azulejos y grifería del baño",
      vinagre: 1, agua: 1, bicPorLitro: 0,
      uso: "Pulveriza la mezcla sobre azulejos y grifos, deja actuar 10 minutos para el sarro ligero y frota con una esponja no abrasiva.",
      nota: "Para sarro muy adherido, aplica vinagre sin diluir y deja actuar 30 minutos. Nunca mezclar vinagre con lejía."
    },
    moho: {
      nombre: "Moho en la silicona del baño",
      vinagre: 1, agua: 3, bicPorLitro: 0,
      uso: "Pulveriza la mezcla sobre la zona, deja actuar 15 minutos y frota con un cepillo viejo. Ventila el baño durante y después de la limpieza.",
      nota: "Si el moho está dentro de la silicona (mancha negra que no sale al frotar), la silicona debe sustituirse: ninguna mezcla casera la recupera."
    },
    desague: {
      nombre: "Desagüe lento",
      vinagre: 0, agua: 0, bicPorLitro: 0, desague: true,
      uso: "Vierte media taza (120 g) de bicarbonato por el desagüe, luego una taza (240 ml) de vinagre. Espera 15 minutos y enjuaga con 1 litro de agua muy caliente (no hirviendo en tuberías de PVC).",
      nota: "Solo sirve para atascos leves de grasa y jabón. Si el agua no baja, el atasco es mecánico y requiere desatascador o fontanero."
    },
    vidrios: {
      nombre: "Vidrios y espejos sin marcas",
      vinagre: 1, agua: 3, bicPorLitro: 0,
      uso: "Pulveriza poco producto, limpia con un paño de microfibra en forma de S y seca de inmediato con otro paño seco o papel periódico.",
      nota: "No limpiar vidrios a pleno sol: el producto se seca antes de frotar y deja marcas."
    },
    olores: {
      nombre: "Malos olores (nevera, alfombras, cubo)",
      vinagre: 0, agua: 0, bicPorLitro: 0, olores: true,
      uso: "Espolvorea bicarbonato seco sobre la superficie o déjalo en un recipiente abierto dentro de la nevera. Deja actuar al menos 4 horas (toda la noche si el olor es fuerte) y aspira o retira el polvo.",
      nota: "El bicarbonato absorbe olores, no desinfecta. Para la nevera, retira primero los alimentos en mal estado."
    },
    ropa: {
      nombre: "Manchas de ropa (remojo)",
      vinagre: 1, agua: 4, bicPorLitro: 0,
      uso: "Sumerge la prenda manchada en la mezcla durante 30 minutos antes del lavado normal. Frota la mancha con un poco de bicarbonato antes del remojo si es de grasa.",
      nota: "Prueba primero en una zona poco visible. No usar vinagre en seda ni en lana, y nunca sobre manchas de lejía."
    }
  };

  var form = document.getElementById("calc-form");
  var resultado = document.getElementById("calc-resultado");
  if (!form || !resultado) return;

  function fmtMl(ml) {
    if (ml >= 1000) return (ml / 1000).toFixed(ml % 1000 === 0 ? 0 : 1).replace(".", ",") + " L";
    return Math.round(ml) + " ml";
  }

  function calcular(e) {
    if (e) e.preventDefault();
    var tarea = form.elements["tarea"].value;
    var tamano = parseInt(form.elements["tamano"].value, 10);
    var r = RECETAS[tarea];
    if (!r || !tamano) return;

    var html = "<p><strong>" + r.nombre + " — para " + fmtMl(tamano) + " de mezcla</strong></p><ul>";

    if (r.pasta) {
      var bic = Math.round(tamano * 0.75);
      var ag = Math.round(tamano * 0.25);
      html += "<li>Bicarbonato de sodio: <strong>" + bic + " g</strong></li>";
      html += "<li>Agua: <strong>" + fmtMl(ag) + "</strong></li>";
    } else if (r.desague) {
      html += "<li>Bicarbonato de sodio: <strong>120 g</strong> (media taza)</li>";
      html += "<li>Vinagre blanco: <strong>240 ml</strong> (1 taza)</li>";
      html += "<li>Agua muy caliente para el enjuague: <strong>1 L</strong></li>";
    } else if (r.olores) {
      html += "<li>Bicarbonato de sodio en seco: <strong>3 a 4 cucharadas</strong> por zona</li>";
      html += "<li>Sin agua ni vinagre: se aplica en polvo</li>";
    } else {
      var partes = r.vinagre + r.agua;
      var mlVin = Math.round(tamano * r.vinagre / partes);
      var mlAgua = tamano - mlVin;
      html += "<li>Vinagre blanco: <strong>" + fmtMl(mlVin) + "</strong></li>";
      html += "<li>Agua: <strong>" + fmtMl(mlAgua) + "</strong></li>";
      if (r.bicPorLitro > 0) {
        html += "<li>Bicarbonato de sodio: <strong>" + r.bicPorLitro + " cucharadas</strong> por litro de agua</li>";
      }
    }
    html += "</ul>";
    html += "<p><strong>Cómo usarla:</strong> " + r.uso + "</p>";
    html += "<p><strong>A tener en cuenta:</strong> " + r.nota + "</p>";
    resultado.innerHTML = html;
    resultado.hidden = false;
  }

  form.addEventListener("submit", calcular);
  form.elements["tarea"].addEventListener("change", calcular);
  form.elements["tamano"].addEventListener("change", calcular);
  calcular();
})();
