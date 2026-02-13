# 🛠️ Troubleshooting - Solución de Problemas

## 🔧 Problemas Comunes

### 1. Llamadas no funcionan

#### Síntoma: "Error en API Zadarma"

**Posibles causas:**
- Credenciales incorrectas
- API key revocada
- Saldo insuficiente

**Solución:**
```bash
# 1. Verificar credenciais están correctas
cat .env

# 2. Verificar API key está activa
# Ir a: https://my.zadarma.com/

# 3. Verificar saldo
npm run balance-check
```

---

### 2. Llamadas entran en lugar de salir

#### Síntoma: Sistema contesta llamadas automáticamente

**Causa:** Usando parámetros incorrectos en API

**Solución:**
```javascript
// CORRECTO - Llamada saliente
const result = await zadarma.call('/v1/request/callback/', {
  from: '+34936941917',
  to: '+34610243061',
  sip: false,        // ← KEY: false = outbound
  predicted: 1
});

// INCORRECTO - Llamada con callback
const result = await zadarma.call('/v1/request/callback/', {
  from: '100',        // ← INCORRECTO: extensión PBX
  to: '+34610243061'
});
```

---

### 3. Voz muy robótica

#### Síntoma: Audio sin pausas, monotono

**Causa:** Usando Piper sin pausas automáticas

**Solución:**
```javascript
// Usar voz-arreglado.js en lugar de voz.js
const { hablarMejorado } = require('./voz-arreglado');

// Usa pausas automáticamente
await hablarMejorado("Hola [400ms], te llamo... [300ms]");
```

**O con ElevenLabs:**
```javascript
const ElevenLabsTTS = require('./elevenlabs-integracion').ElevenLabsTTS;
const tts = new ElevenLabsTTS('TU_API_KEY');
await tts.hablar("Hola...", 'amigable');
```

---

### 4. Piper no genera audio

#### Síntoma: Error al generar archivo WAV

**Causa:**
- Ruta incorrecta de piper.exe
- Modelo no existe
- Permisos de archivo

**Solución:**
```bash
# 1. Verificar piper.exe existe
ls -la .\\piper\\piper.exe

# 2. Verificar modelo existe
ls -la .\\piper\\voices\\es_ES-davefx-medium.onnx

# 3. Verificar permisos de escritura
# En Windows, verificar carpeta tiene permisos para crear archivos
```

**Si ruta está incorrecta, actualizar `voz-arreglado.js`:**
```javascript
const comandoPiper = `
  echo "${textoProcesado}" | .\\piper\\piper.exe \\
  --model .\\piper\\voices\\es_ES-davefx-medium.onnx \\
  --output_file salida_mejorada.wav
`;
```

---

### 5. ElevenLabs no funciona

#### Síntoma: "Error en ElevenLabs: unauthorized"

**Causa:**
- API key incorrecta
- Sin créditos en cuenta
- API key revocada

**Solución:**
```bash
# 1. Verificar API key
echo $ELEVENLABS_API_KEY

# 2. Ir a: https://elevenlabs.io/app/settings/api-keys
# 3. Verificar key es válida
# 4. Verificar créditos en: https://elevenlabs.io/app/subscription/billing
```

---

### 6. WebSocket no conecta

#### Síntema: "Desconectado" permanently

**Causa:**
- Server no está corriendo
- IP incorrecta
- Diferentes redes WiFi

**Solución:**
```bash
# 1. Verificar server está corriendo
ps aux | grep nfc-test-apps/server

# 2. Iniciar server si no está corriendo
cd ~/nfc-test-apps
node server/index.js &

# 3. Verificar IP correcta
ifconfig  # Mac/Linux
# Buscar dirección IP en network

# 4. Verificar dispositivos en misma red
# Ambos teléfonos y Mac deben estar en misma WiFi
```

---

### 7. Error de permisos en Windows

#### Síntema: "Permission denied" al ejecutar scripts

**Solución:**
```powershell
# Ejecutar PowerShell como administrador

# 1. Habilitar scripts
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser

# 2. Ejecutar script
.\llamada-arreglado.js
```

---

### 8. Node.js version mismatch

#### Síntema: Module not found errors

**Causa:** Versión incompatible de node

**Solución:**
```bash
# Verificar versión
node --version

# Recomendado: Node.js 18+ o 20+
# Si versión es muy vieja, actualizar:
# 1. Instalar nvm (Node Version Manager)
# 2. Instalar versión compatible
nvm install 20
nvm use 20
```

---

### 9. npm install falla

#### Síntema: Cannot find module errors

**Solución:**
```bash
# 1. Borrar node_modules y package-lock.json
rm -rf node_modules package-lock.json

# 2. Reinstalar
npm install

# 3. Si sigue fallando, clear cache
npm cache clean --force
npm install
```

---

### 10. Logs no se generan

#### Síntema: Sin archivos de log

**Solución:**
```bash
# 1. Verificar carpeta logs existe
ls -la logs/

# 2. Crear carpeta si no existe
mkdir -p logs

# 3. Verificar permisos de escritura en logs/
chmod 755 logs/  # Linux/Mac
# En Windows, verificar propiedades de carpeta
```

---

## 🔍 Debugging

### Ver logs en tiempo real

```bash
# Linux/Mac
tail -f logs/sistema.log

# En código, usar console.log para debug
console.log("DEBUG: Variables", { variable1, variable2 });
```

### Habilitar modo verbose

```javascript
// En llamas Zadarma
const zasarma = new Api(API_KEY, API_SECRET, {
  verbose: true  // ← Habilita logs detallados
});
```

### Test API individualmente

```javascript
// Test balance
const balance = await zadarma.getBalance();
console.log("Balance:", balance);

// Test status de llamada
const status = await zadarma.getCallStatus(callId);
console.log("Status:", status);
```

---

## 📞 Ayuda adicional

### Recursos:

1. **Zadarma Docs:** https://zadarma.com/en/support/api-docs
2. **Piper GitHub:** https://github.com/rhasspy/piper
3. **ElevenLabs Docs:** https://elevenlabs.io/docs
4. **Node.js Docs:** https://nodejs.org/docs/

### Soporte:

- Ver logs en `logs/`
- Usar `console.log` para debug
- Revisar documentación completa en `ANALISIS-SOLUCION-STEPHANIE.md`

---

**Problema resuelto?** ✅

Si no, revisar logs y compartir error específico.