# Plan de Desarrollo - BGG Collector

## Vista General

Proyecto de aplicación web desarrollada con Astro y vibe coding para ayudar a gestionar y seleccionar juegos de mesa de una colección personal.

### Problemática

Actualmente en casa tenemos muchos juegos de mesa, cada uno varía con respecto a jugabilidad, temática, etcétera. Dependiendo del número de jugadores, mood o cosas por el estilo, a veces no tenemos claro qué es lo que queremos jugar. Esta aplicación busca solucionar esto permitiendo incluir ciertos datos que busque en nuestra colección y nos haga sugerencias con base en nuestros inputs.

---

## Features

### Features Necesarios (Core)

- [ ] **Manejo de cuentas y autenticación**

  - Sistema de registro e inicio de sesión
  - Gestión de usuarios/perfiles
  - Autenticación de sesiones
  - Identificación de usuarios en votaciones y preferencias

- [ ] **Biblioteca de juegos de mesa**

  - Gestión de la colección personal de juegos
  - Almacenamiento de información de cada juego (nombre, jugadores, temática, etc.)
  - Colección compartida o por usuario (a definir)

- [ ] **Poll de votación en tiempo real**

  - Sistema de votación colaborativa para seleccionar juegos
  - Actualización en tiempo real de los votos
  - Identificación de quién votó por cada juego

- [ ] **Randomizador de juego con base en ciertas opciones**
  - Filtros por número de jugadores, mood, temática, etc.
  - Sugerencias aleatorias basadas en criterios seleccionados

### Features Futuros

- [ ] **Conectar con BGG (BoardGameGeek)**

  - Integración con la API de BoardGameGeek
  - Sincronización de datos de juegos
  - Importación de colecciones

- [ ] **Agente de sugerencias personalizadas**
  - Sistema inteligente de recomendaciones
  - Aprendizaje basado en preferencias y uso histórico

### Features Completadas

- [x] Estructura inicial del proyecto
- [x] Documentación de planificación
- [x] Configuración de Supabase
- [x] Cliente de Supabase configurado y funcionando

---

## Planes

### Plan de Implementación

#### Fase 1: Setup Inicial

- [x] Crear estructura de documentación
- [x] Configurar proyecto base con Astro
- [x] Setup de herramientas de desarrollo
- [x] Crear proyecto en Supabase
- [x] Configurar Supabase en el proyecto (cliente, variables de entorno)
- [x] Configurar MCP para Supabase
- [x] Verificar conexión con Supabase
- [ ] Setup de comunicación en tiempo real (Supabase Realtime)

#### Fase 2: Desarrollo Core - Autenticación y Cuentas

- [x] Diseñar modelo de datos para usuarios
- [ ] Crear tabla de perfiles de usuario en Supabase
- [ ] Implementar sistema de registro
- [ ] Implementar sistema de inicio de sesión
- [ ] Gestión de sesiones y autenticación
- [ ] Interfaz de login/registro
- [ ] Protección de rutas y recursos

#### Fase 3: Desarrollo Core - Biblioteca de Juegos

- [ ] Diseñar modelo de datos para juegos de mesa
- [ ] Implementar CRUD de juegos
- [ ] Interfaz para agregar/editar/eliminar juegos
- [ ] Visualización de la colección

#### Fase 4: Desarrollo Core - Randomizador

- [ ] Sistema de filtros (jugadores, temática, mood, etc.)
- [ ] Lógica de randomización con criterios
- [ ] Interfaz de selección de filtros
- [ ] Visualización de sugerencias

#### Fase 5: Desarrollo Core - Poll de Votación

- [ ] Sistema de votación en tiempo real
- [ ] Interfaz de votación
- [ ] Actualización en tiempo real de resultados
- [ ] Gestión de sesiones de votación

#### Fase 6: Testing y Optimización

- [ ] Testing de features principales
- [ ] Optimización de rendimiento
- [ ] Mejoras de UX/UI

#### Fase 7: Features Futuros

- [ ] Integración con BGG API
- [ ] Agente de sugerencias personalizadas

---

## Avances

### Estado Actual

- **Última actualización**: [fecha]
- **Progreso general**: 0%

### Notas de Desarrollo

