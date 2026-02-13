const axios = require("axios");
const fs = require("fs");

const API_KEY = "sk_eac480fc32d0fc73e6a7b8fdef541709e12b1a9ddfda3ad1";
const VOICE_ID = "uQw4jpKzMLrZuo0RLPS9";

async function generarAudio(texto) {
  try {
    const response = await axios({
      method: "POST",
      url: `https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`,
      headers: {
        "xi-api-key": API_KEY,
        "Content-Type": "application/json"
      },
      data: {
        text: texto,
        model_id: "eleven_multilingual_v2",
        voice_settings: {
          stability: 0.5,
          similarity_boost: 0.7
        }
      },
      responseType: "arraybuffer"
    });

    fs.writeFileSync("respuesta.mp3", response.data);
    console.log("Audio generado correctamente.");
  } catch (error) {
    console.error("Error:", error.response?.data || error.message);
  }
}

generarAudio("Hola, te llamo para comentarte algo muy interesante.");
