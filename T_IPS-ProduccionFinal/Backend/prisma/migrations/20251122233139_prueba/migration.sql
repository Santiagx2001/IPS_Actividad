-- CreateEnum
CREATE TYPE "public"."SpecialtyStatus" AS ENUM ('Activo', 'Inactivo');

-- CreateEnum
CREATE TYPE "public"."UserStatus" AS ENUM ('Activo', 'Inactivo', 'Pendiente');

-- CreateEnum
CREATE TYPE "public"."Sex" AS ENUM ('Masculino', 'Femenino', 'Otro');

-- CreateEnum
CREATE TYPE "public"."BloodType" AS ENUM ('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-');

-- CreateEnum
CREATE TYPE "public"."Gender" AS ENUM ('Masculino', 'Femenino', 'Otro');

-- CreateEnum
CREATE TYPE "public"."Language" AS ENUM ('Español', 'Inglés', 'Francés', 'Alemán', 'Portugués');

-- CreateEnum
CREATE TYPE "public"."DocumentType" AS ENUM ('CC', 'TI', 'CE', 'PPT', 'RC', 'PAS');

-- CreateEnum
CREATE TYPE "public"."Eps" AS ENUM ('Sura', 'Sanitas', 'Compensar', 'Famisanar', 'SaludTotal', 'NuevaEps', 'Coosalud', 'MutualSer', 'Otra', 'Ninguna');

-- CreateEnum
CREATE TYPE "public"."stateAppointment" AS ENUM ('Pendiente', 'Confirmada', 'Cancelada', 'Completada', 'EnCurso', 'Reagendada');

-- CreateTable
CREATE TABLE "public"."admin" (
    "idadmin" SERIAL NOT NULL,
    "username" VARCHAR(45) NOT NULL,
    "password" VARCHAR(100) NOT NULL,

    CONSTRAINT "admin_pkey" PRIMARY KEY ("idadmin")
);

-- CreateTable
CREATE TABLE "public"."credential_users" (
    "idcredential_users" SERIAL NOT NULL,
    "document" INTEGER NOT NULL,
    "email" VARCHAR(100) NOT NULL,
    "password" VARCHAR(100) NOT NULL,
    "emailVerified" BOOLEAN NOT NULL DEFAULT false,
    "verificationCode" VARCHAR(6),
    "verificationToken" VARCHAR(255),
    "codeExpiresAt" TIMESTAMP(3),
    "tokenExpiresAt" TIMESTAMP(3),

    CONSTRAINT "credential_users_pkey" PRIMARY KEY ("idcredential_users")
);

-- CreateTable
CREATE TABLE "public"."rol" (
    "idrol" SERIAL NOT NULL,
    "rol_name" VARCHAR(45) NOT NULL,

    CONSTRAINT "rol_pkey" PRIMARY KEY ("idrol")
);

-- CreateTable
CREATE TABLE "public"."user" (
    "idUser" SERIAL NOT NULL,
    "firstname" VARCHAR(45) NOT NULL,
    "second_firstname" VARCHAR(45),
    "lastname" VARCHAR(45) NOT NULL,
    "second_lastname" VARCHAR(45),
    "birthdate" TIMESTAMP(3) NOT NULL,
    "gender" "public"."Gender" NOT NULL,
    "sex" "public"."Sex" NOT NULL,
    "language" "public"."Language" NOT NULL,
    "document_type" "public"."DocumentType" NOT NULL,
    "phone" VARCHAR(20) NOT NULL DEFAULT '0000000000',
    "credential_users_idcredential_users" INTEGER NOT NULL,
    "rol_idrol" INTEGER NOT NULL DEFAULT 1,
    "status" "public"."UserStatus" NOT NULL DEFAULT 'Pendiente',
    "joinDate" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_pkey" PRIMARY KEY ("idUser")
);

-- CreateTable
CREATE TABLE "public"."pac_data" (
    "idpac_data" SERIAL NOT NULL,
    "medical_history" BYTEA NOT NULL,
    "Direction" VARCHAR(100) NOT NULL,
    "bloodType" "public"."BloodType",
    "allergies" TEXT,
    "emergency_contact" VARCHAR(100),
    "eps_type" "public"."Eps" NOT NULL DEFAULT 'Ninguna',
    "profession" VARCHAR(45),
    "ethnicgroup" VARCHAR(45),

    CONSTRAINT "pac_data_pkey" PRIMARY KEY ("idpac_data")
);

