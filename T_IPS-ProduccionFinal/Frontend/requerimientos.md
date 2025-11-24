

  1. Descripción General

  El frontend es una aplicación web que se conectará al backend proporcionado para gestionar pacientes, especialistas, citas médicas y
  historias clínicas en una Institución Prestadora de Servicios de Salud (IPS). El objetivo es crear una interfaz de usuario moderna,
  minimalista e intuitiva que permita a diferentes tipos de usuarios interactuar con el sistema de forma eficiente.

  2. Arquitectura Recomendada

  2.1. Tecnología Principal
   - Framework: React.js con Vite para desarrollo rápido y eficiente
   - Estilos: Tailwind CSS para un diseño moderno y minimalista
   - Gestión de Estado: Zustand o Context API para aplicaciones medianas, Redux Toolkit para aplicaciones grandes
   - Rutas: React Router DOM para navegación entre páginas
   - Petición a APIs: Axios para manejo de solicitudes HTTP
   - Validación de Formularios: React Hook Form con Zod para validación de datos
   - Componentes UI: Headless UI o Radix UI para componentes desacoplados

  2.2. Estructura del Proyecto

    1 src/
    2 ├── components/          # Componentes reutilizables
    3 ├── pages/              # Páginas de la aplicación
    4 ├── hooks/              # Hooks personalizados
    5 ├── services/           # Servicios de API
    6 ├── utils/              # Utilidades generales
    7 ├── types/              # Tipos de TypeScript
    8 ├── store/              # Gestión de estado global
    9 ├── constants/          # Constantes y configuraciones
   10 └── assets/             # Recursos estáticos (imágenes, iconos)

  2.3. Enfoque de Desarrollo
   - Single Page Application (SPA): Experiencia de usuario fluida con carga dinámica de contenido
   - Responsive Design: Diseño adaptable a diferentes dispositivos (móviles, tablets, escritorio)
   - Progressive Web App (PWA): Funcionalidad offline y notificaciones push (opcional)
   - Patrón de Arquitectura: Componentes funcionales con hooks y separación de responsabilidades

  3. Tipos de Usuarios y Funcionalidades

  3.1. Pacientes
  Usuarios que solicitan servicios médicos.

  Funcionalidades:
   - Registro e inicio de sesión
     - Endpoint: POST /api/register
     - Endpoint: POST /api/login
     - Validación de correo electrónico
     - Recuperación de contraseña

   - Gestión de perfil
     - Endpoint: GET/PUT /api/User/Profile
     - Actualización de datos personales
     - Actualización de información médica

   - Agendamiento de citas médicas
     - Endpoint: GET /api/User/scheduleAppointment (listar especialistas disponibles)
     - Endpoint: POST /api/User/scheduleAppointment (crear cita)
     - Endpoint: GET /api/User/appointments (obtener citas del usuario)
     - Visualización de especialistas por especialidad
     - Selección de horarios disponibles

   - Historia clínica
     - Endpoint: GET /api/clinical-history/medical-history
     - Endpoint: GET /api/clinical-history/general-data
     - Endpoint: GET /api/clinical-history/follow-up
     - Endpoint: GET /api/clinical-history/prescriptions
     - Endpoint: GET /api/clinical-history/medical-orders
     - Visualización de consultas médicas anteriores
     - Visualización de prescripciones
     - Seguimiento de tratamientos
     - Documentos médicos adjuntos

   - Evaluaciones y reseñas
     - Endpoint: GET /api/User/Reviews
     - Endpoint: POST /api/User/Reviews
     - Endpoint: POST /api/User/Reviews/PostAppointment
     - Evaluación de especialistas después de citas
     - Comentarios sobre servicios recibidos

  3.2. Especialistas Médicos
  Profesionales médicos que brindan servicios a los pacientes.

  Funcionalidades:
   - Autenticación
     - Endpoint: POST /specialist/auth/login
     - Endpoint: POST /specialist/auth/register

   - Panel de control
     - Endpoint: GET /specialist/dashboard
     - Vista resumida de citas programadas
     - Estadísticas personales de consultas

   - Gestión de citas
     - Endpoint: GET/POST/PUT/DELETE /specialist/appointments
     - Confirmación de citas
     - Cancelación de citas
     - Actualización de estado de citas

   - Configuración de perfil
     - Endpoint: GET/POST/PUT /specialist/settings
     - Actualización de información profesional
     - Disponibilidad horaria
     - Tarifas y especialidades

   - Calendario
     - Endpoint: GET/POST/PUT/DELETE /specialist/calendar
     - Gestión de disponibilidad
     - Bloqueo de horarios no disponibles

  3.3. Administradores
  Usuarios con permisos para gestionar el sistema.

  Funcionalidades:
   - Autenticación
     - Endpoint: POST /admin/auth/login
     - Endpoint: GET /admin/auth/verify

   - Gestión de especialistas
     - Endpoint: GET/POST/PUT/DELETE /admin/profesional
     - Aprobación de solicitudes de especialistas
     - Actualización de estado de especialistas

   - Gestión de especialidades
     - Endpoint: GET/POST/PUT/DELETE /admin/specialty
     - Creación y modificación de especialidades médicas
     - Establecimiento de precios y duración de citas

   - Gestión de pacientes
     - Endpoint: GET/POST/PUT/DELETE /admin/patient
     - Visualización de pacientes registrados
     - Actualización de estado de pacientes

   - Solicitudes de especialistas
     - Endpoint: GET/POST/PUT/DELETE /admin/specialist-requests
     - Revisión y aprobación de solicitudes para convertirse en especialista

   - Estadísticas y reportes
     - Endpoint: GET /admin/stats
     - Visualización de métricas del sistema
     - Reportes de uso y tendencias

   - Actividades del sistema
     - Endpoint: GET/POST/PUT/DELETE /admin/activity
     - Registro y supervisión de actividades

  4. API Interfaz del Backend

  4.1. Endpoints Disponibles

  Endpoints de Usuario:
   - GET / - Verificación de salud del servidor
   - GET /ping - Verificación de conectividad a la base de datos
   - POST /api/register - Registro de usuario
   - POST /api/login - Inicio de sesión de usuario
   - GET/PUT /api/User/Profile - Gestión de perfil de usuario
   - GET /api/User/Medicalhistory - Obtener historial médico del paciente
   - GET/POST /api/User/scheduleAppointment - Agendar citas médicas
   - GET /api/User/appointments - Obtener citas del usuario
   - GET/POST /api/User/Reviews - Gestión de reseñas
   - POST /api/User/Reviews/PostAppointment - Reseña post-cita

  Endpoints de Historia Clínica:
   - GET/POST/PUT/DELETE /api/clinical-history/medical-history - Historia médica
   - GET/POST/PUT/DELETE /api/clinical-history/general-data - Datos generales
   - GET/POST/PUT/DELETE /api/clinical-history/follow-up - Seguimiento de tratamiento
   - GET/POST/PUT/DELETE /api/clinical-history/prescriptions - Prescripciones
   - GET/POST/PUT/DELETE /api/clinical-history/medical-orders - Órdenes médicas

  Endpoints de Administrador:
   - POST /admin/auth/login - Autenticación de administrador
   - GET /admin/auth/verify - Verificación de token
   - GET/POST/PUT/DELETE /admin/profesional - Gestión de profesionales
   - GET/POST/PUT/DELETE /admin/specialty - Gestión de especialidades
   - GET/POST/PUT/DELETE /admin/patient - Gestión de pacientes
   - GET /admin/stats - Estadísticas del sistema
   - GET/POST/PUT/DELETE /admin/specialist-requests - Solicitudes de especialistas
   - GET/POST/PUT/DELETE /admin/activity - Gestión de actividades

  Endpoints de Especialista:
   - POST /specialist/auth/login - Autenticación de especialista
   - POST /specialist/auth/register - Registro de especialista
   - GET/POST/PUT/DELETE /specialist/appointments - Gestión de citas
   - GET /specialist/dashboard - Panel de control
   - GET/POST/PUT /specialist/settings - Configuración de perfil
   - GET/POST/PUT/DELETE /specialist/calendar - Gestión de calendario

  4.2. Headers Requeridos
   - Content-Type: application/json para solicitudes que envían datos
   - Authorization: Bearer <token> para endpoints protegidos
   - CORS está configurado para permitir solicitudes desde http://localhost:5173 y otros orígenes permitidos

  5. Diseño y Experiencia de Usuario (UX/UI)

  5.1. Principios de Diseño
   - Minimalismo: Interfaz limpia y sin elementos innecesarios
   - Consistencia: Uso uniforme de colores, tipografía y componentes
   - Accesibilidad: Cumplimiento de estándares WCAG para usuarios con discapacidades
   - Usabilidad: Navegación intuitiva y fácil de entender

  5.2. Paleta de Colores
   - Primario: Azul (#3B82F6) para elementos interactivos
   - Secundario: Gris claro (#F3F4F6) para fondos secundarios
   - Éxito: Verde (#10B981) para confirmaciones y estados positivos
   - Advertencia: Ámbar (#F59E0B) para alertas y notificaciones
   - Error: Rojo (#EF4444) para mensajes de error e información crítica
   - Texto: Negro (#1F2937) para contenido principal, gris oscuro (#6B7280) para texto secundario

  5.3. Tipografía
   - Familia: Inter o sistema (San Francisco, Roboto, etc.)
   - Tamaños: Escalas tipográficas consistentes (h1: 2.5rem, h2: 2rem, h3: 1.5rem, body: 1rem, etc.)
   - Peso: Regular para contenido normal, Medium para énfasis, Bold para encabezados

  5.4. Componentes Principales
   - Navegación: Menú superior con logo e items de navegación
   - Sidebar: Menú lateral para usuarios con múltiples funcionalidades
   - Tarjetas: Presentación de información en bloques visuales claros
   - Formularios: Diseño limpio con validación en tiempo real
   - Tablas: Datos estructurados con posibilidad de filtrado y ordenamiento
   - Modal: Ventanas emergentes para acciones específicas
   - Notificaciones: Mensajes de éxito, error o advertencia

  6. Consideraciones Técnicas

  6.1. Seguridad
   - Almacenamiento seguro de tokens JWT (preferiblemente en memoria, no en localStorage)
   - Interceptores de Axios para incluir tokens en encabezados
   - Validación de datos en frontend y backend
   - Sanitización de entradas de usuario

  6.2. Manejo de Errores
   - Interfaz amigable para mostrar errores de validación
   - Manejo de errores de red con mensajes claros
   - Indicadores visuales para estados de carga

  6.3. Rendimiento
   - Lazy loading para componentes y rutas
   - Optimización de imágenes y recursos
   - Caching de solicitudes API donde sea apropiado
   - Uso de React.memo para componentes que no cambian frecuentemente

  6.4. Internacionalización
   - Soporte para múltiples idiomas (español como idioma principal)
   - Uso de bibliotecas como react-i18next para facilitar la traducción

  7. Flujos de Usuario

  7.1. Flujo para Pacientes
   1. Registro o inicio de sesión
   2. Navegación a sección de citas
   3. Selección de especialidad y especialista
   4. Elección de horario disponible
   5. Confirmación de la cita
   6. Seguimiento de citas y historia clínica

  7.2. Flujo para Especialistas
   1. Inicio de sesión como especialista
   2. Ver citas pendientes en el panel
   3. Confirmación o rechazo de citas
   4. Actualización de información personal y horarios
   5. Revisión de pacientes previos y documentos médicos

  7.3. Flujo para Administradores
   1. Inicio de sesión como administrador
   2. Evaluación de solicitudes de especialistas
   3. Gestión de especialidades y precios
   4. Supervisión de actividad del sistema

  8. Requisitos de Despliegue

  8.1. Entorno de Desarrollo
   - Node.js y npm/bun instalados
   - Configuración de variables de entorno
   - Proxy configurado para solicitudes al backend

  8.2. Configuración del Backend
   - Variable FRONTEND_URL configurada correctamente en el archivo .env
   - CORS configurado para permitir solicitudes desde el frontend
   - JWT_SECRET compatible entre frontend y backend

  8.3. Consideraciones de Producción
   - Optimización de bundles
   - Configuración de CDN para recursos estáticos
   - Implementación en servicios como Vercel, Netlify o AWS

  9. Pruebas y Calidad

  9.1. Pruebas Unitarias
   - Pruebas para componentes individuales
   - Pruebas para lógica de negocio en hooks y utilidades
   - Uso de Jest y React Testing Library

  9.2. Pruebas de Integración
   - Pruebas de flujo de usuario completo
   - Verificación de interacciones con la API
   - Mocking de servicios externos

  9.3. Pruebas de Interfaz
   - Validación de elementos visuales
   - Pruebas de accesibilidad
   - Comprobación de comportamiento responsivo

  10. Página de Inicio (Home/Landing Page)

  10.1. Objetivo
  La página de inicio debe servir como punto de entrada para todos los usuarios del sistema. Debe ser atractiva visualmente, informativa
  y permitir el acceso a las diferentes funcionalidades según el tipo de usuario.

  10.2. Elementos Principales
   - Encabezado: Logo de la institución, menú de navegación simple
   - Sección Hero: Breve descripción del servicio y beneficios para cada tipo de usuario
   - Características Principales: Tarjetas que muestren las funcionalidades clave del sistema
   - Sección de Inicio de Sesión/Registro: Formularios accesibles para diferentes tipos de usuarios
   - Pie de Página: Información de contacto, enlaces a redes sociales y términos de uso

  10.3. Funcionalidades de Inicio de Sesión
   - Selección de Rol: Antes del inicio de sesión, el usuario puede seleccionar si es paciente, especialista o administrador
   - Formulario de Inicio de Sesión: Campos de correo electrónico y contraseña
   - Enlaces de Recuperación: "¿Olvidó su contraseña?" con funcionalidad de recuperación
   - Registro de Nuevo Usuario: Enlace al formulario de registro para pacientes

  10.4. Tipos de Usuarios en la Home
   1. Pacientes:
      - Botón de "Iniciar Sesión como Paciente"
      - Botón de "Registrarse como Paciente"
      - Información sobre cómo agendar citas y acceder a historias clínicas

   2. Especialistas:
      - Botón de "Iniciar Sesión como Especialista"
      - Botón de "Solicitar Acceso como Especialista"
      - Información sobre cómo gestionar citas y pacientes

   3. Administradores:
      - Botón de "Iniciar Sesión como Administrador"
      - Acceso restringido con credenciales especiales

  10.5. Flujo de Autenticación
   - Ruta Pública: La página de inicio es accesible sin autenticación
   - Redirección Post-Login: Después del inicio de sesión exitoso, redirección al dashboard correspondiente
   - Verificación de Estado: Validación del estado de cuenta (verificada, activa, etc.)
   - Gestión de Token: Almacenamiento seguro del token JWT para solicitudes posteriores

  10.6. Consideraciones de Seguridad en la Home
   - Formulario Seguro: HTTPS obligatorio para envío de credenciales
   - Protección contra ataques: Implementación de medidas contra intentos de fuerza bruta
   - Validación de Inputs: Verificación de formato de correo electrónico y contraseña
   - Mensaje de Error Genérico: Evitar revelar información sobre la existencia de cuentas

  10.7. Diseño de la Home
   - Landing Page Minimalista: Colores institucionales, diseño limpio y profesional
   - Llamadas a la Acción: Botones prominentes para inicio de sesión y registro
   - Responsive Design: Experiencia óptima en todos los dispositivos
   - Accesibilidad: Cumplimiento de estándares WCAG para usuarios con discapacidades
