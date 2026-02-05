# 📚 GUÍA COMPLETA DE INSTALACIÓN

## 📁 ESTRUCTURA DE ARCHIVOS QUE DEBES SUBIR A GITHUB:

```
chatbot-reservas-peluqueria/
├── app/
│   ├── globals.css
│   ├── layout.js
│   └── page.js
├── components/
│   └── PeluqueriaBot.jsx
├── .gitignore
├── next.config.js
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── README.md
```

## 🚀 PASOS PARA SUBIR A GITHUB:

### OPCIÓN 1: Subir archivos manualmente (MÁS FÁCIL)

1. Ve a tu repositorio en GitHub
2. Clic en "Add file" → "Upload files"
3. Arrastra TODOS los archivos y carpetas
4. Escribe: "Código inicial del chatbot"
5. Clic en "Commit changes"

### OPCIÓN 2: Desde la terminal

```bash
# 1. Navega a tu carpeta del proyecto
cd ruta/a/tu/carpeta

# 2. Inicializa Git
git init

# 3. Añade todos los archivos
git add .

# 4. Haz el primer commit
git commit -m "Primera versión del chatbot"

# 5. Conecta con GitHub (reemplaza TU-USUARIO)
git branch -M main
git remote add origin https://github.com/TU-USUARIO/chatbot-reservas-peluqueria.git

# 6. Sube los archivos
git push -u origin main
```

## 🌐 DESPLEGAR EN VERCEL (GRATIS):

### Paso 1: Crear cuenta en Vercel
1. Ve a: https://vercel.com
2. Clic en "Sign Up"
3. Elige "Continue with GitHub"
4. Autoriza a Vercel

### Paso 2: Importar tu proyecto
1. Clic en "Add New" → "Project"
2. Busca tu repositorio: "chatbot-reservas-peluqueria"
3. Clic en "Import"

### Paso 3: Configurar (deja todo por defecto)
- Framework Preset: Next.js (detectado automáticamente)
- Root Directory: ./
- Build Command: (automático)
- Output Directory: (automático)

### Paso 4: Desplegar
1. Clic en "Deploy"
2. ¡Espera 2-3 minutos!
3. ✅ Tu chatbot estará en: https://tu-proyecto.vercel.app

## ⚙️ PERSONALIZAR TU CHATBOT:

### Cambiar el número de WhatsApp:
1. Abre: `components/PeluqueriaBot.jsx`
2. Busca la línea 179:
   ```javascript
   const numeroWhatsApp = '34612345678';
   ```
3. Cámbialo por tu número (formato: código país + número)
4. Ejemplo España: `'34612345678'`
5. Ejemplo México: `'521234567890'`

### Cambiar servicios:
1. En `components/PeluqueriaBot.jsx`
2. Busca el array `servicios` (línea ~20)
3. Modifica precios, nombres, duraciones

### Cambiar profesionales:
1. En `components/PeluqueriaBot.jsx`
2. Busca el array `barberos` (línea ~29)
3. Añade o quita profesionales

## 🔄 ACTUALIZAR CAMBIOS:

Cada vez que hagas cambios:

1. Guarda los archivos
2. Súbelos a GitHub
3. Vercel detectará automáticamente los cambios
4. En 1-2 minutos tu sitio estará actualizado

## 📱 OBTENER TU ENLACE FINAL:

Después del deploy en Vercel:
- Tu enlace será: `https://chatbot-reservas-peluqueria.vercel.app`
- Puedes cambiarlo en: Settings → Domains

## 🎯 CONECTAR CON TU DOMINIO PROPIO:

Si tienes tu propio dominio (ejemplo: www.mipeluqueria.com):

1. En Vercel → Settings → Domains
2. Añade tu dominio
3. Sigue las instrucciones para configurar DNS

## ❓ PROBLEMAS COMUNES:

### "Error: Cannot find module"
→ Asegúrate de subir TODOS los archivos

### "404 - Page Not Found"
→ Verifica que la estructura de carpetas sea correcta

### "WhatsApp no se abre"
→ Cambia el número en PeluqueriaBot.jsx línea 179

## 💡 CONSEJOS:

✅ Prueba primero en local con `npm run dev`
✅ Sube TODO el código a GitHub
✅ Vercel se encarga del resto automáticamente
✅ Los cambios se aplican en 1-2 minutos

## 🆘 SOPORTE:

Si tienes problemas:
1. Revisa esta guía paso a paso
2. Verifica que todos los archivos estén subidos
3. Comprueba la consola de Vercel para ver errores

---

¡Listo! Tu chatbot estará funcionando 24/7 🚀