-- CreateTable
CREATE TABLE "public"."paciente" (
    "idpaciente" SERIAL NOT NULL,
    "pac_data_idpac_data" INTEGER NOT NULL,
    "User_idUser" INTEGER NOT NULL,
    "User_credential_users_idcredential_users" INTEGER NOT NULL,
    "User_rol_idrol" INTEGER NOT NULL,

    CONSTRAINT "paciente_pkey" PRIMARY KEY ("idpaciente")
);

-- CreateTable
CREATE TABLE "public"."spec_data" (
    "idspec_data" SERIAL NOT NULL,
    "biography" TEXT NOT NULL,
    "picture" BYTEA NOT NULL,
    "CV" BYTEA NOT NULL,
    "exp_lab" VARCHAR(45) NOT NULL,
    "educational_certificates" BYTEA NOT NULL,
    "degrees" BYTEA NOT NULL,
    "working_experience" VARCHAR(45) NOT NULL,
    "consultations" INTEGER NOT NULL DEFAULT 0,
    "joinDate" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "workStartSchedule" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "workEndSchedule" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "spec_data_pkey" PRIMARY KEY ("idspec_data")
);

-- CreateTable
CREATE TABLE "public"."especialista" (
    "idEspecialista" SERIAL NOT NULL,
    "spec_data_idspec_data" INTEGER NOT NULL,
    "User_idUser" INTEGER NOT NULL,
    "User_credential_users_idcredential_users" INTEGER NOT NULL,
    "User_rol_idrol" INTEGER NOT NULL,
    "Status" "public"."UserStatus"[],

    CONSTRAINT "especialista_pkey" PRIMARY KEY ("idEspecialista","spec_data_idspec_data","User_idUser","User_credential_users_idcredential_users","User_rol_idrol")
);

-- CreateTable
CREATE TABLE "public"."specialty" (
    "idspecialty" SERIAL NOT NULL,
    "name" VARCHAR(45) NOT NULL,
    "status" "public"."SpecialtyStatus" NOT NULL DEFAULT 'Inactivo',
    "price" INTEGER NOT NULL DEFAULT 0,
    "service" VARCHAR(45) NOT NULL,
    "duration" INTEGER NOT NULL DEFAULT 30,
    "joinDate" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "specialty_pkey" PRIMARY KEY ("idspecialty")
);

-- CreateTable
CREATE TABLE "public"."especialista_has_specialty" (
    "Specialist_idEspecialista" INTEGER NOT NULL,
    "Specialist_spec_data_idspec_data" INTEGER NOT NULL,
    "Specialist_User_idUser" INTEGER NOT NULL,
    "Specialist_User_credential_users_idcredential_users" INTEGER NOT NULL,
    "Specialist_User_rol_idrol" INTEGER NOT NULL,
    "specialty_idspecialty" INTEGER NOT NULL,

    CONSTRAINT "especialista_has_specialty_pkey" PRIMARY KEY ("Specialist_idEspecialista","Specialist_spec_data_idspec_data","Specialist_User_idUser","Specialist_User_credential_users_idcredential_users","Specialist_User_rol_idrol","specialty_idspecialty")
);

-- CreateTable
CREATE TABLE "public"."request" (
    "idrequest" SERIAL NOT NULL,
    "Specialist_idEspecialista" INTEGER NOT NULL,
    "Specialist_spec_data_idspec_data" INTEGER NOT NULL,
    "Specialist_User_idUser" INTEGER NOT NULL,
    "Specialist_User_credential_users_idcredential_users" INTEGER NOT NULL,
    "Specialist_User_rol_idrol" INTEGER NOT NULL,

    CONSTRAINT "request_pkey" PRIMARY KEY ("idrequest","Specialist_idEspecialista","Specialist_spec_data_idspec_data","Specialist_User_idUser","Specialist_User_credential_users_idcredential_users","Specialist_User_rol_idrol")
);

