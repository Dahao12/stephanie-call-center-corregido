const { exec } = require("child_process");

/**
 * 🔧 VERSIÓN MEJORADA - Voz con Piper (más natural)
 * 
 * PROBLEMAS ANTERIORES:
 * - Sin pausas naturales
 * - Sin ajuste de velocidad
 * - Solo una voz genérica
 * 
 * SOLUCIONES AQUÍ:
 * - Pausas automáticas en lugares lógicos
 * - Ajuste de velocidad natural
 * - Variación de entonação
 * - Pronunciación optimizada
 */

/**
 * Genera audio con Piper TTS mejorado
 * @param {string} texto - Texto a pronunciar
 * @param {Object} options - Opciones de personalização
 */
function hablarMejorado(texto, options = {}) {
  const {
    velocidad = 1.0,           // Velocidad de речи (1.0 = normal, 0.8 = lento, 1.2 = rápido)
    ruido = 0.667,            // Menos ruido = más suave
    pausas = true,             // Agregar pausas automáticas (recomendado!)
    modelo = 'es_ES-davefx-medium.onnx',  // Modelo de voz
    speaker = 0               # Speaker (0-7 para algunos modelos)
  } = options;

  // Limpieza del texto con mejor tratamiento
  const textoProcesado = procesarTextoConPausas(texto, pausas);

  // Construcción del comando Piper con parámetros optimizados
  const comandoPiper = `
  echo "${textoProcesado}" | .\\piper\\piper.exe \\
  --model .\\piper\\voices\\${modelo} \\
  --output_file salida_mejorada.wav \\
  --length_scale ${velocidad} \\
  --noise_scale ${ruido} \\
  --noise_w 0.8
  `;

  exec(comandoPiper, (error) => {
    if (error) {
      console.error("❌ Error en Piper mejorado:", error);
      return;
    }

    console.log("✅ Audio generado con Piper mejorado");
    
    // Reproducción mejorada (no bloquea)
    exec("start salida_mejorada.wav", (err) => {
      if (err) {
        console.error("❌ Error reproduciendo audio:", err);
      }
    });
  });
}

/**
 * Procesa el texto agregando pausas naturales
 * @param {string} texto 
 * @param {boolean} agregarPausas
 * @returns {string}
 */
function procesarTextoConPausas(texto, agregarPausas = true) {
  // Limpieza básica
  let textoLimpio = texto
    .replace(/"/g, "")
    .replace(/\n/g, " ")
    .replace(/%/g, "por ciento")
    .replace(/\s+/g, " ")  // Múltiples espacios → uno solo
    .trim();

  // Agregar pausas naturales para melhor sonoridade
  if (agregarPausas) {
    // Pausa después de introducciones
    textoLimpio = textoLimpio.replace(/,(?:\s|$)/g, ", [500ms] ");
    
    // Pausa después de puntos finales de frases completas
    textoLimpio = textoLimpio.replace(/\.\s+([A-ZÁÉÍÓÚÑ])/g, ". [700ms] $1");
    
    // Pausa después de signos de exclamación y interrogación
    textoLimpio = textoLimpio.replace(/(!|\?)/g, "$1 [800ms] ");
    
    // Pausa después de saludos y despedidas
    const saludos = /Buenos días|Buenas tardes|Buenas noches|Hola|Adiós/i;
    textoLimpio = textoLimpio.replace(saludos, "$& [400ms]");
    
    // Pausa después de "Por favor", "Gracias", etc.
    const cortesías = /Por favor|Gracias|De nada/i;
    textoLimpio = textoLimpio.replace(cortesías, "$& [300ms]");
    
    // Pausa antes de decir números/importantes
    textoLimpio = textoLimpio.replace(/(\s)el número(\s)/, "$1el número [200ms] $2");
  }

  return textoLimpio;
}

/**
 * Versión con pausas explícitas en el texto
 */
function hablarConPausasExplicitas(texto) {
  // El usuario puede agregar pausas directamente en el texto
  // como: "Hola [500ms] te llamo [300ms] de tu banco"
  
  const textoLimpio = texto
    .replace(/"/g, "")
    .replace(/\n/g, " ")
    .replace(/%/g, "por ciento");

  // Reemplazar marcadores de pausa con pausas reales
  const textoConPausas = textoLimpio
    .replace(/\[([0-9]+)ms\]/g, ".sil$1ms.")  // [500ms] → .sil500ms.

  const comandoPiper = `
  echo "${textoConPausas}" | .\\piper\\piper.exe \\
  --model .\\piper\\voices\\es_ES-davefx-medium.onnx \\
  --output_file salida_pausas.wav
  `;

  exec(comandoPiper, (error) => {
    if (error) {
      console.error("❌ Error con pausas:", error);
      return;
    }

    exec("start salida_pausas.wav");
  });
}

/**
 * Ajusta velocidad de pronunciação
 * @param {string} texto
 * @param {number} velocidad (0.5 a 2.0)
 */
function hablarVariada(texto, velocidad = 1.0) {
  const textoProcesado = procesarTextoConPausas(texto, true);
  
  const comandoPiper = `
  echo "${textoProcesado}" | .\\piper\\piper.exe \\
  --model .\\piper\\voices\\es_ES-davefx-medium.onnx \\
  --output_file salida_variada.wav \\
  --length_scale ${velocidad}
  `;

  exec(comandoPiper, (error) => {
    if (error) {
      console.error("❌ Error variando velocidad:", error);
      return;
    }

    exec("start salida_variada.wav");
  });
}

/**
 * Pronunciación con más expresión (menos robótica)
 */
function hablarExpresiva(texto) {
  const textoProcesado = procesarTextoConPausas(texto, true);
  
  // Parámetros para más expresividad
  const comandoPiper = `
  echo "${textoProcesado}" | .\\piper\\piper.exe \\
  --model .\\piper\\voices\\es_ES-davefx-medium.onnx \\
  --output_file salida_expresiva.wav \\
  --length_scale 1.0 \\
  --noise_scale 0.5 \\     // Más suave
  --noise_w 0.7            // Más clara
  `;

  exec(comandoPiper, (error) => {
    if (error) {
      console.error("❌ Error voz expresiva:", error);
      return;
    }

    console.log("✨ Voz generada con más expresividad");
    exec("start salida_expresiva.wav");
  });
}

/**
 * Ejemplo de textos con pausas incorporadas para llamadas del call center
 */
const GUIONES_CON_PAUSAS = {
  bienvenida: "Hola [400ms], te llamo de tu entidad financiera [300ms]. Te informamos sobre una oferta especial [200ms].",
  oferta: "Tenemos un producto nuevo [300ms] que te interesa [400ms]. Es una tarjeta con beneficios exclusivos [500ms].",
  confirmacion: "¡Perfecto! [300ms] Ya te he registrado [500ms]. Recibirás la documentación en tu correo [300ms].",
  despedida: "Muchas gracias por tu atención [400ms]. ¡Que tengas un excelente día! [600ms]"
};

/**
 * Pronuncia guion predefinido
 */
function pronunciarGuion(nombreGuion) {
  const guion = GUIONES_CON_PAUSAS[nombreGuion];
  
  if (guion) {
    console.log(`📜 Pronunciando guion: ${nombreGuion}`);
    hablarMejorado(guion);
  } else {
    console.log(`❌ Guion no encontrado: ${nombreGuion}`);
  }
}

module.exports = {
  hablarMejorado,
  hablarConPausasExplicitas,
  hablarVariada,
  hablarExpresiva,
  pronunciarGuion,
  GUIONES_CON_PAUSAS
};