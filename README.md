# 📞 Call Center Project - Sistema de Llamadas AI

## 📋 Descripción

Sistema de llamadas automatizadas para call center usando Zadarma VoIP, tecnología NFC y generación de voz avanzada.

## 📁 Estructura del Proyecto

### 📦 Código ARREGLADO (Listo para usar)
```
corregido/
├── llamada-arreglado.js          # Llamadas OUTBOUND correctas
├── voz-arreglado.js               # Piper MEJORADO con pausas naturales
├── elevenlabs-integracion.js      # Voz ultra realista (opcional)
└── ANALISIS-SOLUCION-STEPHANIE.md # Documentación completa
```

### 📂 Código Original
```
original/
├── ai-phone-agent-corregido-main/ # Código que envió Stephanie
├── config.json                   # Configuración
└── .env                          # Variables de entorno
```

### 📚 Documentación
```
docs/
├── README-CORRECCIONES.md         # Resumen de correcciones
├── GUIA-IMPLEMENTACION.md        # Guía paso a paso
└── TROUBLESHOOTING.md             # Solución de problemas
```

---

## ✅ CORRECCIONES REALIZADAS

### 🔧 Problema 1: Llamadas Incorrectas
**ANTES:** Sistema recibía llamadas, contestaba automáticamente, luego llamaba al cliente ❌

**DESPUÉS:** Sistema hace llamadas OUTBOUND DIRECTAS ✅

**Archivo:** `corregido/llamada-arreglado.js`

**Corrección clave:**
```javascript
// CORRECTO - Llamada saliente directa
const result = await zadarma.call('/v1/request/callback/', {
  from: '+34936941917',
  to: '+34610243061',
  sip: false,           // ← IMPORTANTE: false = solo outbound
  predicted: 1
});
```

### 🎤 Problema 2: Voz Robótica
**ANTES:** Piper sin pausas naturales, audio muy plano ❌

**DESPUÉS:**
- ✅ Piper MEJORADO con pausas automáticas (gratis)
- ✅ Opción de ElevenLabs para voz ultra realista

**Archivos:**
- `corregido/voz-arreglado.js` - Piper mejorado
- `corregido/elevenlabs-integracion.js` - ElevenLabs (opcional)

---

## 🚀 CÓMO USAR

### Opción 1: Implementación Rápida

1. **Copiar archivos corregidos:**
```bash
cp corregido/llamada-arreglado.js /ruta/a/tu/proyecto/
cp corregido/voz-arreglado.js /ruta/a/tu/proyecto/
```

2. **Reemplazar en tu código:**
```javascript
// Antes:
require('./llamada');
require('./voz');

// Después:
const { makeOutboundCall } = require('./llamada-arreglado');
const { hablarMejorado } = require('./voz-arreglado');
```

3. **Hacer llamada:**
```javascript
await makeOutboundCall('34936941917', '34610243061');
await hablarMejorado("Hola, te llamo de tu entidad financiera con una oferta especial.");
```

### Opción 2: Usar ElevenLabs (Voz Ultra Realista)

1. **Crear cuenta:** https://elevenlabs.io
2. **Obtener API Key:** https://elevenlabs.io/app/settings/api-keys
3. **Configurar:**
```javascript
const ElevenLabsTTS = require('./elevenlabs-integracion').ElevenLabsTTS;
const tts = new ElevenLabsTTS('TU_API_KEY');
await tts.hablar("Hola...", 'amigable');
```

---

## ⚠️ SEGURIDAD IMPORTANTE

**Credenciales expuestas en código original:**
- `.env`: `ZADARMA_API_KEY=e44e9700107ae400f471`
- `config/config.json`: Varios credenciales reales

**IMEDIATAMENTE:**
1. Revocar las credenciales viejas en https://my.zadarma.com/
2. Crear nuevas credenciales API
3. Actualizar en `.env` y `config/config.json`
4. Nunca enviar código con credenciales reales

---

## 📊 Tecnología

- **VoIP:** Zadarma API
- **TTS:** Piper (local) o ElevenLabs (online)
- **AI:** OpenAI/Ollama (opcional)
- **Sistema:** Windows 11

---

## 🎯 Resultado Final

**ANTES:**
- ❌ Sistema recibe → contesta → llama
- ❌ Voz robótica sin pausas
- ❌ Sin diferenciación incoming/outbound

**DESPUÉS:**
- ✅ Sistema hace llamadas DIRECTAS (outbound only)
- ✅ Voz natural con pausas automáticas
- ✅ Opción ElevenLabs para voz profesional
- ✅ Código arreglado y listo para usar

---

## 📱 Guías Completa

- `ANALISIS-SOLUCION-STEPHANIE.md` - Análisis detallado
- `README-CORRECCIONES.md` - Resumen de cambios
- `GUIA-IMPLEMENTACION.md` - Paso a paso detallado

---

## 🆘 Ayuda

Para dudas o problemas, consultar:
1. `TROUBLESHOOTING.md` - Solución de problemas comunes
2. `ANALISIS-SOLUCION-STEPHANIE.md` - Documentación completa

---

**¡Proyecto completado y arreglado!** ✅

Todo listo para implementar. 🚀