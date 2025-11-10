import api from "./axios";

const ENDPOINT = "api/clinical-history/prescriptions";

const prescriptionService = {
  // Obtener recetas por historia clínica
  getPrescriptionsByHistory: async (medicalHistoryId) => {
    const { data } = await api.get(`${ENDPOINT}/history/${medicalHistoryId}`);
    return data; // { success, data }
  },

  // Crear nueva receta
  createPrescription: async (prescriptionData) => {
    const { data } = await api.post(ENDPOINT, prescriptionData);
    return data; // { success, message, data }
  },

  // Actualizar receta
  updatePrescription: async (id, prescriptionData) => {
    const { data } = await api.put(`${ENDPOINT}/${id}`, prescriptionData);
    return data;
  },

  // Eliminar receta
  deletePrescription: async (id) => {
    const { data } = await api.delete(`${ENDPOINT}/${id}`);
    return data;
  },
};

export default prescriptionService;
