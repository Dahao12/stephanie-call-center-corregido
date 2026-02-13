const axios = require('axios');

/**
 * ✨ ElevenLabs Integration - Voz ultra realista
 * 
 * VENTAJAS SOBRE PIPER:
 * ✅ Audio de alta calidad, casi indistinguível de voz real
 * ✅ Múltiples voces profesionales disponibles
 * ✅ APIs completas para control fino
 * ✅ Generación más rápida
 * ✅ Emociones y ajustes específicos por frase
 * 
 * COSTO:
 * - Free tier: Generación de voz hasta cierto límite
 * - Paid: Planes asequibles ($5-22/mes)
 * -- URL: https://elevenlabs.io/pricing
 */

class ElevenLabsTTS {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = 'https://api.elevenlabs.io/v1';
    this.defaultVoice = 'JBFqnPBKd0o8VqGvQoYI'; // Spanish female - puedes cambiar
  }

  /**
   * Genera audio con ElevenLabs TTS
   * @param {string} texto - Texto a pronunciar
   * @param {Object} options - Opciones de personalização
   */
  async generarAudio(texto, options = {}) {
    const {
      voiceId = this.defaultVoice,
      modelId = 'eleven_multilingual_v2',
      stability = 0.5,
      clarity = 0.8,
      speed = 1.0,
      outputFormat = 'mp3_44100_128'
    } = options;

    try {
      console.log(`🎙️ Generando audio con ElevenLabs...`);
      console.log(`   Voz: ${voiceId}`);
      console.log(`   Modelo: ${modelId}`);
      console.log(`   Texto: ${texto.substring(0, 100)}...`);

      const response = await axios({
        method: 'POST',
        url: `${this.baseUrl}/text-to-speech/${voiceId}`,
        headers: {
          'xi-api-key': this.apiKey,
          'Content-Type': 'application/json',
          'Accept': 'audio/mpeg'
        },
        data: {
          text: texto,
          model_id: modelId,
          voice_settings: {
            stability: stability,     // Menos = más expresión
            clarity: clarity,         // Más = más claro
            style: speed,              // Menos = más profesional
            use_speaker_boost: true
          }
        },
        responseType: 'arraybuffer'
      });

      console.log(`✅ Audio generado (${response.data.byteLength} bytes)`);
      console.log(`   Duración estimada: ${(response.data.byteLength / 48000).toFixed(2)} segundos`);

      return response.data;
    } catch (error) {
      console.error('❌ Error en ElevenLabs:', error.response?.data || error.message);
      throw error;
    }
  }

  /**
   * Guarda el audio en archivo
   * @param {Buffer} audioData
   * @param {string} filename
   */
  async guardarAudio(audioData, filename = 'elevenlabs_audio.mp3') {
    const fs = require('fs');
    const path = require('path');

    const filepath = path.join(__dirname, filename);

    fs.writeFileSync(filepath, audioData);

    console.log(`💾 Audio guardado en: ${filepath}`);

    return filepath;
  }

  /**
   * Reproduce audio usando sistema (Windows)
   * @param {string} filepath
   */
  async reproducirAudio(filepath) {
    const { exec } = require('child_process');

    // En Windows:
    if (process.platform === 'win32') {
      exec(`start "" "${filepath}"`, (error) => {
        if (error) {
          console.error('❌ Error reproduciendo audio:', error);
        } else {
          console.log('▶️ Reproduciendo...');
        }
      });
    } else {
      // macOS/Linux:
      exec(`open "${filepath}" || xdg-open "${filepath}"`, (error) => {
        if (error) {
          console.error('❌ Error reproduciendo audio:', error);
        }
      });
    }
  }

  /**
   * Flujo completo: generar → guardar → reproducir
   * @param {string} texto
   * @param {Object} options
   */
  async hablarCompleto(texto, options = {}) {
    try {
      // Generar audio
      const audioData = await this.generarAudio(texto, options);

      // Guardar
      const filename = options.filename || `audio_${Date.now()}.mp3`;
      const filepath = await this.guardarAudio(audioData, filename);

      // Reproducir
      await this.reproducirAudio(filepath);

      return filepath;
    } catch (error) {
      console.error('❌ Error en flujo completo:', error.message);
      throw error;
    }
  }

  /**
   * Obtiene voces disponibles
   */
  async obtenerVoces() {
    try {
      const response = await axios.get(`${this.baseUrl}/voices`, {
        headers: {
          'xi-api-key': this.apiKey
        }
      });

      const voces = response.data.voices.filter(voice => 
        voice.labels.includes('spanish') || 
        voice.labels.includes('es')
      );

      console.log(`🎤 ${voces.length} voces españolas disponibles:`);
      voces.forEach((voz, index) => {
        console.log(`   ${index + 1}. ${voz.name} (${voz.voice_id})`);
        if (voz.labels) {
          console.log(`      Género: ${voz.labels.gender || 'N/A'}`);
          console.log(`      Idioma: ${voz.labels.language || 'N/A'}`);
        }
      });

      return voces;
    } catch (error) {
      console.error('❌ Error obteniendo voces:', error.message);
      return [];
    }
  }

  /**
   * Ajusta tono de la llamada (personalizado)
   */
  async llamarPersonalizado(texto, tono) {
    const ajustes = {
      'amigable': {
        style: 0.2,        // Más amable
        clarity: 0.7,      // Ligeramente menos claro (más suave)
        stability: 0.4     // Más expresivo
      },
      'profesional': {
        style: -0.1,       // Más profesional
        clarity: 1.0,      // Muy claro
        stability: 0.7     // Más estable
      },
      'entusiasta': {
        style: 0.5,        // Muy entusiasta
        clarity: 0.8,
        stability: 0.3     // Muy expresivo
      },
      'calmado': {
        style: -0.3,       // Más tranquilo
        clarity: 0.9,
        stability: 0.9     // Muy estable
      }
    };

    const opciones = ajustes[tono] || ajustes['profesional'];

    try {
      console.log(`🎙️ Llamando con tono: ${tono}`);
      await this.hablarCompleto(texto, opciones);
    } catch (error) {
      console.error('❌ Error con tono personalizado:', error.message);
    }
  }
}

