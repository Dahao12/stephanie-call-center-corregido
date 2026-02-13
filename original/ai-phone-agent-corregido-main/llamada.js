require('dotenv').config();
const { Api } = require('zadarma-api');

const API_KEY = process.env.ZADARMA_API_KEY;
const API_SECRET = process.env.ZADARMA_SECRET;

if (!API_KEY || !API_SECRET) {
  console.error("❌ ERROR: No se cargaron las credenciales");
  process.exit(1);
}

const zadarma = new Api(API_KEY, API_SECRET);

async function call() {
  console.log("=====================================");
  console.log("📞 LLAMADA AUTOMÁTICA (CALLBACK)");
  console.log("Extensión: 100");
  console.log("Destino: +34610243061");
  console.log("=====================================");

  try {
    const result = await zadarma.call('/v1/request/callback/', {
      from: '100',
      to: '+34610243061'
    });

    console.log("✅ Resultado:", result);
  } catch (error) {
    console.error("❌ Error:", error.response?.data || error.message);
  }
}

call();