-- CreateTable
CREATE TABLE "public"."appointments" (
    "idappointments" SERIAL NOT NULL,
    "state" "public"."stateAppointment" NOT NULL DEFAULT 'Pendiente',
    "appoint_specialtyId" INTEGER NOT NULL,
    "Paciente_idPaciente" INTEGER NOT NULL,
    "Paciente_pac_data_idpac_data" INTEGER NOT NULL,
    "Paciente_User_idUser" INTEGER NOT NULL,
    "Paciente_User_credential_users_idcredential_users" INTEGER NOT NULL,
    "Paciente_User_rol_idrol" INTEGER NOT NULL,
    "Specialist_idEspecialista" INTEGER NOT NULL,
    "Specialist_spec_data_idspec_data" INTEGER NOT NULL,
    "Specialist_User_idUser" INTEGER NOT NULL,
    "Specialist_User_credential_users_idcredential_users" INTEGER NOT NULL,
    "Specialist_User_rol_idrol" INTEGER NOT NULL,
    "appoint_init" TIMESTAMP NOT NULL,
    "appoint_finish" TIMESTAMP NOT NULL,
    "linkZoom" VARCHAR(100),

    CONSTRAINT "appointments_pkey" PRIMARY KEY ("idappointments")
);

-- CreateTable
CREATE TABLE "public"."user_review" (
    "iduser_review" SERIAL NOT NULL,
    "appointmentId" INTEGER,
    "reviewer_id" INTEGER NOT NULL,
    "reviewer_cred_id" INTEGER NOT NULL,
    "reviewer_rol_id" INTEGER NOT NULL,
    "reviewed_id" INTEGER NOT NULL,
    "reviewed_cred_id" INTEGER NOT NULL,
    "reviewed_rol_id" INTEGER NOT NULL,
    "rating" DOUBLE PRECISION NOT NULL,
    "comment" TEXT,
    "createdAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "user_review_pkey" PRIMARY KEY ("iduser_review")
);

-- CreateTable
CREATE TABLE "public"."specialist_request" (
    "id" SERIAL NOT NULL,
    "userId" INTEGER NOT NULL,
    "biography" TEXT,
    "picture" BYTEA,
    "specialty" TEXT,
    "price" DOUBLE PRECISION NOT NULL,
    "graduationYear" INTEGER NOT NULL,
    "workExperience" TEXT,
    "language" "public"."Language" NOT NULL,
    "education" TEXT,
    "skills" TEXT,
    "references" TEXT,
    "certificates" BYTEA,
    "documentInfo" TEXT,
    "personalInfo" TEXT,
    "personalRefs" TEXT,
    "status" "public"."UserStatus" NOT NULL DEFAULT 'Pendiente',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "specialist_request_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."historia_medica" (
    "idhistoria_medica" SERIAL NOT NULL,
    "patient_idPaciente" INTEGER NOT NULL,
    "patient_pac_data_idpac_data" INTEGER NOT NULL,
    "patient_User_idUser" INTEGER NOT NULL,
    "patient_User_credential_users_idcred" INTEGER NOT NULL,
    "patient_User_rol_idrol" INTEGER NOT NULL,
    "type" VARCHAR(50) NOT NULL DEFAULT 'SYMPTOM_QUESTIONNAIRE',
    "description" VARCHAR(1000) NOT NULL,
    "createdAt" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "recommendations" VARCHAR(255) NOT NULL,
    "email" VARCHAR(100),
    "emergency_contact" VARCHAR(100),
    "contact_phone" VARCHAR(20),

    CONSTRAINT "historia_medica_pkey" PRIMARY KEY ("idhistoria_medica")
);

-- CreateTable
CREATE TABLE "public"."consulta_medica" (
    "idconsulta_medica" SERIAL NOT NULL,
    "medicalHistoryId" INTEGER NOT NULL,
    "specialistId" INTEGER,
    "startTime" TIMESTAMP(6) NOT NULL,
    "endTime" TIMESTAMP(6) NOT NULL,
    "reason" TEXT NOT NULL,
    "medicalNote" TEXT NOT NULL,
    "vitalSigns" TEXT,
    "consultationMode" VARCHAR(45) NOT NULL,
    "location" VARCHAR(100) NOT NULL,
    "summary" TEXT,

    CONSTRAINT "consulta_medica_pkey" PRIMARY KEY ("idconsulta_medica")
);

