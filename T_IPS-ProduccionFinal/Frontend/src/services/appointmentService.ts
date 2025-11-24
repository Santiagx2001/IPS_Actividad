import axios from "../api/axios";
import { Appointment, CreateAppointmentRequest, UpdateAppointmentRequest } from "../types/services";

const APPOINTMENT_BASE_URL = '/api/User';

export const useAppointmentService = () => {
  const createAppointment = async (appointmentData: CreateAppointmentRequest): Promise<{data: Appointment}> => {
    try {
      console.log(`${APPOINTMENT_BASE_URL}/scheduleAppointment`, appointmentData);
      const response = await axios.post(`${APPOINTMENT_BASE_URL}/scheduleAppointment`, appointmentData);
      return response;
    } catch (error) {
      console.error('Error en appointmentService.createAppointment:', error);
      throw error;
    }
  };

  const getAppointments = async (params: Record<string, any> = {}): Promise<{data: Appointment[]}> => {
    try {
      const queryString = new URLSearchParams(params).toString();
      const response = await axios.get(`${APPOINTMENT_BASE_URL}/appointments${queryString ? `?${queryString}` : ''}`);
      return response;
    } catch (error) {
      console.error('Error en appointmentService.getAppointments:', error);
      throw error;
    }
  };

  const updateAppointment = async (id: number, updates: UpdateAppointmentRequest): Promise<{data: Appointment}> => {
    try {
      const response = await axios.put(`${APPOINTMENT_BASE_URL}/appointments/${id}`, updates);
      return response;
    } catch (error) {
      console.error('Error en appointmentService.updateAppointment:', error);
      throw error;
    }
  };

  const cancelAppointment = async (id: number, reason?: string): Promise<{data: Appointment}> => {
    try {
      // Usando PUT ya que es una actualización del estado de la cita
      const response = await axios.put(`${APPOINTMENT_BASE_URL}/appointments/${id}/cancel`, { reason });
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
