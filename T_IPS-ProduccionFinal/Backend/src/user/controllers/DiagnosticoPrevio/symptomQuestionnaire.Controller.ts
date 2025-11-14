import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

// Funciones auxiliares
const calculateUrgency = (formData: any) => {
  const { symptoms, vitals, medicalHistory } = formData;
  let urgencyScore = 0;
  let urgencyLevel = 'BAJA';
  let color = 'success'; // success, warning, emergency
  let recommendations: string[] = [];

  // Lógica de puntuación (puedes ajustarla según tus criterios)
  if (symptoms.additionalSymptoms.includes('Dolor en el pecho') ||
    symptoms.additionalSymptoms.includes('Dificultad respiratoria')) {
    urgencyScore += 30;
  }
  if (symptoms.intensity === 'Severo') urgencyScore += 20;
  else if (symptoms.intensity === 'Moderado') urgencyScore += 10;

  if (vitals.temperature && parseFloat(vitals.temperature) > 38.5) {
    urgencyScore += 15;
  }

  if (medicalHistory.chronicConditions.includes('Diabetes') ||
    medicalHistory.chronicConditions.includes('Enfermedad cardíaca')) {
    urgencyScore += 10;
  }

  // Determinar nivel de urgencia y recomendaciones
  if (urgencyScore >= 30) {
    urgencyLevel = 'ALTA';
    color = 'emergency';
    recommendations.push('🚨 Acudir inmediatamente a emergencias.');
    recommendations.push('No conducir, llamar a una ambulancia si es necesario.');
  } else if (urgencyScore >= 15) {
    urgencyLevel = 'MEDIA';
    color = 'warning';
    recommendations.push('⚠️ Consultar con un médico dentro de las próximas 24 horas.');
    recommendations.push('Monitorear los síntomas de cerca.');
  } else {
    urgencyLevel = 'BAJA';
    color = 'success';
    recommendations.push('✅ Cuidados en casa y seguimiento son suficientes por ahora.');
    recommendations.push('Contactar a un médico si los síntomas empeoran o no mejoran.');
  }

  // Recomendaciones generales
  recommendations.push('Mantener una hidratación adecuada.');
  recommendations.push('Descansar y evitar actividad física intensa.');

  if (symptoms.additionalSymptoms.includes('Fiebre')) {
    recommendations.push('Puede tomar paracetamol o ibuprofeno para la fiebre, según las indicaciones.');
  }

  return { urgencyLevel, color, recommendations, score: urgencyScore };
};

export const processSymptomQuestionnaire = async (req: Request, res: Response) => {
  // Asumimos que el ID del usuario está en req.userId gracias al middleware validateToken
  const userId = (req as any).userId; 
  const formData = req.body; 

  try {
    // 1. Buscar al paciente en la base de datos usando el userId del token.
    const patient = await prisma.patient.findFirst({
      where: { User_idUser: userId },
      include: { 
        pac_data: true,
        User: {
          include: {
            credential_users: true
          }
        }
      }
    });

    if (!patient) {
      return res.status(404).json({ message: "Paciente no encontrado" });
    }

    // 2. Calcular la urgencia y obtener recomendaciones desde el backend
    const result = calculateUrgency(formData);

    // 3. Guardar el resultado del cuestionario en el historial médico del paciente
    const medicalHistoryEntry = await prisma.medicalHistory.create({
      data: {
        // Conectar con el paciente encontrado
        patient_idPaciente: patient.id,
        patient_pac_data_idpac_data: patient.pac_data_idpac_data,
        patient_User_idUser: patient.User_idUser,
        patient_User_credential_users_idcred: patient.User.credential_users_idcredential_users,
        patient_User_rol_idrol: patient.User_rol_idrol,
        // Creamos la fecha, le restamos 5 horas y la convertimos a formato UTC (ISO string)
        createdAt: new Date(new Date().setHours(new Date().getHours() - 5)).toISOString(),
        description: JSON.stringify(formData), // Guardamos el formulario completo como JSON
        recommendations: result.recommendations.join(', ') // Guardamos las recomendaciones como texto
      }
    });

    // 4. Devolver el resultado al frontend
    res.status(200).json({
      ...result,
      requiresImmediate: result.urgencyLevel === 'ALTA',
      historyId: medicalHistoryEntry.id // Devolvemos el ID del nuevo registro de historial
    });

  } catch (error) {
    console.error("Error al procesar el cuestionario de síntomas:", error);
    res.status(500).json({
      message: "Error al procesar el cuestionario de síntomas",
      error: error instanceof Error ? error.message : String(error)
    });
  }
};