-- CreateTable
CREATE TABLE "public"."diagnostico" (
    "iddiagnostico" SERIAL NOT NULL,
    "medicalHistoryId" INTEGER NOT NULL,
    "cie10Code" VARCHAR(20) NOT NULL,
    "symptomDesc" TEXT NOT NULL,
    "duration" VARCHAR(45) NOT NULL,
    "evolution" TEXT NOT NULL,
    "diagnosisType" VARCHAR(20) NOT NULL,
    "isPrincipal" BOOLEAN NOT NULL DEFAULT false,
    "diagnosisDate" TIMESTAMP(6) NOT NULL,
    "impressionCie10" VARCHAR(20),
    "impressionDiagnosis" TEXT,
    "impressionObservations" TEXT,

    CONSTRAINT "diagnostico_pkey" PRIMARY KEY ("iddiagnostico")
);

-- CreateTable
CREATE TABLE "public"."antecedente_medico" (
    "idantecedente" SERIAL NOT NULL,
    "medicalHistoryId" INTEGER NOT NULL,
    "type" VARCHAR(45) NOT NULL,
    "description" TEXT NOT NULL,

    CONSTRAINT "antecedente_medico_pkey" PRIMARY KEY ("idantecedente")
);

-- CreateTable
CREATE TABLE "public"."archivo_diagnostico" (
    "idarchivo_diagnostico" SERIAL NOT NULL,
    "medicalHistoryId" INTEGER NOT NULL,
    "fileName" VARCHAR(255) NOT NULL,
    "fileType" VARCHAR(255) NOT NULL,
    "file" BYTEA NOT NULL,
    "studyDate" TIMESTAMP(6) NOT NULL,
    "specialty" VARCHAR(45) NOT NULL,
    "status" VARCHAR(20) NOT NULL,

    CONSTRAINT "archivo_diagnostico_pkey" PRIMARY KEY ("idarchivo_diagnostico")
);

-- CreateTable
CREATE TABLE "public"."receta" (
    "idreceta" SERIAL NOT NULL,
    "medicalHistoryId" INTEGER NOT NULL,
    "medicine" VARCHAR(100) NOT NULL,
    "dosage" VARCHAR(100) NOT NULL,
    "frequency" VARCHAR(100) NOT NULL,
    "duration" VARCHAR(100) NOT NULL,
    "indications" TEXT NOT NULL,
    "issuedAt" TIMESTAMP(6) NOT NULL,
    "sentBy" VARCHAR(20) NOT NULL,

    CONSTRAINT "receta_pkey" PRIMARY KEY ("idreceta")
);

-- CreateTable
CREATE TABLE "public"."consentimiento" (
    "idconsentimiento" SERIAL NOT NULL,
    "patient_idPaciente" INTEGER NOT NULL,
    "patient_pac_data_idpac_data" INTEGER NOT NULL,
    "patient_User_idUser" INTEGER NOT NULL,
    "patient_User_credential_users_idcred" INTEGER NOT NULL,
    "patient_User_rol_idrol" INTEGER NOT NULL,
    "especialidad_id" INTEGER NOT NULL,
    "fecha_firma" DATE NOT NULL,
    "firmado_por" VARCHAR(255) NOT NULL,
    "relacion_con_paciente" VARCHAR(100) NOT NULL,
    "documento_identidad" VARCHAR(50) NOT NULL,
    "consentimiento_texto" TEXT NOT NULL,
    "firmado" BOOLEAN NOT NULL,
    "firma_digital" BYTEA,
    "observaciones" TEXT,
    "fecha_creacion" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "fecha_actualizacion" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "consentimiento_pkey" PRIMARY KEY ("idconsentimiento")
);

