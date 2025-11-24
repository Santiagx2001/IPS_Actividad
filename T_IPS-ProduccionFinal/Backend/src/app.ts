import express from "express";
import cors from "cors";
import dotenv from 'dotenv';

// Importacion de rutas de verificación de email
import emailVerificationRoutes from "./user/routes/emailVerification.routes";

// Importaciondes rutas de User
import userRoutes from "./user/routes/user.routes";
import clinicalHistoryRoutes from "./user/presentation/routes/clinicalHistory";
import doctorAppointmentRoutes from "./user/routes/doctorAppointment.routes";
import QuestionnaireRoutes from "./user/routes/Questionnaire.routes";

// Importaciones de rutas de administrador
import adminProfRoutes from "./admin/routes/profesional.routes";
import adminSpecialRoutes from "./admin/routes/specialty.routes";
import adminPatientRoutes from "./admin/routes/patient.routes";
import adminStatsRoutes from "./admin/routes/stats.routes";
import adminAuthRoutes from "./admin/routes/auth.routes";

import specialistCalendar from './specialist/presentation/routes/specialistCalendar.routes';
import getAllSpecialties from "./admin/specialties/presentation/routes/specialties.routes";
import specialistRequestRoutes from "./admin/routes/specialistRequest.routes";
import activityRoutes from "./admin/routes/activity.routes";

// Importaciones de rutas de especialista
import specialistRequest from "./specialist/presentation/routes/specialistRequest.routes";
import specialistSettings from "./specialist/presentation/routes/specialistSettings.routes";
import specialistAppointments from './specialist/presentation/routes/specialistAppointments.routes';
import specialistDashboard from './specialist/presentation/routes/specialisttDashboard.routes';
import specialistAuthRoutes from "./specialist/presentation/routes/specialistAuth.routes";

import { errorHandler } from "./shared/middleware/errorHandler";


const app = express();

// Configuración de CORS para desarrollo y producción
const allowedOrigins = [
  "http://localhost",
  "http://localhost:80",
  "http://localhost:5173",
  "http://localhost:3000", // Common React dev server port
  "http://localhost:3001", // Alternative React dev server port
  "http://frontend",
  "http://frontend:80",
  "http://telemedicinaips.s3-website-us-east-1.amazonaws.com",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Permitir requests sin origin (como Postman, curl, etc.)
    if (!origin) return callback(null, true);

    if (process.env.NODE_ENV === 'development' || allowedOrigins.includes(origin)) {
      callback(null, true);
    } else {
      console.warn(`⚠️ CORS: Origen no permitido: ${origin}`);
      callback(new Error(`No permitido por CORS: ${origin}`));
    }
  },
  methods: ["GET","POST","PUT","DELETE","OPTIONS"],
  allowedHeaders: ["Content-Type","Authorization"],
  credentials: true
}));

app.use(express.json({limit:'10mb'}));
dotenv.config();

// *Rutas de verificación de email
app.use("/api", emailVerificationRoutes);

// *Rutas de usuario
app.use("/api", userRoutes); // /api/register, /api/login, /api/request-specialist
app.use("/api/clinical-history", clinicalHistoryRoutes); // Rutas de Historia Clínica
app.use("/api/doctor-appointment", doctorAppointmentRoutes); // Rutas de Citas Médicas
app.use("/api/questionnaire", QuestionnaireRoutes); // Rutas de Cuestionario de Síntomas

// *Rutas de administración
app.use("/admin/auth", adminAuthRoutes);
app.use("/admin/profesional", adminProfRoutes);
app.use("/admin/specialty", adminSpecialRoutes);
app.use("/admin/patient", adminPatientRoutes);
app.use("/admin/stats", adminStatsRoutes);
app.use("/admin/test", getAllSpecialties);
app.use("/admin/specialist-requests", specialistRequestRoutes);
app.use("/admin/activity", activityRoutes);


//*Rutas de especialista
app.use("/specialist", specialistRequest);
app.use("/specialist/settings", specialistSettings);
app.use("/specialist/appointments",specialistAppointments);
app.use("/specialist/dashboard", specialistDashboard);
app.use("/specialist/calendar", specialistCalendar);
app.use("/specialist/auth", specialistAuthRoutes);

//*Use del manejo de errores
app.use(errorHandler)

export default app;
