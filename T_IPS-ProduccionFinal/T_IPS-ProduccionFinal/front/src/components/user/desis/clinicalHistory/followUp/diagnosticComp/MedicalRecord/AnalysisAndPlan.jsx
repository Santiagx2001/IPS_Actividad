import PropTypes from 'prop-types';

const AnalysisAndPlan = ({ formData, handleInputChange }) => {
    return(
        <div className='bg-white rounded-lg shadow-sm p-6 mb-6'>
            <h2 className='text-lg font-semibold text-gray-800 mb-4 pb-2 border-b border-gray-200'>
                Análisis y Plan
            </h2>
            <div className='space-y-4'>
                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Análisis y plan de atención
                    </label>
                    <textarea
                        className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                        rows='6'
                        value={formData.analysisAndPlan}
                        onChange={(e) => handleInputChange('analysisAndPlan', e.target.value)}
                        placeholder='Detalle el análisis clínico y plan de atención:&#10;&#10;• Diagnóstico diferencial:&#10;• Plan diagnóstico:&#10;• Plan terapéutico:&#10;• Plan educativo:&#10;• Seguimiento:'
                    />
                </div>
                <div>
                    <label className='block text-sm font-medium text-gray-700 mb-2'>
                        Diagnóstico
                    </label>
                    <textarea
                        className='w-full p-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#2F079D] transition-colors'
                        rows='4'
                        value={formData.diagnosis}
                        onChange={(e) => handleInputChange('diagnosis', e.target.value)}
                        placeholder='Diagnóstico definitivo o provisional...'
                    />
                </div>
            </div>
        </div>
    );
};

AnalysisAndPlan.propTypes = {
    formData: PropTypes.shape({
        analysisAndPlan: PropTypes.string,
        diagnosis: PropTypes.string
    }).isRequired,
    handleInputChange: PropTypes.func.isRequired
};

export default AnalysisAndPlan;
