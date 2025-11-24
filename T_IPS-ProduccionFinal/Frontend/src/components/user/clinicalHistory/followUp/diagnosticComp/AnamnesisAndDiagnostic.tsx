// Ordenes medicas componente

import { useState, useContext } from 'react';
import { Save, X } from 'lucide-react';
import {
  AnamnesisAndDiagnostic,
  VitalsAndFindings,
  AnalysisAndPlan,
  ProceduresAndImpression
} from './MedicalRecord';

import { useAuth } from '../../../../../context/AuthContext';
import axios from '../../../../../api/axios';
import { MedicalHistory } from '../../../../../types/services';

interface MedicalOrdersProps {
  medicalHistory: MedicalHistory | null;
}

interface FormDataState {
  consultReason: string;
  cie10Code: string;
  symptoms: string;
  duration: string;
  evolution: string;
  diagnosisDate: string;
  heartRate: string;
  respiratoryRate: string;
  systolicBP: string;
  diastolicBP: string;
  meanBP: string;
  oxygenSaturation: string;
  temperature: string;
  weight: string;
  height: string;
  bmi: string;
  bodySurface: string;
  findings: string;
  analysisAndPlan: string;
  diagnosis: string;
  procedureCode: string;
  service: string;
  specialty: string;
  quantity: string;
  procedureObservations: string;
  impressionCie10: string;
  impressionDiagnosis: string;
  impressionObservations: string;
  isPrincipal: boolean;
}

const MedicalOrders: React.FC<MedicalOrdersProps> = ({ medicalHistory }) => {
    const { token } = useAuth();
    const [formData, setFormData] = useState<FormDataState>({
        consultReason: '',
        cie10Code: '',
        symptoms: '',
        duration: '',
        evolution: '',
        diagnosisDate: '',
        heartRate: '',
        respiratoryRate: '',
        systolicBP: '',
        diastolicBP: '',
        meanBP: '',
        oxygenSaturation: '',
        temperature: '',
        weight: '',
        height: '',
        bmi: '',
        bodySurface: '',
        findings: '',
        analysisAndPlan: '',
        diagnosis: '',
        procedureCode: '',
        service: '',
        specialty: '',
        quantity: '',
        procedureObservations: '',
        impressionCie10: '',
        impressionDiagnosis: '',
        impressionObservations: '',
        isPrincipal: false
    });


    const handleInputChange = (field: string, value: string | boolean) => {
        setFormData(prev => ({
            ...prev,
            [field]: value as any // Type assertion needed because value can be string or boolean and fields are specific
        }));
    };

    const handleSave = async () => {
        try {
            if (!medicalHistory?.id) {
                alert('No hay historia médica seleccionada.');
                return;
            }
            // Construir el payload para la orden médica
            const payload = {
                ...formData,
                medicalHistoryId: medicalHistory.id
            };
            const response = await axios.post('/specialist/appointments/medical-order', payload, {
                headers: {
                    Authorization: token ? `Bearer ${token}` : undefined
                }
            });
            alert('Orden médica guardada exitosamente.');
        } catch (error: any) {
            alert('Error al guardar la orden médica: ' + (error?.response?.data?.error || error?.message || 'Error desconocido.'));
        }
    };

    const medicalHistoryId = medicalHistory?.id;
    console.log('MedicalRecord Props:', { medicalHistory, medicalHistoryId });
    if (!medicalHistoryId) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <p className="text-gray-600">Cargando datos de la cita...</p>
            </div>
        );
    }

    return (
        <div className="max-w-7xl mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="bg-white rounded-lg shadow-sm mb-6 p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold text-gray-800">
                        Registro de Diagnósticos Médicos
                    </h1>
                </div>
            </div>

            {/* Fila 1: Anamnesis - Diagnóstico */}
            <AnamnesisAndDiagnostic
                medicalHistory={medicalHistory}
                formData={formData}
                handleInputChange={handleInputChange}
            />
            {/* Fila 2: Signos Vitales - Hallazgos */}
            <VitalsAndFindings
                formData={formData}
                handleInputChange={handleInputChange}
            />
            {/* Fila 3: Análisis y Plan */}
            <AnalysisAndPlan
                formData={formData}
                handleInputChange={handleInputChange}
            />
            {/* Fila 4: Procedimientos - Impresión Diagnóstica */}
            <ProceduresAndImpression
                formData={formData}
                handleInputChange={handleInputChange}
            />
            {/* Botones de acción */}
            <div className="flex justify-end space-x-3 mt-6">
                <button className="px-6 py-3 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50 flex items-center space-x-2 transition-colors">
                    <X size={16} />
                    <span>Cancelar</span>
                </button>
                <button
                    className="px-6 py-3 bg-[#2F079D] text-white rounded-md hover:bg-[#2F079D]/90 flex items-center space-x-2 transition-colors"
                    onClick={handleSave}
                >
                    <Save size={16} />
                    <span>Guardar</span>
                </button>
            </div>
        </div>
    );
};

export default MedicalOrders;
