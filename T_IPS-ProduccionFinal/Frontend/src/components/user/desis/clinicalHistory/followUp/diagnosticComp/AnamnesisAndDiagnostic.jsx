// Ordenes medicas componente

import { useState, useContext } from 'react';
import PropTypes from 'prop-types';
import { Save, X } from 'lucide-react';
import {
  AnamnesisAndDiagnostic,
  VitalsAndFindings,
  AnalysisAndPlan,
  ProceduresAndImpression
} from './MedicalRecord';

import { AuthContext } from '../../../../../../context/AuthContext';
import axios from '../../../../../../api/axios';

const MedicalRecord = ({ medicalHistory }) => {
    const { token } = useContext(AuthContext);
    const [formData, setFormData] = useState({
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


    const handleInputChange = (field, value) => {
        setFormData(prev => ({
            ...prev,
            [field]: value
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
        } catch (error) {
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

MedicalRecord.propTypes = {
    medicalHistory: PropTypes.shape({
        id: PropTypes.number,
    })
};

export default MedicalRecord;