import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

interface AnamnesisRequestBody {
    consultReason: string;
    cie10Code: string;
    symptoms: string;
    duration: string;
    evolution: string;
    diagnosisDate: string;
    medicalHistoryId: number;
    specialistId?: number;
    appointmentId?: number;
    // Nuevos campos de formData
    heartRate?: string;
    respiratoryRate?: string;
    systolicBP?: string;
    diastolicBP?: string;
    meanBP?: string;
    oxygenSaturation?: string;
    temperature?: string;
    weight?: string;
    height?: string;
    bmi?: string;
    bodySurface?: string;
    findings?: string;
    analysisAndPlan?: string;
    diagnosis?: string;
    procedureCode?: string;
    service?: string;
    specialty?: string;
    quantity?: string;
    procedureObservations?: string;
    impressionCie10?: string;
    impressionDiagnosis?: string;
    impressionObservations?: string;
    isPrincipal?: boolean;
}

export const createAnamnesisAndDiagnosis = async (req: Request, res: Response) => {
    const {
        consultReason,
        cie10Code,
        symptoms,
        duration,
        evolution,
        diagnosisDate,
        medicalHistoryId,
        specialistId,
        heartRate,
        respiratoryRate,
        systolicBP,
        diastolicBP,
        meanBP,
        oxygenSaturation,
        temperature,
        weight,
        height,
        bmi,
        bodySurface,
        findings,
        analysisAndPlan,
        impressionCie10,
        impressionDiagnosis,
        impressionObservations,
        isPrincipal
    }: AnamnesisRequestBody = req.body;

    if (!consultReason || !cie10Code || !symptoms || !duration || !evolution || !diagnosisDate || !medicalHistoryId) {
        return res.status(400).json({
            success: false,
            message: "Todos los campos básicos son requeridos, incluyendo el ID del historial médico."
        });
    }

    try {
        // Verificar que el historial médico existe
        const medicalHistory = await prisma.medicalHistory.findUnique({
            where: { id: medicalHistoryId },
        });

        if (!medicalHistory) {
            return res.status(404).json({
                success: false,
                message: `No se encontró el historial médico con ID ${medicalHistoryId}.`
            });
        }

        // Preparar objeto de signos vitales (se guarda como JSON string)
        const vitalSigns = {
            heartRate,
            respiratoryRate,
            systolicBP,
            diastolicBP,
            meanBP,
            oxygenSaturation,
            temperature,
            weight,
            height,
            bmi,
            bodySurface
        };

        // Ajustar hora a UTC-5 (Colombia/Perú)
        const now = new Date();
        const offsetMs = 5 * 60 * 60 * 1000; // 5 horas en milisegundos
        const localDate = new Date(now.getTime() - offsetMs);

        // Iniciar transacción
        const [newConsultation, newDiagnosis] = await prisma.$transaction([
            prisma.medicalConsultation.create({
                data: {
                    medicalHistoryId,
                    specialistId: specialistId || null,
                    startTime: localDate,
                    endTime: localDate,
                    reason: consultReason,
                    medicalNote: findings || 'Anamnesis inicial registrada.',
                    vitalSigns: JSON.stringify(vitalSigns), // aquí se guardan los signos vitales
                    consultationMode: 'Virtual',
                    location: 'Plataforma T-IPS',
                    summary: analysisAndPlan || null,
                }
            }),
            prisma.diagnosis.create({
                data: {
                    medicalHistoryId,
                    cie10Code,
                    symptomDesc: symptoms,
                    duration,
                    evolution,
                    diagnosisType: 'Presuntivo',
                    isPrincipal: isPrincipal ?? true,
                    diagnosisDate: new Date(diagnosisDate),
                    // Campos de impresión diagnóstica
                    impressionCie10: impressionCie10 || null,
                    impressionDiagnosis: impressionDiagnosis || null,
                    impressionObservations: impressionObservations || null,
                }
            })
        ]);

        res.status(201).json({
            success: true,
            message: 'Anamnesis y diagnóstico creados exitosamente.',
            data: {
                consultation: newConsultation,
                diagnosis: newDiagnosis
            }
        });

    } catch (error) {
        console.error("Error al crear anamnesis y diagnóstico:", error);
        res.status(500).json({
            success: false,
            message: "Ocurrió un error en el servidor al procesar la solicitud.",
            error: error instanceof Error ? error.message : String(error)
        });
    }
};

export default createAnamnesisAndDiagnosis;
