# 💈 Chatbot de Reservas para Peluquerías - StyleCut

Sistema automatizado de reservas con integración WhatsApp para salones de belleza y peluquerías.

## 🚀 Características

- ✅ Reservas automáticas 24/7
- ✅ Integración directa con WhatsApp
- ✅ Gestión de horarios y disponibilidad
- ✅ Múltiples servicios configurables
- ✅ Selección de profesional
- ✅ Interfaz moderna y responsiva
- ✅ Confirmación inmediata

## 📦 Instalación

1. Clona este repositorio
2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta en desarrollo:
```bash
npm run dev
```

4. Abre [http://localhost:3000](http://localhost:3000) en tu navegador

## 🔧 Configuración

### Cambiar el número de WhatsApp:

Edita el archivo `components/PeluqueriaBot.jsx` línea 179:

```javascript
const numeroWhatsApp = '34612345678'; // Cambia este número
```

### Personalizar servicios:

Modifica el array `servicios` en `components/PeluqueriaBot.jsx`

### Personalizar profesionales:

Modifica el array `barberos` en `components/PeluqueriaBot.jsx`

## 🌐 Desplegar en Vercel

1. Sube tu código a GitHub
2. Ve a [vercel.com](https://vercel.com)
3. Importa tu repositorio
4. ¡Despliega!

## 📄 Licencia

MIT

---

Creado con ❤️ para StyleCut
