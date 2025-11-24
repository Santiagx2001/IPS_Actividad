import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Calendar, Clock, MapPin, User, CreditCard, Check } from 'lucide-react';
import axios from '../../../api/axios';
import { useAuth } from '../../../context/AuthContext';
import Barral from '../profile/Barral';

interface Specialist {
  id: number;
  name: string;
  specialty: string;
  price: number;
  rating: number;
}

const NewAppointment: React.FC = () => {
  const [specialists, setSpecialists] = useState<Specialist[]>([]);
  const [selectedSpecialist, setSelectedSpecialist] = useState<number | null>(null);
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [selectedTime, setSelectedTime] = useState<string>('');
  const [timeSlots, setTimeSlots] = useState<string[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [step, setStep] = useState<number>(1); // 1: Especialidad, 2: Fecha/Hora, 3: Confirmación
  const [paymentMethod, setPaymentMethod] = useState<string>('card');
  const { token } = useAuth();
  const navigate = useNavigate();

  // Fetch available specialists
  useEffect(() => {
    const fetchSpecialists = async () => {
      try {
        const response = await axios.get('/api/specialists/available');
        setSpecialists(response.data.specialists || []);
        setLoading(false);
      } catch (err: any) {
        console.error('Error al cargar especialistas:', err);
        setError('Error al cargar los especialistas disponibles');
        setLoading(false);
      }
    };

    if (token) {
      fetchSpecialists();
    } else {
      setLoading(false);
      setError('Debe iniciar sesión para agendar una cita');
    }
  }, [token]);

  // Generate available time slots for selected date
  useEffect(() => {
    if (selectedDate) {
      // Generate time slots from 9am to 5pm in 30-minute intervals
      const slots = [];
      const startHour = 9;
      const endHour = 17;
      
      for (let hour = startHour; hour < endHour; hour++) {
        slots.push(`${hour.toString().padStart(2, '0')}:00`);
        slots.push(`${hour.toString().padStart(2, '0')}:30`);
      }
      
      setTimeSlots(slots);
    } else {
      setTimeSlots([]);
    }
  }, [selectedDate]);

  const handleConfirmAppointment = async () => {
    if (!selectedSpecialist || !selectedDate || !selectedTime) {
      setError('Por favor selecciona un especialista, fecha y hora');
      return;
    }

    try {
      // Enviar solicitud de nueva cita al backend
      const response = await axios.post('/api/appointments/create', {
        specialistId: selectedSpecialist,
        date: selectedDate,
        time: selectedTime,
        paymentMethod: paymentMethod
      }, {
        headers: {
          Authorization: `Bearer ${token}`,
        }
      });

      setStep(3); // Cambiar al paso de confirmación
      console.log('Cita creada exitosamente:', response.data);
    } catch (err: any) {
      console.error('Error al crear la cita:', err);
      setError(err.response?.data?.message || 'Error al crear la cita');
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-800">Debe iniciar sesión para agendar una cita</h2>
          <button 
            onClick={() => navigate('/login')}
            className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          >
            Iniciar sesión
          </button>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Cargando especialistas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Barral />
      <div className="ml-64 p-6">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Agendar Nueva Cita</h1>
          <p className="text-gray-600 mb-8">Selecciona un especialista y programa tu cita médica</p>

          {/* Progress indicator */}
          <div className="flex items-center mb-10">
            <div className={`flex items-center ${step >= 1 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                1
              </div>
              <span className="font-medium">Especialista</span>
            </div>
            
            <div className="flex-1 h-px bg-gray-300 mx-4"></div>
            
            <div className={`flex items-center ${step >= 2 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                2
              </div>
              <span className="font-medium">Fecha y Hora</span>
            </div>
            
            <div className="flex-1 h-px bg-gray-300 mx-4"></div>
            
            <div className={`flex items-center ${step >= 3 ? 'text-blue-600' : 'text-gray-400'}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-2 ${step >= 3 ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>
                3
              </div>
              <span className="font-medium">Confirmación</span>
            </div>
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
              {error}
            </div>
          )}

          {/* Step 1: Select Specialist */}
          {step === 1 && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Selecciona un Especialista</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {specialists.map((specialist) => (
                  <div 
                    key={specialist.id}
                    className={`border-2 rounded-lg p-4 cursor-pointer transition-all ${
                      selectedSpecialist === specialist.id 
                        ? 'border-blue-500 bg-blue-50' 
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                    onClick={() => setSelectedSpecialist(specialist.id)}
                  >
                    <div className="flex items-start">
                      <div className="bg-gray-200 border-2 border-dashed rounded-xl w-16 h-16" />
                      <div className="ml-4 flex-1">
                        <h3 className="font-semibold text-gray-900">{specialist.name}</h3>
                        <p className="text-gray-600 text-sm">{specialist.specialty}</p>
                        <div className="flex items-center mt-2">
                          <span className="text-yellow-500">★</span>
                          <span className="text-gray-600 text-sm ml-1">{specialist.rating}</span>
                          <span className="text-gray-400 text-sm mx-2">•</span>
                          <span className="font-medium text-gray-800">${specialist.price.toLocaleString('es-CO')} COP</span>
                        </div>
                      </div>
                      {selectedSpecialist === specialist.id && (
                        <div className="bg-blue-500 rounded-full p-1">
                          <Check className="text-white w-4 h-4" />
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
              
              {selectedSpecialist && (
                <div className="mt-8 flex justify-end">
                  <button
                    onClick={() => setStep(2)}
                    className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    Continuar
                    <span className="ml-2">→</span>
                  </button>
                </div>
              )}
            </div>
          )}

          {/* Step 2: Select Date and Time */}
          {step === 2 && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-6">Selecciona Fecha y Hora</h2>
              
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Calendar */}
                <div>
                  <h3 className="font-medium text-gray-700 mb-4 flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    Selecciona una Fecha
                  </h3>
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    min={new Date().toISOString().split('T')[0]} // Fecha mínima: hoy
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
                
                {/* Time Slots */}
                <div>
                  <h3 className="font-medium text-gray-700 mb-4 flex items-center">
                    <Clock className="w-4 h-4 mr-2" />
                    Selecciona una Hora
                  </h3>
                  {selectedDate ? (
                    <div className="grid grid-cols-3 gap-3">
                      {timeSlots.map((time, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedTime(time)}
                          className={`py-2 px-3 rounded-lg border text-center ${
                            selectedTime === time
                              ? 'bg-blue-600 text-white border-blue-600'
                              : 'border-gray-300 hover:bg-gray-50'
                          }`}
                        >
                          {time}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 italic">Selecciona una fecha para ver los horarios disponibles</p>
                  )}
                </div>
              </div>
              
              <div className="mt-8 flex justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="bg-gray-200 text-gray-800 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  ← Volver
                </button>
                
                <button
                  onClick={() => setStep(3)}
                  disabled={!selectedDate || !selectedTime}
                  className={`px-6 py-3 rounded-lg transition-colors flex items-center ${
                    selectedDate && selectedTime
                      ? 'bg-green-600 text-white hover:bg-green-700'
                      : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                  }`}
                >
                  Confirmar Cita
                  <span className="ml-2">→</span>
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Confirmation and Payment */}
          {step === 3 && (
            <div className="bg-white rounded-xl shadow-md p-6">
              <div className="text-center py-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 mb-2">¡Cita Agendada Exitosamente!</h2>
                <p className="text-gray-600 mb-8">Tu cita ha sido registrada en nuestro sistema</p>
                
                {/* Appointment details */}
                <div className="max-w-md mx-auto bg-gray-50 rounded-lg p-6 text-left mb-8">
                  <div className="flex items-center mb-4">
                    <User className="w-5 h-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">Especialista</p>
                      <p className="font-medium">
                        {specialists.find(s => s.id === selectedSpecialist)?.name || 'Especialista no encontrado'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <Calendar className="w-5 h-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">Fecha</p>
                      <p className="font-medium">
                        {selectedDate ? new Date(selectedDate).toLocaleDateString('es-ES', {
                          weekday: 'long',
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        }) : 'No seleccionada'}
                      </p>
                    </div>
                  </div>
                  
                  <div className="flex items-center mb-4">
                    <Clock className="w-5 h-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">Hora</p>
                      <p className="font-medium">{selectedTime || 'No seleccionada'}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center">
                    <MapPin className="w-5 h-5 text-gray-500 mr-3" />
                    <div>
                      <p className="text-sm text-gray-500">Modalidad</p>
                      <p className="font-medium">Consulta Virtual</p>
                    </div>
                  </div>
                </div>
                
                <button
                  onClick={() => navigate('/user/appointments')}
                  className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Ver Mis Citas
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NewAppointment;