/**
 * Configuración inicial
 */
const ELEVENLABS_API_KEY = 'YOUR_ELEVENLABS_API_KEY'; // ↕ Reemplaza con tu key

/**
 * Función principal de hablante
 */
async function hablar(texto, tono = 'profesional') {
  const tts = new ElevenLabsTTS(ELEVENLABS_API_KEY);

  await tts.llamarPersonalizado(texto, tono);
}

/**
 * Obtener voces disponibles para escuchar ejemplos
 */
async function listarVocesEjemplos() {
  const tts = new ElevenLabsTTS(ELEVENLABS_API_KEY);

  console.log('🎤 VOCES ESPAÑOLAS DISPONIBLES EN ELEVENLABS:\n');

  const voces = await tts.obtenerVoces();

  console.log('\n💡 PARA SELECCIONAR UNA VOZ:');
  console.log('1. Ve a: https://elevenlabs.io/voice-lab');
  console.log('2. Escucha diferentes voces');
  console.log('3. Copia el ID (ej: JBFqnPBKd0o8VqGvQoYI)');
  console.log('4. Copia tu API Key desde: https://elevenlabs.io/app/settings/api-keys');
  console.log('5. Configurar en tu código');
}

/**
 * Ejemplos de uso
 */
const EJEMPLOS = {
  bienvenida: "Hola, te llamo de tu banco. Tenemos información importante sobre una oferta especial para ti.",
  oferta: "Nuestra nueva tarjeta te da cashback de 5% en todas las compras y sin anualidad. ¿Te gustaría conocer más?",
  confirmacion: "¡Perfecto!Ya te he registrado. En 24 horas recibirás la tarjeta en tu domicilio.",
  despedida: "Muchas gracias por tu tiempo, que tengas un excelente día."
};

module.exports = {
  ElevenLabsTTS,
  hablar,
  listarVocesEjemplos,
  EJEMPLOS
};

// Uso directo:
if (require.main === module) {
  // Obtener voces disponibles (primeras vez)
  // listarVocesEjemplos();

  // Ejemplo de llamada con ElevenLabs
  (async () => {
    await hablar(EJEMPLOS.bienvenida, 'amigable');
  })();
}