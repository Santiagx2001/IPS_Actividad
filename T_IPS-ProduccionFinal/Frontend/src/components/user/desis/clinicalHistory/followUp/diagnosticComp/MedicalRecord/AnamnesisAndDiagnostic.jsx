import PropTypes from 'prop-types';

const AnamnesisAndDiagnostic = ({ medicalHistory, formData, handleInputChange }) => {
    const medicalHistoryId = medicalHistory?.id;
    const specialistId = medicalHistory?.specialistId;
    const appointmentId = medicalHistory?.appointmentId;
    return(
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
            {/* Anamnesis */}
            <div className='bg-white rounded-lg shadow-sm p-6'>
                <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                    Anamnesis
                </h2>
                <div className='space-y-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                            Motivo de Consulta y Enfermedad Actual
                        </label>
                        <textarea 
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                            rows='8'
                            value={formData.consultReason}
                            onChange={(e) => handleInputChange('consultReason', e.target.value)}
                            placeholder='Describa a detalle el motivo de consulta y la enfermedad actual del paciente...'
                        />
                    </div>
                </div>
            </div>

            {/* Diagnóstico */}
            <div className='bg-white rounded-lg shadow-sm p-6'>
                <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                    Diagnóstico
                </h2>
                <div className='space-y-4'>
                    <div className='grid grid-cols-1 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Código CIE-10
                            </label>
                            <input 
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.cie10Code}
                                onChange={(e) => handleInputChange('cie10Code', e.target.value)}
                                placeholder='Ej: K35.9'
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Fecha de Diagnóstico
                            </label>
                            <input 
                                type="date"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.diagnosisDate}
                                onChange={(e) => handleInputChange('diagnosisDate', e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                            Descripción de Síntomas
                        </label>
                        <textarea 
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                            rows='3'
                            value={formData.symptoms}
                            onChange={(e) => handleInputChange('symptoms', e.target.value)}
                            placeholder='Describa los síntomas presentados...'
                        />
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Duración
                            </label>
                            <input 
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.duration}
                                onChange={(e) => handleInputChange('duration', e.target.value)}
                                placeholder='Ej: 3 días'
                            />
                        </div>

                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Evolución
                            </label>
                            <input 
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.evolution}
                                onChange={(e) => handleInputChange('evolution', e.target.value)}
                                placeholder='Ej: Favorable'
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

AnamnesisAndDiagnostic.propTypes = {
    medicalHistory: PropTypes.shape({
        id: PropTypes.number,
        specialistId: PropTypes.number,
        appointmentId: PropTypes.number,
    }),
    formData: PropTypes.shape({
        consultReason: PropTypes.string,
        cie10Code: PropTypes.string,
        symptoms: PropTypes.string,
        duration: PropTypes.string,
        evolution: PropTypes.string,
        diagnosisDate: PropTypes.string
    }).isRequired,
    handleInputChange: PropTypes.func.isRequired
};

export default AnamnesisAndDiagnostic;
