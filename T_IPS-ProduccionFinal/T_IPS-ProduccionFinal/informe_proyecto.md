# Informe de Avance del Proyecto: T_IPS

Este documento detalla la estructura, tecnologías y el progreso reciente del proyecto `T_IPS`.

---

## 1. Resumen del Proyecto

El proyecto `T_IPS` es una aplicación web completa, diseñada para la gestión de información médica. La estructura del código está dividida en dos módulos principales:

- **`back`**: El servicio de backend que maneja la lógica de negocio, la base de datos y la seguridad.
- **`front`**: La interfaz de usuario que interactúa con los usuarios finales, permitiéndoles gestionar citas, historias clínicas y otros datos relevantes.

La aplicación parece estar enfocada en funcionalidades como el registro de usuarios, la gestión de citas médicas y la visualización de historias clínicas.

---

## 2. Módulo Backend (`back`)

El backend es un API RESTful construido sobre Node.js y Express, utilizando TypeScript para un desarrollo más robusto y seguro.

### Tecnologías Principales

- **Runtime**: Node.js (con el entorno de ejecución Bun).
- **Framework**: Express.js.
- **Lenguaje**: TypeScript.
- **ORM (Object-Relational Mapping)**: Prisma, para una interacción segura y eficiente con la base de datos.
- **Autenticación**: JSON Web Tokens (JWT) y `bcrypt` para el hashing de contraseñas.
- **Validación**: Zod, para validar los datos de entrada al API.
- **Otros**: `nodemailer` para el envío de correos (probablemente para la verificación de cuentas), `cors` para la gestión de permisos de acceso entre dominios.

### Funcionalidades Derivadas

- Gestión de usuarios (registro, inicio de sesión).
- Endpoints seguros para la manipulación de datos sensibles.
- Lógica para la verificación de cuentas por correo electrónico.
- Gestión de roles y permisos.

---

## 3. Módulo Frontend (`front`)

El frontend es una aplicación de una sola página (SPA) moderna y reactiva.

### Tecnologías Principales

- **Framework**: React.
- **Herramienta de Construcción**: Vite, para un desarrollo y compilación ultrarrápidos.
- **Enrutamiento**: React Router DOM.
- **Cliente HTTP**: Axios, para la comunicación con el backend.
- **Diseño y UI**: Combinación de Tailwind CSS para utilidades rápidas y Material-UI (MUI) para componentes de UI complejos.
- **Visualización de Datos**: Recharts, para la creación de gráficos y analíticas.
- **Generación de PDF**: `jspdf` y `html2pdf.js`, lo que sugiere que la aplicación puede exportar informes o documentos (como historias clínicas) a formato PDF.
- **Iconografía**: `lucide-react`, `iconsax-react` y `react-icons`.

### Funcionalidades Derivadas

- Formularios de registro e inicio de sesión.
- Paneles de control (dashboards) con gráficos y estadísticas.
- Gestión y visualización de citas médicas.
- Interfaz para la consulta y posible edición de historias clínicas.
- Capacidad de exportar información a PDF.

---

## 4. Avance Reciente del Proyecto (Según Historial de Commits)

El análisis del historial de commits revela una actividad de desarrollo constante y colaborativa. Los avances más significativos de las últimas semanas incluyen:

- **Fusión de Ramas**: Se observa una integración activa de código entre diferentes desarrolladores y ramas (`Parte-de-Michael-Terminada`, `admin`, `vis-front`), lo que indica un buen flujo de trabajo en equipo.
- **Implementación de Verificación de Email**: Se ha añadido una funcionalidad completa para que los usuarios verifiquen su cuenta a través de un token enviado por correo. Esto es crucial para la seguridad y legitimidad de los usuarios.
- **Mejoras en Citas Médicas**: Se han realizado correcciones importantes en el formato de fechas y horas de las citas, asegurando que la información se muestre correctamente.
- **Refactorización de Componentes Clave**: Componentes como `ClinicalHistory` y `GeneralData` han sido optimizados para un mejor manejo del estado y de los errores, lo que se traduce en una aplicación más estable.
- **Ajustes en el Registro de Usuarios**: Se ha trabajado en los formularios de registro y en la lógica del backend para corregir errores en la asignación de roles y asegurar que los datos del usuario sean consistentes.
