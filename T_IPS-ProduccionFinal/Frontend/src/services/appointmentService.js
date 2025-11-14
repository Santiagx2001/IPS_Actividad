import useAuthenticatedApi from "../hooks/useAuthenticatedApi";
import axios from "../api/axios";
const BASE_URL = '/api/User'; // Estandarizar a la ruta base del usuario
console.log('BASE_URL en appointmentService:', BASE_URL);
export const useAppointmentService = () => {
  const { get, post, put } = useAuthenticatedApi();

  const createAppointment = async (appointmentData) => {
    try {
      console.log(`/api/User/scheduleAppointment`, appointmentData)
      const response = await axios.post(`/api/User/scheduleAppointment`, appointmentData);
      return response;
    } catch (error) {
      console.error('Error en appointmentService.createAppointment:', error);
      throw error;
    }
  };

  const getAppointments = async (params = {}) => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await axios.get(`/api/User/appointments${queryString ? `?${queryString}` : ''}`);
      return response;
    } catch (error) {
      console.error('Error en appointmentService.getAppointments:', error);
      throw error;
    }
  };

  const updateAppointment = async (id, updates) => {
    try {
      const response = await axios.put(`/api/User/appointments/${id}`, updates);
      return response;
    } catch (error) {
      console.error('Error en appointmentService.updateAppointment:', error);
      throw error;
    }
  };

  const cancelAppointment = async (id, reason) => {
    try {
      // Usando PUT ya que es una actualización del estado de la cita
      const response = await axios.put(`/api/User/appointments/${id}/cancel`, { reason });
      return response;
    } catch (error) {
      console.error('Error en appointmentService.cancelAppointment:', error);
      throw error;
    }
  };

  return {
    createAppointment,
    getAppointments,
    updateAppointment,
    cancelAppointment,
  };
};

export default useAppointmentService;