- Estructura de documentación creada
- Supabase configurado y conexión verificada exitosamente
- Cliente de Supabase instalado (@supabase/supabase-js)
- Esquema de base de datos diseñado (tabla users con nombre, apellido, correo, país)
- Migración SQL creada en `supabase/migrations/001_create_user_profiles.sql`
- Tipos TypeScript creados para UserProfile

---

## Notas Adicionales

### Decisiones Técnicas

- **Framework**: Astro con vibe coding
- **Base de datos**: Supabase (PostgreSQL)
- **Autenticación**: Supabase Auth (integrado con Supabase)
- **Tiempo real**: Supabase Realtime (WebSockets integrado)
- **Estado**: Por definir (posibles opciones: Context API, Zustand, o similar)
- **MCP**: Configurado para integración con Supabase

### Referencias

- Documentación de Astro: https://docs.astro.build/
- Documentación de Supabase: https://supabase.com/docs
- Supabase MCP: https://supabase.com/docs/guides/getting-started/mcp
- Supabase JavaScript Client: https://supabase.com/docs/reference/javascript/introduction

### BoardGameGeek API - Información Detallada

BoardGameGeek ofrece **dos APIs principales** para acceder a su base de datos:

#### 1. BGG XML API2 (Principal)

- **Formato**: XML
- **Estado**: API principal y establecida
- **Documentación**: https://boardgamegeek.com/wiki/page/BGG_XML_API2
- **Página de uso**: https://boardgamegeek.com/using_the_xml_api

**Características:**

- Proporciona acceso a información detallada sobre juegos de mesa
- Permite consultar datos de usuarios y colecciones
- Incluye información sobre ratings, reviews, y estadísticas
- Requiere registro de aplicación y autorización para uso

**Endpoints principales (ejemplos):**

- Búsqueda de juegos por nombre
- Información detallada de juegos (por ID)
- Colecciones de usuarios
- Ratings y estadísticas
- Información de usuarios

**Requisitos:**

- Registro de aplicación en BGG
- Token de acceso/autorización
- Cumplimiento de términos de uso y límites de rate

#### 2. BGG JSON API (En desarrollo)

- **Formato**: JSON
- **Estado**: En desarrollo activo
- **Documentación**: https://boardgamegeek.com/wiki/page/BGG_JSON_API

**Características:**

- Formato más moderno (JSON vs XML)
- Endpoints para usuarios y otros recursos
- Aún no completamente documentada
- Puede requerir autenticación

**Consideraciones para el proyecto:**

- La API XML2 es más estable y documentada
- La API JSON puede ser más fácil de integrar (formato JSON)
- Ambas requieren registro y pueden tener límites de uso
- Existen bibliotecas de terceros que facilitan la integración (ej: `bgg-api` para Python)

**Bibliotecas útiles:**

- Python: `bgg-api`, `boardgamegeek`
- JavaScript/TypeScript: Buscar bibliotecas npm para BGG API

**Nota importante:**
Debido a cambios recientes en las políticas de BGG, es posible que se requiera autenticación y autorización para acceder a ciertos datos. Se recomienda revisar la documentación oficial y registrar la aplicación para obtener las credenciales necesarias antes de implementar la integración.

### Configuración de MCP (Model Context Protocol)

El proyecto está configurado para usar MCP con Supabase, lo que permite que las herramientas de IA interactúen directamente con la base de datos.

**Archivo de configuración:** `mcp.json`

**Configuración actual:**

- Servidor MCP: `https://mcp.supabase.com/mcp`
- Tipo: HTTP

**Notas importantes:**

- Durante la configuración inicial, se te pedirá autenticarte en Supabase
- Para mayor seguridad, considera usar el modo de solo lectura o limitar a un proyecto específico
- Ver documentación: https://supabase.com/docs/guides/getting-started/mcp

**Variables de entorno:**

- Ver `ENV_SETUP.md` para instrucciones detalladas sobre la configuración de variables de entorno de Supabase

### Consideraciones

- La aplicación debe funcionar de manera local/privada para la colección personal
- El sistema de votación debe ser simple y rápido de usar
- Los filtros del randomizador deben ser intuitivos y cubrir los casos de uso principales
- El sistema de autenticación debe ser simple pero seguro (uso doméstico)
- Decidir si la colección de juegos es compartida entre usuarios o individual por usuario
- Supabase proporciona autenticación, base de datos y realtime en una sola plataforma
