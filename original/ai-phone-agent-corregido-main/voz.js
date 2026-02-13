const { exec } = require("child_process");

function hablar(texto) {

  const textoLimpio = texto
    .replace(/"/g, "")
    .replace(/\n/g, " ")
    .replace(/[%]/g, " por ciento ");

  const comandoPiper = `
  echo "${textoLimpio}" | .\\piper\\piper.exe --model .\\piper\\voices\\es_ES-davefx-medium.onnx --output_file salida.wav
  `;

  exec(comandoPiper, (error) => {
    if (error) {
      console.error("Error Piper:", error);
      return;
    }

    // Método más fiable para reproducir en Windows
    exec("start salida.wav");
  });
}

module.exports = hablar;