-- CreateTable
CREATE TABLE "public"."factura" (
    "idfactura" SERIAL NOT NULL,
    "appointmentId" INTEGER NOT NULL,
    "patient_idPaciente" INTEGER NOT NULL,
    "patient_pac_data_idpac_data" INTEGER NOT NULL,
    "patient_User_idUser" INTEGER NOT NULL,
    "patient_User_credential_users_idcred" INTEGER NOT NULL,
    "patient_User_rol_idrol" INTEGER NOT NULL,
    "amount" DOUBLE PRECISION NOT NULL,
    "paymentMethod" VARCHAR(45) NOT NULL,
    "paymentStatus" VARCHAR(45) NOT NULL DEFAULT 'pendiente',
    "issuedDate" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "paidDate" TIMESTAMP(3),
    "created_at" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "factura_pkey" PRIMARY KEY ("idfactura")
);

-- CreateTable
CREATE TABLE "public"."comprobante_cita" (
    "idcomprobante" SERIAL NOT NULL,
    "appointmentId" INTEGER,
    "patient_idPaciente" INTEGER NOT NULL,
    "patient_pac_data_idpac_data" INTEGER NOT NULL,
    "patient_User_idUser" INTEGER NOT NULL,
    "patient_User_credential_users_idcred" INTEGER NOT NULL,
    "patient_User_rol_idrol" INTEGER NOT NULL,
    "issuedAt" TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "receiptUrl" VARCHAR(255) NOT NULL,
    "notes" TEXT,

    CONSTRAINT "comprobante_cita_pkey" PRIMARY KEY ("idcomprobante")
);

-- CreateTable
CREATE TABLE "public"."orden_medica" (
    "idorden_medica" SERIAL NOT NULL,
    "appointmentId" INTEGER NOT NULL,
    "specialist_idEspecialista" INTEGER NOT NULL,
    "specialist_spec_data_idspec_data" INTEGER NOT NULL,
    "specialist_User_idUser" INTEGER NOT NULL,
    "specialist_User_credential_users_idcred" INTEGER NOT NULL,
    "specialist_User_rol_idrol" INTEGER NOT NULL,
    "patient_idPaciente" INTEGER NOT NULL,
    "patient_pac_data_idpac_data" INTEGER NOT NULL,
    "patient_User_idUser" INTEGER NOT NULL,
    "patient_User_credential_users_idcred" INTEGER NOT NULL,
    "patient_User_rol_idrol" INTEGER NOT NULL,
    "issuedAt" TIMESTAMP(6) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "description" TEXT NOT NULL,
    "instructions" TEXT,
    "status" "public"."UserStatus" NOT NULL DEFAULT 'Pendiente',

    CONSTRAINT "orden_medica_pkey" PRIMARY KEY ("idorden_medica")
);

-- CreateTable
CREATE TABLE "public"."calendar_events" (
    "id" SERIAL NOT NULL,
    "title" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "date" DATE NOT NULL,
    "time" VARCHAR(10) NOT NULL,
    "color" VARCHAR(7) NOT NULL DEFAULT '#3B82F6',
    "type" VARCHAR(50) NOT NULL DEFAULT 'personal',
    "userId" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(0) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(0) NOT NULL,

    CONSTRAINT "calendar_events_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_username_key" ON "public"."admin"("username");

-- CreateIndex
CREATE UNIQUE INDEX "credential_users_document_key" ON "public"."credential_users"("document");

-- CreateIndex
CREATE UNIQUE INDEX "credential_users_email_key" ON "public"."credential_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "rol_rol_name_key" ON "public"."rol"("rol_name");

-- CreateIndex
CREATE UNIQUE INDEX "user_idUser_credential_users_idcredential_users_rol_idrol_key" ON "public"."user"("idUser", "credential_users_idcredential_users", "rol_idrol");

-- CreateIndex
CREATE UNIQUE INDEX "paciente_idpaciente_pac_data_idpac_data_User_idUser_User_cr_key" ON "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol");

-- CreateIndex
CREATE UNIQUE INDEX "especialista_idEspecialista_key" ON "public"."especialista"("idEspecialista");

-- CreateIndex
CREATE UNIQUE INDEX "specialty_name_key" ON "public"."specialty"("name");

-- CreateIndex
CREATE UNIQUE INDEX "user_review_appointmentId_key" ON "public"."user_review"("appointmentId");

