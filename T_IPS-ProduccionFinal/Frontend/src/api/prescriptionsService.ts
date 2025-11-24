import api from "./axios";
import { Prescription, CreatePrescriptionRequest } from "../types/services";

const ENDPOINT = "api/clinical-history/prescriptions";

const prescriptionService = {
  // Obtener recetas por historia clínica
  getPrescriptionsByHistory: async (medicalHistoryId: number): Promise<{ success: boolean; data: Prescription[] }> => {
    const { data } = await api.get(`${ENDPOINT}/history/${medicalHistoryId}`);
    return data; // { success, data }
  },

  // Crear nueva receta
  createPrescription: async (prescriptionData: CreatePrescriptionRequest): Promise<{ success: boolean; message: string; data: Prescription }> => {
    const { data } = await api.post(ENDPOINT, prescriptionData);
    return data; // { success, message, data }
  },

  // Actualizar receta
  updatePrescription: async (id: number, prescriptionData: Partial<CreatePrescriptionRequest>): Promise<{ success: boolean; data: Prescription }> => {
    const { data } = await api.put(`${ENDPOINT}/${id}`, prescriptionData);
    return data;
  },

  // Eliminar receta
  deletePrescription: async (id: number): Promise<{ success: boolean; message: string }> => {
    const { data } = await api.delete(`${ENDPOINT}/${id}`);
    return data;
  },
};

export default prescriptionService;
