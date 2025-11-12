# BGG Collector

Aplicación web para gestionar y seleccionar juegos de mesa de tu colección personal.

## 🎯 Descripción

BGG Collector ayuda a gestionar tu colección de juegos de mesa y facilita la selección de qué jugar basándose en criterios como número de jugadores, temática, mood, etc.

## 🚀 Tecnologías

- **Framework**: Astro
- **Base de datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth
- **Tiempo real**: Supabase Realtime
- **MCP**: Model Context Protocol para gestión de base de datos

## 📋 Features

### Features Core
- ✅ Autenticación y gestión de usuarios
- 🔄 Biblioteca de juegos de mesa (en desarrollo)
- 🔄 Poll de votación en tiempo real (en desarrollo)
- 🔄 Randomizador de juegos con filtros (en desarrollo)

### Features Futuros
- 🔮 Integración con BoardGameGeek (BGG)
- 🔮 Agente de sugerencias personalizadas

## 🛠️ Setup

### Prerrequisitos

- Node.js 18+
- Cuenta de Supabase
- Variables de entorno configuradas

### Instalación

1. Clona el repositorio
```bash
git clone <repository-url>
cd bggcollector
```

2. Instala dependencias
```bash
npm install
```

3. Configura variables de entorno
Crea un archivo `.env` en la raíz:
```env
# Variables públicas (disponibles en cliente y servidor)
PUBLIC_SUPABASE_URL=your-project-url
PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# Variables privadas (solo servidor)
SUPABASE_URL=your-project-url
SUPABASE_ANON_KEY=your-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
```

**Nota:** Las variables con prefijo `PUBLIC_` son necesarias para que el cliente pueda conectarse a Supabase. Las variables sin prefijo se usan en el servidor.

4. Aplica migraciones
Ve a Supabase Dashboard → SQL Editor y ejecuta las migraciones en `supabase/migrations/`

5. Inicia el servidor de desarrollo
```bash
npm run dev
```

## 📁 Estructura del Proyecto

```
/
├── src/
│   ├── entities/        # Entidades del dominio
│   ├── services/        # Servicios (auth, etc.)
│   ├── lib/            # Cliente Supabase
│   ├── pages/          # Páginas de Astro
│   ├── components/     # Componentes
│   └── layouts/        # Layouts
├── supabase/
│   ├── migrations/     # Migraciones SQL
│   └── seeders/        # Seeders SQL
└── plans/              # Documentación de planificación
```

## 🔐 Autenticación

El proyecto usa Supabase Auth para la autenticación. Los usuarios se almacenan en `auth.users` y sus perfiles en `public.users`.

## 📚 Comandos

```bash
npm run dev      # Servidor de desarrollo
npm run build    # Build de producción
npm run preview  # Preview del build
```

## 📝 Licencia

MIT