-- AddForeignKey
ALTER TABLE "public"."user" ADD CONSTRAINT "user_credential_users_idcredential_users_fkey" FOREIGN KEY ("credential_users_idcredential_users") REFERENCES "public"."credential_users"("idcredential_users") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."user" ADD CONSTRAINT "user_rol_idrol_fkey" FOREIGN KEY ("rol_idrol") REFERENCES "public"."rol"("idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."paciente" ADD CONSTRAINT "paciente_User_idUser_User_credential_users_idcredential_us_fkey" FOREIGN KEY ("User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") REFERENCES "public"."user"("idUser", "credential_users_idcredential_users", "rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."paciente" ADD CONSTRAINT "paciente_pac_data_idpac_data_fkey" FOREIGN KEY ("pac_data_idpac_data") REFERENCES "public"."pac_data"("idpac_data") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."especialista" ADD CONSTRAINT "especialista_User_idUser_User_credential_users_idcredentia_fkey" FOREIGN KEY ("User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") REFERENCES "public"."user"("idUser", "credential_users_idcredential_users", "rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."especialista" ADD CONSTRAINT "especialista_spec_data_idspec_data_fkey" FOREIGN KEY ("spec_data_idspec_data") REFERENCES "public"."spec_data"("idspec_data") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."especialista_has_specialty" ADD CONSTRAINT "especialista_has_specialty_Specialist_idEspecialista_Speci_fkey" FOREIGN KEY ("Specialist_idEspecialista", "Specialist_spec_data_idspec_data", "Specialist_User_idUser", "Specialist_User_credential_users_idcredential_users", "Specialist_User_rol_idrol") REFERENCES "public"."especialista"("idEspecialista", "spec_data_idspec_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."especialista_has_specialty" ADD CONSTRAINT "especialista_has_specialty_specialty_idspecialty_fkey" FOREIGN KEY ("specialty_idspecialty") REFERENCES "public"."specialty"("idspecialty") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."request" ADD CONSTRAINT "request_Specialist_idEspecialista_Specialist_spec_data_ids_fkey" FOREIGN KEY ("Specialist_idEspecialista", "Specialist_spec_data_idspec_data", "Specialist_User_idUser", "Specialist_User_credential_users_idcredential_users", "Specialist_User_rol_idrol") REFERENCES "public"."especialista"("idEspecialista", "spec_data_idspec_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."appointments" ADD CONSTRAINT "appointments_Paciente_idPaciente_Paciente_pac_data_idpac_d_fkey" FOREIGN KEY ("Paciente_idPaciente", "Paciente_pac_data_idpac_data", "Paciente_User_idUser", "Paciente_User_credential_users_idcredential_users", "Paciente_User_rol_idrol") REFERENCES "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."appointments" ADD CONSTRAINT "appointments_Specialist_idEspecialista_Specialist_spec_dat_fkey" FOREIGN KEY ("Specialist_idEspecialista", "Specialist_spec_data_idspec_data", "Specialist_User_idUser", "Specialist_User_credential_users_idcredential_users", "Specialist_User_rol_idrol") REFERENCES "public"."especialista"("idEspecialista", "spec_data_idspec_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."appointments" ADD CONSTRAINT "appointments_appoint_specialtyId_fkey" FOREIGN KEY ("appoint_specialtyId") REFERENCES "public"."specialty"("idspecialty") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."user_review" ADD CONSTRAINT "user_review_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES "public"."appointments"("idappointments") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."user_review" ADD CONSTRAINT "user_review_reviewer_id_reviewer_cred_id_reviewer_rol_id_fkey" FOREIGN KEY ("reviewer_id", "reviewer_cred_id", "reviewer_rol_id") REFERENCES "public"."user"("idUser", "credential_users_idcredential_users", "rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."user_review" ADD CONSTRAINT "user_review_reviewed_id_reviewed_cred_id_reviewed_rol_id_fkey" FOREIGN KEY ("reviewed_id", "reviewed_cred_id", "reviewed_rol_id") REFERENCES "public"."user"("idUser", "credential_users_idcredential_users", "rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."specialist_request" ADD CONSTRAINT "specialist_request_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user"("idUser") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."historia_medica" ADD CONSTRAINT "historia_medica_patient_idPaciente_patient_pac_data_idpac__fkey" FOREIGN KEY ("patient_idPaciente", "patient_pac_data_idpac_data", "patient_User_idUser", "patient_User_credential_users_idcred", "patient_User_rol_idrol") REFERENCES "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consulta_medica" ADD CONSTRAINT "consulta_medica_medicalHistoryId_fkey" FOREIGN KEY ("medicalHistoryId") REFERENCES "public"."historia_medica"("idhistoria_medica") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consulta_medica" ADD CONSTRAINT "consulta_medica_specialistId_fkey" FOREIGN KEY ("specialistId") REFERENCES "public"."especialista"("idEspecialista") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."diagnostico" ADD CONSTRAINT "diagnostico_medicalHistoryId_fkey" FOREIGN KEY ("medicalHistoryId") REFERENCES "public"."historia_medica"("idhistoria_medica") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."antecedente_medico" ADD CONSTRAINT "antecedente_medico_medicalHistoryId_fkey" FOREIGN KEY ("medicalHistoryId") REFERENCES "public"."historia_medica"("idhistoria_medica") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."archivo_diagnostico" ADD CONSTRAINT "archivo_diagnostico_medicalHistoryId_fkey" FOREIGN KEY ("medicalHistoryId") REFERENCES "public"."historia_medica"("idhistoria_medica") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."receta" ADD CONSTRAINT "receta_medicalHistoryId_fkey" FOREIGN KEY ("medicalHistoryId") REFERENCES "public"."historia_medica"("idhistoria_medica") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consentimiento" ADD CONSTRAINT "consentimiento_especialidad_id_fkey" FOREIGN KEY ("especialidad_id") REFERENCES "public"."specialty"("idspecialty") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."consentimiento" ADD CONSTRAINT "consentimiento_patient_idPaciente_patient_pac_data_idpac_d_fkey" FOREIGN KEY ("patient_idPaciente", "patient_pac_data_idpac_data", "patient_User_idUser", "patient_User_credential_users_idcred", "patient_User_rol_idrol") REFERENCES "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."factura" ADD CONSTRAINT "factura_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES "public"."appointments"("idappointments") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."factura" ADD CONSTRAINT "factura_patient_idPaciente_patient_pac_data_idpac_data_pat_fkey" FOREIGN KEY ("patient_idPaciente", "patient_pac_data_idpac_data", "patient_User_idUser", "patient_User_credential_users_idcred", "patient_User_rol_idrol") REFERENCES "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."comprobante_cita" ADD CONSTRAINT "comprobante_cita_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES "public"."appointments"("idappointments") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."comprobante_cita" ADD CONSTRAINT "comprobante_cita_patient_idPaciente_patient_pac_data_idpac_fkey" FOREIGN KEY ("patient_idPaciente", "patient_pac_data_idpac_data", "patient_User_idUser", "patient_User_credential_users_idcred", "patient_User_rol_idrol") REFERENCES "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."orden_medica" ADD CONSTRAINT "orden_medica_appointmentId_fkey" FOREIGN KEY ("appointmentId") REFERENCES "public"."appointments"("idappointments") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."orden_medica" ADD CONSTRAINT "orden_medica_patient_idPaciente_patient_pac_data_idpac_dat_fkey" FOREIGN KEY ("patient_idPaciente", "patient_pac_data_idpac_data", "patient_User_idUser", "patient_User_credential_users_idcred", "patient_User_rol_idrol") REFERENCES "public"."paciente"("idpaciente", "pac_data_idpac_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."orden_medica" ADD CONSTRAINT "orden_medica_specialist_idEspecialista_specialist_spec_dat_fkey" FOREIGN KEY ("specialist_idEspecialista", "specialist_spec_data_idspec_data", "specialist_User_idUser", "specialist_User_credential_users_idcred", "specialist_User_rol_idrol") REFERENCES "public"."especialista"("idEspecialista", "spec_data_idspec_data", "User_idUser", "User_credential_users_idcredential_users", "User_rol_idrol") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."calendar_events" ADD CONSTRAINT "calendar_events_userId_fkey" FOREIGN KEY ("userId") REFERENCES "public"."user"("idUser") ON DELETE RESTRICT ON UPDATE CASCADE;
