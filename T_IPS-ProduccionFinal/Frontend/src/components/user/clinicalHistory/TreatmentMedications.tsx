import { useCallback, useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle,
  Plus,
  Save,
  X,
  Pill,
  Edit2,
  Trash2,
  Calendar,
} from "lucide-react";
import prescriptionService from "../../../api/prescriptionsService";
import { MedicalHistory, Prescription, CreatePrescriptionRequest } from "../../../types/services";

interface ExtendedMedicalHistory extends MedicalHistory {
  Patient?: {
    User: {
      firstname: string;
      lastname: string;
      document_type: string;
      sex: string;
      birthdate: string;
      credential_users?: {
        document: string | number;
      };
    };
    pac_data?: {
      contract: string;
    };
  };
}

interface TreatmentMedicationsProps {
  medicalHistory: ExtendedMedicalHistory | null;
}

// Extend Prescription to include optional fields that might be returned but not in the main type
interface ExtendedPrescription extends Prescription {
  sentBy?: string;
}

interface FormDataState {
  medication: string;
  dosage: string;
  frequency: string;
  duration: string;
  instructions: string;
  issuedAt: string;
  sentBy: string;
}

const TreatmentMedications: React.FC<TreatmentMedicationsProps> = ({ medicalHistory }) => {
  const [recetas, setRecetas] = useState<ExtendedPrescription[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notification, setNotification] = useState({
    show: false,
    message: "",
    type: "",
  });
  console.log("Medical History ID in TreatmentMedications:", medicalHistory);
  console.log("Patient Info: ", medicalHistory?.Patient?.User);
  const [formData, setFormData] = useState<FormDataState>({
    medication: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
    issuedAt: "",
    sentBy: "",
  });

  // Información del paciente por defecto
  const defaultPatientInfo = {
    name: "JUAN MANUEL PÉREZ RODRÍGUEZ",
    identification: "CC 1098765432",
    sex: "Masculino",
    age: "40 Años",
    contract: "10-7724020-1-1",
    clinicalHistory: "1058099135",
  };

  const currentPatient = medicalHistory?.Patient?.User
    ? {
        name: `${medicalHistory.Patient.User.firstname} ${medicalHistory.Patient.User.lastname}`,
        identification: `${medicalHistory.Patient.User.document_type} ${medicalHistory.Patient.User.credential_users?.document}`,
        sex: medicalHistory.Patient.User.sex || "N/A",
        age: medicalHistory.Patient.User.birthdate
          ? `${
              new Date().getFullYear() -
              new Date(medicalHistory.Patient.User.birthdate).getFullYear()
            } años`
          : "N/A",
        contract: medicalHistory.Patient.pac_data?.contract || "N/A",
        clinicalHistory: medicalHistory.id.toString() || "N/A",
      }
    : defaultPatientInfo;

  const loadPrescriptions = useCallback(async () => {
    if (!medicalHistory?.id) return;
    try {
      setLoading(true);
      setError(null);
      const response = await prescriptionService.getPrescriptionsByHistory(
        medicalHistory.id
      );

      if (response.success) {
        setRecetas(response.data as ExtendedPrescription[]);
      } else {
        setError("Error al cargar las recetas médicas");
      }
    } catch (err: any) {
      setError(err.message || "Error desconocido");
      console.error("Error loading prescriptions:", err);
    } finally {
      setLoading(false);
    }
  }, [medicalHistory]);

  // Cargar recetas al montar el componente
  useEffect(() => {
    loadPrescriptions();
  }, [loadPrescriptions]);

  const showNotification = (message: string, type = "success") => {
    setNotification({ show: true, message, type });
    setTimeout(() => {
      setNotification({ show: false, message: "", type: "" });
    }, 4000);
  };

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleAdd = () => {
    setIsEditing(true);
    setEditingId(null);
    setFormData({
      medication: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      issuedAt: new Date().toISOString().split("T")[0],
      sentBy: "",
    });
  };

  const handleEdit = (receta: ExtendedPrescription) => {
    setIsEditing(true);
    setEditingId(receta.id);
    setFormData({
      medication: receta.medication || "",
      dosage: receta.dosage || "",
      frequency: receta.frequency || "",
      duration: receta.duration || "",
      instructions: receta.instructions || "",
      issuedAt: receta.issuedAt
        ? new Date(receta.issuedAt).toISOString().split("T")[0]
        : "",
      sentBy: receta.sentBy || "",
    });
  };

  const handleSave = async () => {
    if (!medicalHistory?.id) return;
    if (!formData.medication || !formData.dosage) {
      showNotification(
        "Por favor complete los campos obligatorios (Medicamento y Dosificación)",
        "error"
      );
      return;
    }

    try {
      setSaving(true);

      // We use 'any' here because the service expects CreatePrescriptionRequest which requires consultationId,
      // but we are sending medicalHistoryId. We assume the backend handles this.
      const prescriptionData: any = {
        ...formData,
        medicalHistoryId: medicalHistory.id,
        issuedAt: formData.issuedAt
          ? new Date(formData.issuedAt).toISOString()
          : new Date().toISOString(),
      };

      //! Prueba prescription DATA
      console.log("Prescription data: ", prescriptionData)

      let response;
      if (editingId) {
        response = await prescriptionService.updatePrescription(
          editingId,
          prescriptionData
        );
      } else {
        response = await prescriptionService.createPrescription(
          prescriptionData
        );
      }

      if (response.success) {
        showNotification(
          editingId
            ? "Receta actualizada exitosamente"
            : "Receta creada exitosamente"
        );
        setIsEditing(false);
        setEditingId(null);
        await loadPrescriptions();
      }
    } catch (err: any) {
      showNotification(err.message || "Error al guardar", "error");
      console.error("Error saving prescription:", err);
    } finally {
      setSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setEditingId(null);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("¿Está seguro de eliminar esta receta médica?")) {
      return;
    }

    try {
      setLoading(true);
      const response = await prescriptionService.deletePrescription(id);

      if (response.success) {
        showNotification("Receta eliminada exitosamente");
        await loadPrescriptions();
      }
    } catch (err: any) {
      showNotification(err.message || "Error al eliminar", "error");
      console.error("Error deleting prescription:", err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "";
    const date = new Date(dateString);
    return (
      date.toLocaleDateString("es-CO", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
      }) +
      ", " +
      date.toLocaleTimeString("es-CO", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      })
    );
  };

  // Mostrar loading inicial
  if (loading && recetas.length === 0) {
    return (
      <div className="max-w-6xl mx-auto p-6">
        <div className="flex items-center justify-center p-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2">Cargando recetas médicas...</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      {/* Notificación */}
      {notification.show && (
        <div
          className={`fixed top-4 right-4 z-50 p-4 rounded-md shadow-lg ${
            notification.type === "error"
              ? "bg-red-50 border border-red-200"
              : "bg-green-50 border border-green-200"
          }`}
        >
          <div className="flex items-center">
            {notification.type === "error" ? (
              <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            ) : (
              <CheckCircle className="h-5 w-5 text-green-600 mr-2" />
            )}
            <span
              className={
                notification.type === "error"
                  ? "text-red-800"
                  : "text-green-800"
              }
            >
              {notification.message}
            </span>
          </div>
        </div>
      )}

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-md p-4">
          <div className="flex items-center">
            <AlertCircle className="h-5 w-5 text-red-600 mr-2" />
            <span className="text-red-800">{error}</span>
            <button
              onClick={loadPrescriptions}
              className="ml-4 text-red-600 hover:text-red-800 underline"
            >
              Reintentar
            </button>
          </div>
        </div>
      )}

      <div className="flex justify-end mb-6">
        <button
          onClick={handleAdd}
          disabled={loading}
          className="flex items-center space-x-2 px-4 py-2 bg-[#00102D] text-white rounded hover:bg-[#003366] transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Plus className="h-4 w-4" />
          <span>Agregar medicamento</span>
        </button>
      </div>

      {/* formulario */}
      {isEditing && (
        <div className="bg-[#E6EEFF] p-6 rounded-lg">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Medicamento *
              </label>
              <input
                type="text"
                value={formData.medication}
                onChange={(e) => handleInputChange("medication", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm"
                placeholder="Nombre y presentación del medicamento"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Dosificación *
              </label>
              <input
                type="text"
                value={formData.dosage}
                onChange={(e) => handleInputChange("dosage", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm"
                placeholder="Dosis por toma"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Frecuencia
              </label>
              <input
                type="text"
                value={formData.frequency}
                onChange={(e) => handleInputChange("frequency", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm"
                placeholder="Cada cuánto tiempo"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Duración
              </label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => handleInputChange("duration", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm"
                placeholder="Por cuánto tiempo"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Médico que prescribe
              </label>
              <input
                type="text"
                value={formData.sentBy}
                onChange={(e) => handleInputChange("sentBy", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm"
                placeholder="Nombre del médico"
                disabled={saving}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Fecha de Emisión
              </label>
              <input
                type="date"
                value={formData.issuedAt}
                onChange={(e) => handleInputChange("issuedAt", e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm"
                disabled={saving}
              />
            </div>

            <div className="md:col-span-3">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Indicaciones y Observaciones
              </label>
              <textarea
                value={formData.instructions}
                onChange={(e) =>
                  handleInputChange("instructions", e.target.value)
                }
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded focus:outline-none focus:border-[#002F86] text-sm resize-none"
                placeholder="Observaciones especiales para la administración del medicamento..."
                disabled={saving}
              />
            </div>
          </div>

          <div className="flex justify-end space-x-3">
            <button
              onClick={handleCancel}
              disabled={saving}
              className="flex items-center space-x-2 px-4 py-2 text-gray-600 border border-gray-300 rounded hover:bg-gray-50 transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <X className="h-4 w-4" />
              <span>Cancelar</span>
            </button>
            <button
              onClick={handleSave}
              disabled={saving}
              className="flex items-center space-x-2 px-4 py-2 bg-[#00102D] text-white rounded hover:bg-[#003366] transition-colors text-sm disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
              ) : (
                <Save className="h-4 w-4" />
              )}
              <span>{saving ? "Guardando..." : "Guardar"}</span>
            </button>
          </div>
        </div>
      )}

      {/* lista recetas existentes */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="bg-gray-100 px-4 py-3 border-b border-gray-200">
          <h3 className="font-medium text-gray-900 flex items-center space-x-2">
            <Pill className="h-5 w-5 text-[#002F86]" />
            <span>Recetas Registradas ({recetas.length})</span>
            {loading && (
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600 ml-2"></div>
            )}
          </h3>
        </div>

        <div className="divide-y divide-gray-200">
          {recetas.map((receta, index) => (
            <div key={receta.id}>
              {/* Cabecera profesional de cada receta */}
              <div className="bg-white px-8 py-4 border-b border-gray-300">
                <div className="flex justify-between">
                  <div className="text-left">
                    <h1 className="text-xl font-bold text-[#00102D] mb-2">
                      TELECONSULTAS IPS
                    </h1>
                    <div className="space-y-1 text-xs text-[#00102D]">
                      <div className="font-medium">
                        IPS Universitaria de Colombia - NIT. 00.00000
                      </div>
                      <div>
                        Calle 34 5 89, Bogotá Teléfono: (+57) 310-8731876
                      </div>
                      <div>Nombre: {currentPatient.name}</div>
                      <div>Identificación: {currentPatient.identification}</div>
                      <div>
                        Sexo: {currentPatient.sex} - Edad: {currentPatient.age}
                      </div>
                    </div>
                  </div>

                  <div className="text-left">
                    <h1 className="text-sm font-bold text-[#00102D] mb-2">
                      FÓRMULA MÉDICA <br /> No. {`0623-${receta.id}`}
                    </h1>
                    <div className="space-y-1 text-xs text-[#00102D]">
                      <div>BOGOTÁ</div>
                      <div>{formatDate(receta.issuedAt)}</div>
                      <div>
                        Contrato E.P.S Sanitas: {currentPatient.contract}
                      </div>
                      <div>
                        Historia Clínica: {currentPatient.clinicalHistory}
                      </div>
                      <div>Tipo de Usuario: Contributivo</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Contenido de la receta */}
              <div className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-[#BAD2FF] rounded-full flex items-center justify-center text-sm font-bold text-[#00102D]">
                      {index + 1}
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {receta.medication}
                      </h4>
                      <p className="text-sm text-gray-500">
                        Receta #{receta.id} - Frecuencia:{" "}
                        {receta.frequency || "No especificada"}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-1">
                    <button
                      onClick={() => handleEdit(receta)}
                      disabled={loading}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Editar"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(receta.id)}
                      disabled={loading}
                      className="p-2 text-red-600 hover:bg-red-50 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                      title="Eliminar"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-3 text-sm">
                  <div>
                    <span className="font-medium text-gray-500">
                      Dosificación:
                    </span>
                    <p className="text-gray-900">{receta.dosage}</p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">
                      Frecuencia:
                    </span>
                    <p className="text-gray-900">
                      {receta.frequency || "No especificada"}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">Duración:</span>
                    <p className="text-gray-900">
                      {receta.duration || "No especificada"}
                    </p>
                  </div>
                  <div>
                    <span className="font-medium text-gray-500">
                      Enviado Por:
                    </span>
                    <p className="text-gray-900">
                      {receta.sentBy || "No especificado"}
                    </p>
                  </div>
                </div>

                {receta.instructions && (
                  <div className="mb-3">
                    <span className="font-medium text-gray-500 text-sm">
                      Indicación y Observación:
                    </span>
                    <p className="text-sm text-gray-700 mt-1 p-2 bg-blue-50 border-l-4 border-[#003EB1] rounded">
                      {receta.instructions}
                    </p>
                  </div>
                )}

                <div className="flex items-center text-xs text-gray-500">
                  <Calendar className="h-3 w-3 mr-1" />
                  <span>Emitida: {formatDate(receta.issuedAt)}</span>
                </div>

                <div className="flex items-center text-xs text-gray-500 mt-1">
                  *Los medicamentos únicamente deben ser administrados durante
                  el tiempo definido en la formulación
                </div>
              </div>
            </div>
          ))}

          {recetas.length === 0 && !loading && (
            <div className="p-8 text-center">
              <Pill className="h-12 w-12 text-gray-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                No hay recetas médicas registradas
              </h3>
              <p className="text-gray-500 mb-4">
                Comience agregando una nueva receta médica utilizando el botón
                &quot;Agregar medicamento&quot; en la parte superior.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TreatmentMedications;
