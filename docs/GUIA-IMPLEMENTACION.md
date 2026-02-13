# 📖 Guía de Implementación Paso a Paso

## 🚀 Inicio Rápido (5 minutos)

### Paso 1: Copiar archivos corregidos

```bash
# Copiar al directorio de tu proyecto
cp corregido/llamada-arreglado.js /ruta/a/tu/proyecto/
cp corregido/voz-arreglado.js /ruta/a/tu/proyecto/

# Opcional: ElevenLabs
cp corregido/elevenlabs-integracion.js /ruta/a/tu/proyecto/
```

### Paso 2: Reemplazar en tu código

En el archivo principal de tu proyecto (donde importas los módulos):

**ANTES:**
```javascript
const { call } = require('./llamada');
const hablar = require('./voz');
```

**DESPUÉS:**
```javascript
const { makeOutboundCall } = require('./llamada-arreglado');
const { hablarMejorado } = require('./voz-arreglado');

// Opcional - ElevenLabs:
// const ElevenLabsTTS = require('./elevenlabs-integracion').ElevenLabsTTS;
```

### Paso 3: Usar las nuevas funciones

**Para llamadas:**
```javascript
// Hacer llamada outbound directa
await makeOutboundCall('34936941917', '34610243061');
```

**Para voz (Piper mejorado):**
```javascript
// Voz natural con pausas
await hablarMejorado("Hola [400ms], te llamo de tu entidad financiera [300ms]. Tenemos una oferta especial para ti [500ms].");
```

**Opcional - ElevenLabs:**
```javascript
const tts = new ElevenLabsTTS('TU_API_KEY');

// Voz ultra natural
await tts.hablar("Hola...", 'amigable');

// Opciones de tono: 'amigable', 'profesional', 'entusiasta', 'calmado'
```

---

## 🔧 Configuración Completa

### Paso 1: Actualizar credenciais

**IMPORTANTE:** Revocar las viejas primero!

1. Ir a https://my.zadarma.com/
2. Iniciar sesión
3. Ir a API settings
4. Revocar API key vieja
5. Crear nueva API key
6. Copiar las nuevas credenciais

### Paso 2: Actualizar `.env`

```bash
# Archivo .env en tu proyecto
ZADARMA_API_KEY=TU_NUEVA_KEY_AQUI
ZADARMA_SECRET=TU_NUEVO_SECRET_AQUI
```

### Paso 3: Actualizar `config/config.json`

```json
{
  "zadarma": {
    "apiKey": "TU_NUEVA_KEY_AQUI",
    "secret": "TU_NUEVO_SECRET_AQUI",
    "fromNumber": "+34936941917",
    ...
  }
}
```

### Paso 4: Probar llamada

```bash
# Navegar a tu proyecto
cd /ruta/a/tu/proyecto

# Ejecutar script de prueba
node llamada-arreglado.js
```

---

## 🎯 Scripts de ejemplo

### Script de llamada completo

```javascript
// script-llamada.js
const { makeOutboundCall, getBalance } = require('./llamada-arreglado');
const { hablarMejorado, GUIONES_CON_PAUSAS } = require('./voz-arreglado');

async function llamarCliente(numeroCliente) {
  try {
    // 1. Verificar saldo
    await getBalance();

    // 2. Hacer llamada outbound
    console.log(`Llamando al cliente: ${numeroCliente}`);
    await makeOutboundCall('34936941917', numeroCliente);

    // 3. Pronunciar bienvenida (Con pausas naturales)
    await hablarMejorado(GUIONES_CON_PAUSAS.bienvenida);

    // Esperar respuesta (aquí iría tu lógica AI)
    // ...

    // 4. Pronunciar oferta
    await hablarMejorado(GUIONES_CON_PAUSAS.oferta);

    // 5. Despedida
    await hablarMejorado(GUIONES_CON_PAUSAS.despedida);

    console.log("Llamada completada con éxito");

  } catch (error) {
    console.error("Error en llamada:", error);
  }
}

// Ejemplo de uso
llamarCliente('34610243061');
```

### Script con ElevenLabs

```javascript
// script-elevenlabs.js
const { makeOutboundCall } = require('./llamada-arreglado');
const ElevenLabsTTS = require('./elevenlabs-integracion').ElevenLabsTTS;

const tts = new ElevenLabsTTS('TU_API_KEY');

async function llamarConVozProfesional(numeroCliente) {
  try {
    await makeOutboundCall('34936941917', numeroCliente);

    // Voz profesional amigable
    await tts.llamarPersonalizado(
      "Hola, te llamo de tu entidad financiera con una oferta especial.",
      'amigable'
    );

  } catch (error) {
    console.error("Error:", error);
  }
}

llamarConVozProfesional('34610243061');
```

---

## 📊 Comparación de Voz

| Opción | Costo | Calidad | Dificultad | Recomendado para |
|--------|-------|---------|------------|-----------------|
| **Piper mejorado** | Gratis | 6/10 | Fácil | Testes iniciales |
| **Piper original** | Gratis | 3/10 | Fácil | No recomendado |
| **ElevenLabs** | Free + $5-22/mo | 9/10 | Media | Producción |

---

## 🔍 Troubleshooting

### Error: "No se cargaron las credenciales"
```bash
# Verificar .env existe
ls -la .env

# Verificar permisos
cat .env

# Verificar variables de entorno
echo $ZADARMA_API_KEY
```

### Error: "Error en API Zadarma"
```bash
# Verificar credenciais son correctas
# Verificar API key está activa
# Verificar saldo en: https://my.zadarma.com/
```

### Piper no genera audio
```bash
# Verificar piper.exe está en la ruta correcta
ls -la .\\piper\\piper.exe

# Verificar modelo existe
ls -la .\\piper\\voices\\es_ES-davefx-medium.onnx
```

### ElevenLabs no funciona
```bash
# Verificar API key es correcta
# Verificar cuenta tiene créditos
# Verificar URL: https://elevenlabs.io/app/settings
```

---

## 📞 Checklist antes de producción

**Antes de ir a producción:**

- [ ] Credenciais cambiadas (viejas revocadas, nuevas creadas)
- [ ] Código arreglado implementado
- [ ] Voz probada (Piper o ElevenLabs)
- [ ] Llamadas testeadas
- [ ] Saldo verificado en Zadarma
- [ ] Logs configurados
- [ ] Monitoreo configurado

---

## 🚀 Próximos pasos

1. ✅ Implementar código arreglado
2. ✅ Probar llamadas
3. ✅ Probar voz
4. ✅ Verificar logs
5. ✅ Ir a producción

---

**¡Listo para usar!** 🎉

Todo código arreglado y listo para implementar.