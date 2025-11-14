import PropTypes from 'prop-types';

const VitalsAndFindings = ({ formData, handleInputChange }) => {
    const calculateBMI = () => {
        const weight = parseFloat(formData.weight);
        const height = parseFloat(formData.height) / 100;
        if (weight && height) {
            const bmi = (weight / (height * height)).toFixed(1);
            handleInputChange('bmi', bmi);
        }
    };

    return(
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
            {/* Signos Vitales */}
            <div className='bg-white rounded-lg shadow-sm p-6'>
                <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                    Signos Vitales
                </h2>
                <div className='space-y-4'>
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Frecuencia cardíaca (lpm)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.heartRate}
                                onChange={(e) => handleInputChange('heartRate', e.target.value)}
                                placeholder='80'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Frecuencia respiratoria (rpm)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.respiratoryRate}
                                onChange={(e) => handleInputChange('respiratoryRate', e.target.value)}
                                placeholder='20'
                            />
                        </div>
                    </div>
                    
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                TA Sistólica (mmHg)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.systolicBP}
                                onChange={(e) => handleInputChange('systolicBP', e.target.value)}
                                placeholder='120'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                TA Diastólica (mmHg)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.diastolicBP}
                                onChange={(e) => handleInputChange('diastolicBP', e.target.value)}
                                placeholder='80'
                            />
                        </div>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                TA Media (mmHg)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.meanBP}
                                onChange={(e) => handleInputChange('meanBP', e.target.value)}
                                placeholder='93'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Pulsioximetría SO2 (%)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.oxygenSaturation}
                                onChange={(e) => handleInputChange('oxygenSaturation', e.target.value)}
                                placeholder='98'
                            />
                        </div>
                    </div>

                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Temperatura (°C)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.temperature}
                                onChange={(e) => handleInputChange('temperature', e.target.value)}
                                placeholder='36.5'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Peso (kg)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.weight}
                                onChange={(e) => handleInputChange('weight', e.target.value)}
                                onBlur={calculateBMI}
                                placeholder='70'
                            />
                        </div>
                    </div>

                    <div className='grid grid-cols-3 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Talla (cm)
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.height}
                                onChange={(e) => handleInputChange('height', e.target.value)}
                                onBlur={calculateBMI}
                                placeholder='170'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                IMC (kg/m²)
                            </label>
                            <input
                                type="number"
                                step="0.1"
                                className='w-full p-3 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.bmi}
                                readOnly
                                placeholder='Auto'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Superficie corporal (m²)
                            </label>
                            <input
                                type="number"
                                step="0.01"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.bodySurface}
                                onChange={(e) => handleInputChange('bodySurface', e.target.value)}
                                placeholder='1.8'
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Hallazgos */}
            <div className='bg-white rounded-lg shadow-sm p-6'>
                <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                    Hallazgos
                </h2>
                <div className='space-y-4'>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                            Hallazgos del examen físico
                        </label>
                        <textarea
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                            rows='20'
                            value={formData.findings}
                            onChange={(e) => handleInputChange('findings', e.target.value)}
                            placeholder='Describa los hallazgos relevantes del examen físico por sistemas:&#10;&#10;• Cabeza y cuello:&#10;• Cardiovascular:&#10;• Pulmonar:&#10;• Abdomen:&#10;• Neurológico:&#10;• Extremidades:&#10;• Otros hallazgos:'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

VitalsAndFindings.propTypes = {
    formData: PropTypes.shape({
        heartRate: PropTypes.string,
        respiratoryRate: PropTypes.string,
        systolicBP: PropTypes.string,
        diastolicBP: PropTypes.string,
        meanBP: PropTypes.string,
        oxygenSaturation: PropTypes.string,
        temperature: PropTypes.string,
        weight: PropTypes.string,
        height: PropTypes.string,
        bmi: PropTypes.string,
        bodySurface: PropTypes.string,
        findings: PropTypes.string
    }).isRequired,
    handleInputChange: PropTypes.func.isRequired
};

export default VitalsAndFindings;
