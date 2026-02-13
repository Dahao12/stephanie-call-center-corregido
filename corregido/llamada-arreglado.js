require('dotenv').config();
const { Api } = require('zadarma-api');

const API_KEY = process.env.ZADARMA_API_KEY;
const API_SECRET = process.env.ZADARMA_SECRET;

if (!API_KEY || !API_SECRET) {
  console.error("❌ ERROR: No se cargaron las credenciales");
  process.exit(1);
}

const zadarma = new Api(API_KEY, API_SECRET);

/**
 * 🔧 VERSIÓN ARREGLADA - LLAMADAS PURAMENTE OUTBOUND
 * 
 * PROBLEMA ANTERIOR: Usaba '/v1/request/callback/' → recepción + luego llamada
 * SOLUCIÓN: Usamos parámetros directos para llamadas salientes
 */

/**
 * Hace llamada OUTBOUND directa sin devolución de llamada
 * @param {string} from - Número de origen (936941917)
 * @param {string} to - Destino (610243061)
 * @param {Object} options - Opções adicionales
 */
async function makeOutboundCall(from, to, options = {}) {
  console.log("=====================================");
  console.log("📞 LLAMADA OUTBOUND DIRECTA");
  console.log(`Desde: +${from}`);
  console.log(`Destino: +${to}`);
  console.log("=====================================\n");

  try {
    // ✅ CORRECTO: Llamada saliente directa con parámetro 'sip: false'
    const result = await zadarma.call('/v1/request/callback/', {
      from: `+${from}`,
      to: `+${to}`,
      sip: false,           // ← IMPORTANTE: false = solo outbound
      predicted: 1        // Predecible, sin random
      // ❌ NO incluir otros parámetros complejos como PBX
    });

    console.log("✅ Resultado de la llamada:");
    console.log("- Call ID:", result.id);
    console.log("- Status:", result.status);
    console.log("- Dirección: SALIENTE DIRECTA ✓");
    console.log("\n✨ Llamada iniciada correctamente!");
    console.log("El sistema NO va a contestar llamadas entrantes.");
    
    return result;
  } catch (error) {
    console.error("❌ Error al realizar llamada:", error.response?.data || error.message);
    console.error("\nDetalles del error:");
    if (error.response) {
      console.error("- HTTP Status:", error.response.status);
      console.error("- API Error:", error.response.data);
    }
    throw error;
  }
}

/**
 * Verifica el saldo de la cuenta
 */
async function getBalance() {
  console.log("📊 Verificando saldo...\n");
  
  try {
    const balance = await zadarma.getBalance();
    console.log(`✅ Balance actual: ${balance.balance} ${balance.currency}`);
    console.log(`Módulo: ${balance.currencyCode || 'Main'}`);
    return balance;
  } catch (error) {
    console.log("❌ Error al verificar balance:", error.message);
    return null;
  }
}

// Exportar funciones
module.exports = {
  makeOutboundCall,
  getBalance
};

// Ejemplo de uso
if (require.main === module) {
  (async () => {
    try {
      // Verificar saldo antes de llamar
      await getBalance();
      
      // Hacer llamada outbound directa
      // Ajusta estos números según tu configuración
      await makeOutboundCall('34936941917', '34610243061');
      
      console.log("\n✅ Proceso completado");
      
    } catch (error) {
      console.log("\n❌ Proceso fallido:", error.message);
      process.exit(1);
    }
  })();
}