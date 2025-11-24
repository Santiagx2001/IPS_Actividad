// Consultas Médicas componente
import { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Clock, Stethoscope, FileDown, Calendar } from 'lucide-react';
import axios from '../../../../api/axios';
import { useAuth } from '../../../../context/AuthContext';
import { MedicalHistory } from '../../../../types/services';

interface MedicalConsultationsProps {
  medicalHistory: MedicalHistory | null;
}

interface Consultation {
  id: number;
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
  medicalNote: string;
  vitalSigns: string;
  consultationMode: string;
  location: string;
  summary: string;
  pdfGenerated?: boolean;
  pdfUrl?: string;
}

interface FormDataState {
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
  medicalNote: string;
  vitalSigns: string;
  consultationMode: string;
  location: string;
  summary: string;
}

const MedicalConsultations: React.FC<MedicalConsultationsProps> = ({ medicalHistory }) => {
  const { token } = useAuth(); // Token del contexto de autenticación
  const [consultations, setConsultations] = useState<Consultation[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingConsultation, setEditingConsultation] = useState<Consultation | null>(null);
  const [formData, setFormData] = useState<FormDataState>({
    date: '',
    startTime: '',
    endTime: '',
    reason: '',
    medicalNote: '',
    vitalSigns: '',
    consultationMode: 'Videollamada',
    location: '',
    summary: ''
  });

  const loadConsultations = async () => {
    if (!medicalHistory || !medicalHistory.id) return;
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`/api/clinical-history/follow-up/consultations/history/${medicalHistory.id}`, { headers: { Authorization: `Bearer ${token}` } });
      // La respuesta de Axios tiene los datos en `response.data`. La API devuelve un objeto { success: true, data: [...] }.
      if (response.data && response.data.success) {
        // Formatear fechas para los inputs de tipo date y time
        const formattedConsultations = response.data.data.map((c: any) => ({
          ...c,
          date: new Date(c.startTime).toISOString().split('T')[0],
          startTime: new Date(c.startTime).toTimeString().slice(0, 5),
          endTime: new Date(c.endTime).toTimeString().slice(0, 5),
        }));
        setConsultations(formattedConsultations);
      } else {
        setError('No se pudieron cargar las consultas.');
      }
    } catch (err) {
      setError('Error al cargar las consultas. Intente de nuevo.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadConsultations();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [medicalHistory, token]);

  const resetForm = () => {
    setFormData({
      date: '',
      startTime: '',
      endTime: '',
      reason: '',
      medicalNote: '',
      vitalSigns: '',
      consultationMode: 'Videollamada',
      location: '',
      summary: ''
    });
  };

  const handleAdd = () => {
    resetForm();
    setEditingConsultation(null);
    setShowAddForm(true);
  };

  const handleEdit = (consultation: Consultation) => {
    setFormData({
      date: consultation.date,
      startTime: consultation.startTime,
      endTime: consultation.endTime,
      reason: consultation.reason,
      medicalNote: consultation.medicalNote,
      vitalSigns: consultation.vitalSigns,
      consultationMode: consultation.consultationMode,
      location: consultation.location,
      summary: consultation.summary
    });
    setEditingConsultation(consultation);
    setShowAddForm(true);
  };

  const handleSubmit = async () => {
    if (!medicalHistory || !medicalHistory.id || !formData.date || !formData.startTime || !formData.endTime || !formData.reason) {
      alert('Por favor complete los campos requeridos');
      return;
    }

    const payload = {
      ...formData,
      medicalHistoryId: medicalHistory.id,
      // Combinar fecha y hora para crear un objeto Date válido para el backend
      startTime: `${formData.date}T${formData.startTime}:00`,
      endTime: `${formData.date}T${formData.endTime}:00`,
    };

    try {
      if (editingConsultation) {
        // Actualizar consulta
        const response = await axios.put(`/api/clinical-history/follow-up/consultations/${editingConsultation.id}`, payload, { headers: { Authorization: `Bearer ${token}` } });
        if (response.data.success) {
          await loadConsultations(); // Recargar datos
          alert('Consulta actualizada exitosamente');
        }
      } else {
        // Crear nueva consulta
        const response = await axios.post('/api/clinical-history/follow-up/consultations', payload, { headers: { Authorization: `Bearer ${token}` } });
        if (response.data.success) {
          await loadConsultations(); // Recargar datos
          alert('Consulta creada exitosamente');
        }
      }
      setShowAddForm(false);
      resetForm();
      setEditingConsultation(null);
    } catch (err) {
      console.error('Error al guardar la consulta:', err);
      alert('Ocurrió un error al guardar la consulta.');
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('¿Está seguro de eliminar esta consulta?')) {
      try {
        const response = await axios.delete(`/api/clinical-history/follow-up/consultations/${id}`, { headers: { Authorization: `Bearer ${token}` } });
        if (response.data.success) {
          setConsultations(prev => prev.filter(consultation => consultation.id !== id));
          alert('Consulta eliminada exitosamente.');
        }
      } catch (err) {
        console.error('Error al eliminar la consulta:', err);
        alert('Ocurrió un error al eliminar la consulta.');
      }
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const generatePDF = (consultationId: number) => {
    // Simular generación de PDF
    // TODO: Implementar la lógica real de generación de PDF
    setConsultations(prev => prev.map(consultation =>
      consultation.id === consultationId
        ? { ...consultation, pdfGenerated: true, pdfUrl: `#pdf-${consultationId}` }
        : consultation
    ));
  };

  if (!medicalHistory || !medicalHistory.id) {
    return <div className="text-center p-4 text-gray-500">Seleccione un paciente para ver sus consultas.</div>;
  }

  if (loading) {
    return <div className="text-center p-4">Cargando consultas...</div>;
  }

  if (error) {
    return (
      <div className="text-center p-4 bg-red-100 border border-red-400 text-red-700 rounded">
        <p>{error}</p>
        <button onClick={loadConsultations} className="mt-2 bg-red-500 text-white px-3 py-1 rounded">
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Stethoscope className="h-5 w-5 mr-2 text-blue-600" />
          Consultas Médicas
        </h3>
        <button
          onClick={handleAdd}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm"
        >
          <Plus className="h-4 w-4" />
          <span>Agregar Consulta</span>
        </button>
      </div>

      {/* Lista de consultas pasadas */}
      <div className="bg-white rounded-lg border border-gray-200">
        <div className="px-4 py-3 border-b border-gray-200 bg-gray-50">
          <h4 className="text-sm font-medium text-gray-700">Historial de Consultas</h4>
        </div>

        <div className="divide-y divide-gray-200">
          {consultations.length === 0 ? (
            <p className="p-4 text-center text-gray-500">No hay consultas registradas.</p>
          ) : (
            consultations.map((consultation) => (
            <div key={consultation.id} className="p-4 hover:bg-gray-50 transition-colors">
              <div className="flex justify-between items-start mb-3">
                <div className="flex items-center space-x-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-blue-500" />
                    <span className="font-medium text-gray-900">{consultation.date}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4 text-gray-400" />
                    <span className="text-sm text-gray-600">
                      {consultation.startTime} - {consultation.endTime}
                    </span>
                  </div>
                  <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-xs">
                    {consultation.consultationMode}
                  </span>
                </div>

                <div className="flex items-center space-x-2">
                  {consultation.pdfGenerated ? (
                    <a
                      href={consultation.pdfUrl}
                      className="flex items-center space-x-1 text-green-600 hover:text-green-700 text-sm"
                    >
                      <FileDown className="h-4 w-4" />
                      <span>PDF</span>
                    </a>
                  ) : (
                    <button
                      onClick={() => generatePDF(consultation.id)}
                      className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm"
                    >
                      <FileDown className="h-4 w-4" />
                      <span>Generar PDF</span>
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(consultation)}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(consultation.id)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-600 mb-1">Motivo de consulta:</p>
                  <p className="text-gray-900">{consultation.reason}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Ubicación:</p>
                  <p className="text-gray-900">{consultation.location}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Signos vitales:</p>
                  <p className="text-gray-900">{consultation.vitalSigns}</p>
                </div>
                <div>
                  <p className="text-gray-600 mb-1">Resumen:</p>
                  <p className="text-gray-900">{consultation.summary}</p>
                </div>
              </div>

              {consultation.medicalNote && (
                <div className="mt-3 pt-3 border-t border-gray-200">
                  <p className="text-gray-600 mb-1">Nota médica:</p>
                  <p className="text-gray-900 text-sm">{consultation.medicalNote}</p>
                </div>
              )}
            </div>
          ))
          )}
        </div>
      </div>

      {/* Modal/Form para agregar/editar */}
      {showAddForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                {editingConsultation ? 'Editar Consulta' : 'Nueva Consulta'}
              </h3>
              <button
                onClick={() => setShowAddForm(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Fecha de consulta
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => handleInputChange('date', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hora inicio
                    </label>
                    <input
                      type="time"
                      value={formData.startTime}
                      onChange={(e) => handleInputChange('startTime', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Hora fin
                    </label>
                    <input
                      type="time"
                      value={formData.endTime}
                      onChange={(e) => handleInputChange('endTime', e.target.value)}
                      className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      required
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Motivo de consulta
                </label>
                <textarea
                  value={formData.reason}
                  onChange={(e) => handleInputChange('reason', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={2}
                  required
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Modalidad
                  </label>
                  <select
                    value={formData.consultationMode}
                    onChange={(e) => handleInputChange('consultationMode', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="Videollamada">Videollamada</option>
                    <option value="Presencial">Presencial</option>
                    <option value="Telefónica">Telefónica</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Ubicación
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => handleInputChange('location', e.target.value)}
                    className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Colombia, Clínica, etc."
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Signos vitales
                </label>
                <input
                  type="text"
                  value={formData.vitalSigns}
                  onChange={(e) => handleInputChange('vitalSigns', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="PA: 120/80, FC: 72, T: 36.5°C"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nota médica
                </label>
                <textarea
                  value={formData.medicalNote}
                  onChange={(e) => handleInputChange('medicalNote', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={3}
                  placeholder="Observaciones médicas detalladas..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Resumen
                </label>
                <textarea
                  value={formData.summary}
                  onChange={(e) => handleInputChange('summary', e.target.value)}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  rows={2}
                  placeholder="Resumen breve de la consulta..."
                />
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddForm(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {editingConsultation ? 'Actualizar' : 'Guardar'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MedicalConsultations;
