# MiCartera - Sistema de gestión para prestamistas

Sistema web completo para la gestión de préstamos, clientes y cartera de créditos.

## 🚀 Estructura del Proyecto

```
MiCartera/
├── api/          # Backend - NestJS + Prisma + MySQL
├── web/          # Frontend - React + Vite + TypeScript + Tailwind
├── shared/       # Tipos y schemas compartidos
├── scripts/      # Scripts de utilidad
└── docs/         # Documentación
```

## 📋 Requisitos Previos

Antes de comenzar, asegúrate de tener instalado:

- **Node.js** (v18 o superior) - [Descargar aquí](https://nodejs.org/)
- **MySQL** (v8 o superior) - [Descargar aquí](https://dev.mysql.com/downloads/)
- **npm** o **pnpm** (viene con Node.js)

Para verificar que tienes Node.js instalado:
```bash
node --version
npm --version
```

## 🎯 Inicio Rápido - Frontend (Web)

### 1. Navegar a la carpeta web
```bash
cd MiCartera/web
```

### 2. Instalar dependencias
```bash
npm install
```

### 3. Iniciar el servidor de desarrollo
```bash
npm run dev
```

### 4. Abrir en el navegador
El proyecto estará disponible en: **http://localhost:5173**

Por defecto, se abrirá automáticamente la página de Login.

## 📱 Pantalla de Login

La primera pantalla implementada es el **Login**, completamente funcional y responsive:

### Características:
- ✅ Diseño moderno tipo SaaS
- ✅ Responsive (mobile y desktop)
- ✅ Split-screen en desktop (branding + formulario)
- ✅ Logo personalizado de MiCartera
- ✅ Formulario con validación visual
- ✅ Campos: Email, Contraseña, Recordarme
- ✅ Link "¿Olvidó su contraseña?"
- ✅ Botón principal "Ingresar"
- ✅ Estilizado con Tailwind CSS

> **Nota:** Por ahora es solo visual, sin backend ni autenticación real.

## 🛠️ Tecnologías - Frontend

- **React 18** - Biblioteca UI
- **TypeScript** - Tipado estático
- **Vite** - Build tool y dev server
- **Tailwind CSS** - Framework CSS utility-first
- **React Router DOM** - Navegación
- **PostCSS + Autoprefixer** - Procesamiento CSS

## 📂 Estructura del Frontend

```
web/
├── public/
│   └── logo-micartera.svg       # Logo del proyecto
├── src/
│   ├── app/
│   │   └── AppRouter.tsx        # Configuración de rutas
│   ├── pages/
│   │   └── login/
│   │       └── LoginPage.tsx    # Página de login
│   ├── components/              # Componentes reutilizables
│   ├── styles/
│   │   └── globals.css          # Estilos globales + Tailwind
│   └── main.tsx                 # Punto de entrada
├── index.html                   # HTML principal
├── vite.config.ts              # Configuración de Vite
├── tailwind.config.js          # Configuración de Tailwind
├── postcss.config.js           # Configuración de PostCSS
├── tsconfig.json               # Configuración de TypeScript
└── package.json                # Dependencias
```

## 🎨 Personalización

### Colores del tema (Tailwind)
Los colores principales están definidos en `tailwind.config.js`:
- Primary: Tonos de azul (#0284c7)
- Puedes personalizarlos editando la sección `colors` del config

### Logo
El logo se encuentra en `web/public/logo-micartera.svg` y puede ser reemplazado por tu propio diseño.

## 🔧 Scripts Disponibles

```bash
# Desarrollo
npm run dev          # Inicia servidor de desarrollo

# Producción
npm run build        # Compila para producción
npm run preview      # Vista previa de la build de producción
```

## 📝 Próximos Pasos

1. ✅ Login UI (Completado)
2. ⏳ Dashboard principal
3. ⏳ Gestión de clientes
4. ⏳ Gestión de préstamos
5. ⏳ Seguimiento de cuotas y pagos
6. ⏳ Reportes y análisis
7. ⏳ Configuración del backend (API)
8. ⏳ Integración con base de datos MySQL

## 🐛 Solución de Problemas

### No se reconoce 'npm'
Si obtienes un error de que `npm` no se reconoce:
1. Descarga e instala Node.js desde [nodejs.org](https://nodejs.org/)
2. Reinicia tu terminal/PowerShell
3. Verifica con: `node --version` y `npm --version`

### Puerto 5173 ocupado
Si el puerto está en uso, Vite automáticamente usará el siguiente disponible (5174, 5175, etc.)

### Errores de TypeScript
Asegúrate de haber ejecutado `npm install` primero. Los errores desaparecerán una vez instaladas las dependencias.

## 👨‍💻 Desarrollo

Este proyecto está configurado con:
- ESLint (próximamente)
- Prettier (próximamente)
- Husky + lint-staged (próximamente)

## 📄 Licencia

Proyecto privado - Todos los derechos reservados © 2026

---

**MiCartera** - Gestiona tus préstamos con confianza 💼
