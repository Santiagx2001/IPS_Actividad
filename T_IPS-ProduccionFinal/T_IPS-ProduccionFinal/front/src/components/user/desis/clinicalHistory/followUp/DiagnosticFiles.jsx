// Archivos diagnósticos componente
import { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import { Plus, Trash2, UploadCloud, Download, FileText } from 'lucide-react';
import { generalDataService } from "../../../../../services/clinicalHistory/clinicalHistoryService";
import { treatmentFollowUpService } from "../../../../../services/clinicalHistory/clinicalHistoryService";
import { useAuth } from '../../../../../context/AuthContext';

const DiagnosticFiles = ({ medicalHistory }) => {
  const { token } = useAuth();
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const [formData, setFormData] = useState({
    file: null,
    fileName: '',
    fileType: '',
    studyDate: new Date().toISOString().split('T')[0],
    specialty: '',
    status: 'Completado'
  });

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setFormData(prev => ({
        ...prev,
        file: file,
        fileName: file.name,
        fileType: file.type
      }));
    }
  };

  const loadFiles = async () => {
    if (!medicalHistory?.id || !token) return;
    setLoading(true);
    setError(null);
    try {
      const response = await treatmentFollowUpService.getFilesByHistory(medicalHistory.id, token);
      if (response.success) {
        setFiles(response.data);
      }
    } catch (err) {
      setError('No se pudieron cargar los archivos.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadFiles();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [medicalHistory, token]);

  const handleSave = async (e) => {
    e.preventDefault();
    if (!formData.file || !medicalHistory?.id) {
      alert('Por favor, seleccione un archivo y asegúrese de que haya un historial médico.');
      return;
    }

    setLoading(true);
    setError(null);

    const data = new FormData();
    data.append('medicalHistoryId', medicalHistory.id);
    console.log('Medical History ID:', medicalHistory.id);
    data.append('file', formData.file);
    data.append('fileName', formData.fileName);
    data.append('fileType', formData.fileType);
    data.append('studyDate', new Date(formData.studyDate).toISOString());
    data.append('specialty', formData.specialty);
    data.append('status', formData.status);
    console.log('Datos a enviar',data);

    try {
      const response = await treatmentFollowUpService.createFile(data, token);
      if (response.success) {
        alert('Archivo subido exitosamente.');
        setShowForm(false);
        loadFiles();
      } else {
        throw new Error(response.message || 'Error al subir el archivo.');
      }
    } catch (err) {
      const errorMessage = err.response?.data?.message || err.message || 'Ocurrió un error al subir el archivo.';
      setError(errorMessage);
      alert(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (fileId) => {
    if (window.confirm('¿Está seguro de que desea eliminar este archivo?')) {
      try {
        await generalDataService.deleteBackground(fileId, token);
        await treatmentFollowUpService.deleteFile(fileId, token);
        alert('Archivo eliminado exitosamente.');
        loadFiles();
      } catch (err) {
        alert('Error al eliminar el archivo.');
        console.error(err);
      }
    }
  };

  const handleDownload = async (fileId, fileName) => {
    try {
      const blob = await treatmentFollowUpService.downloadFile(fileId, token);
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(url);
    } catch (err) {
      alert('Error al descargar el archivo.');
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-gray-800">Archivos Diagnósticos</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm">
          <Plus className="h-4 w-4" />
          <span>{showForm ? 'Cancelar' : 'Subir Archivo'}</span>
        </button>
      </div>

      {showForm && (
        <form onSubmit={handleSave} className="bg-blue-50 p-4 rounded-lg border border-blue-200 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Archivo</label>
              <input type="file" onChange={handleFileChange} required className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-100 file:text-blue-700 hover:file:bg-blue-200"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Especialidad</label>
              <input type="text" value={formData.specialty} onChange={(e) => handleInputChange('specialty', e.target.value)} placeholder="Ej: Cardiología" className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Fecha del Estudio</label>
              <input type="date" value={formData.studyDate} onChange={(e) => handleInputChange('studyDate', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm"/>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Estado</label>
              <select value={formData.status} onChange={(e) => handleInputChange('status', e.target.value)} className="w-full px-3 py-2 border border-gray-300 rounded-md text-sm">
                <option>Completado</option>
                <option>Pendiente</option>
                <option>En Proceso</option>
              </select>
            </div>
          </div>
          <div className="flex justify-end">
            <button type="submit" disabled={loading} className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400">
              <UploadCloud size={16} />
              <span>{loading ? 'Subiendo...' : 'Guardar Archivo'}</span>
            </button>
          </div>
        </form>
      )}

      {error && <p className="text-red-500 text-center">{error}</p>}

      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nombre Archivo</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Especialidad</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Fecha Estudio</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Estado</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Acciones</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {loading && <tr><td colSpan="5" className="text-center py-4">Cargando archivos...</td></tr>}
            {!loading && files.length === 0 && (
              <tr>
                <td colSpan="5" className="text-center py-10 text-gray-500">
                  <FileText className="mx-auto h-12 w-12 text-gray-400" />
                  <p>No hay archivos diagnósticos registrados.</p>
                </td>
              </tr>
            )}
            {files.map((file) => (
              <tr key={file.id}>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{file.fileName}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{file.specialty}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{new Date(file.studyDate).toLocaleDateString()}</td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${file.status === 'Completado' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                    {file.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium space-x-2">
                  <button onClick={() => handleDownload(file.id, file.fileName)} className="text-blue-600 hover:text-blue-900" title="Descargar"><Download size={16} /></button>
                  <button onClick={() => handleDelete(file.id)} className="text-red-600 hover:text-red-900" title="Eliminar"><Trash2 size={16} /></button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

DiagnosticFiles.propTypes = {
  medicalHistory: PropTypes.shape({
    id: PropTypes.number,
  }),
};

export default DiagnosticFiles;