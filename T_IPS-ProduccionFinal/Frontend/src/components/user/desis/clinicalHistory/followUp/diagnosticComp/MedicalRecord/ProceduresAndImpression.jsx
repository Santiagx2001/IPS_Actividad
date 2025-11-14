import PropTypes from 'prop-types';

const ProceduresAndImpression = ({ formData, handleInputChange }) => {
    return(
        <div className='grid grid-cols-1 md:grid-cols-2 gap-6 mb-6'>
            {/* Procedimientos */}
            <div className='bg-white rounded-lg shadow-sm p-6'>
                <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                    Procedimientos
                </h2>
                <div className='space-y-4'>
                    <div className='grid grid-cols-1 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Código
                            </label>
                            <input
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.procedureCode}
                                onChange={(e) => handleInputChange('procedureCode', e.target.value)}
                                placeholder='Código del procedimiento'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Servicio
                            </label>
                            <input
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.service}
                                onChange={(e) => handleInputChange('service', e.target.value)}
                                placeholder='Servicio médico'
                            />
                        </div>
                    </div>
                    <div className='grid grid-cols-2 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Especialidad
                            </label>
                            <input
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.specialty}
                                onChange={(e) => handleInputChange('specialty', e.target.value)}
                                placeholder='Especialidad médica'
                            />
                        </div>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                Cantidad
                            </label>
                            <input
                                type="number"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.quantity}
                                onChange={(e) => handleInputChange('quantity', e.target.value)}
                                placeholder='1'
                            />
                        </div>
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                            Observaciones
                        </label>
                        <textarea
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                            rows='5'
                            value={formData.procedureObservations}
                            onChange={(e) => handleInputChange('procedureObservations', e.target.value)}
                            placeholder='Observaciones adicionales del procedimiento...'
                        />
                    </div>
                </div>
            </div>

            {/* Impresión Diagnóstica */}
            <div className='bg-white rounded-lg shadow-sm p-6'>
                <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                    Impresión Diagnóstica
                </h2>
                <div className='space-y-4'>
                    <div className='grid grid-cols-1 gap-4'>
                        <div>
                            <label className='block text-sm font-medium text-gray-700 mb-2'>
                                CIE-10
                            </label>
                            <input
                                type="text"
                                className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                                value={formData.impressionCie10}
                                onChange={(e) => handleInputChange('impressionCie10', e.target.value)}
                                placeholder='Código CIE-10'
                            />
                        </div>
                        <div className='flex items-center space-x-3'>
                            <label className='flex items-center space-x-2 text-sm font-medium text-gray-700'>
                                <input
                                    type="checkbox"
                                    checked={formData.isPrincipal}
                                    onChange={(e) => handleInputChange('isPrincipal', e.target.checked)}
                                    className='h-4 w-4 text-[#2F079D] focus:ring-[#2F079D] border-gray-300 rounded'
                                />
                                <span>Principal</span>
                            </label>
                        </div>
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                            Diagnóstico
                        </label>
                        <textarea
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                            rows='4'
                            value={formData.impressionDiagnosis}
                            onChange={(e) => handleInputChange('impressionDiagnosis', e.target.value)}
                            placeholder='Impresión diagnóstica...'
                        />
                    </div>
                    <div>
                        <label className='block text-sm font-medium text-gray-700 mb-2'>
                            Observaciones
                        </label>
                        <textarea
                            className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                            rows='4'
                            value={formData.impressionObservations}
                            onChange={(e) => handleInputChange('impressionObservations', e.target.value)}
                            placeholder='Observaciones adicionales...'
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

ProceduresAndImpression.propTypes = {
    formData: PropTypes.shape({
        procedureCode: PropTypes.string,
        service: PropTypes.string,
        specialty: PropTypes.string,
        quantity: PropTypes.string,
        procedureObservations: PropTypes.string,
        impressionCie10: PropTypes.string,
        impressionDiagnosis: PropTypes.string,
        impressionObservations: PropTypes.string,
        isPrincipal: PropTypes.bool
    }).isRequired,
    handleInputChange: PropTypes.func.isRequired
};

export default ProceduresAndImpression;
