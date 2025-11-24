
import { useState, useEffect } from 'react';
import axios from '../../../api/axios';

interface Doctor {
  id: number;
  name: string;
  specialty: string;
  description: string;
  photo: string;
  rating: number;
  reviews: number;
  modality: string;
  availability: string;
  price: number;
  isAvailable: boolean;
}

const MedicalProfilesSection = () => {
  const [showAll, setShowAll] = useState(false);
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  // Agregar useEffect para consumir el endpoint y obtener 5 especialistas
  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        // Se asume que el baseURL está definido en una variable de entorno
        const response = await axios.get('/admin/profesional/home');
      
        // Se asume que la respuesta es un array, se toman solo los primeros 5
        const data = Array.isArray(response.data) ? response.data.slice(0, 5) : [];
        // Mapear los datos del endpoint a la estructura requerida para el componente
        const mappedDoctors = data.map((doc: any) => ({
          id: doc.id,
          name: doc.name,
          specialty: doc.specialties && doc.specialties.length > 0 ? doc.specialties[0].name : 'Especialidad',
          description: doc.biography,
          photo: doc.picture,
          rating: doc.rating,
          reviews: doc.consultations,
          modality: "N/A",
          availability: doc.status === 'Activo' ? 'Atención inmediata' : 'No disponible',
          price: doc.specialties && doc.specialties.length > 0 ? doc.specialties[0].price : 0,
          isAvailable: doc.status === 'Activo'
        }));
        setDoctors(mappedDoctors);
      } catch (error) {
        console.error('Error fetching professionals:', error);
      }
    };
    fetchDoctors();
  }, []);

  const displayedDoctors = showAll ? doctors : doctors.slice(0, 4);

  const handleSpecialtyClick = (specialty: string) => {
    console.log('Specialty clicked:', specialty);
  };

  const handleBookAppointment = (doctorId: number) => {
    console.log('Book appointment for doctor:', doctorId);
  };

  return (
    <section className="bg-white py-24">
      <div className="max-w-7xl mx-auto px-8">
        <div className="text-center mb-16">
          <div className="space-y-2 mb-8">
            <p className="text-sm font-light text-gray-500 tracking-widest uppercase">
              Profesionales Certificados
            </p>
            <div className="w-12 h-px bg-gray-900 mx-auto"></div>
          </div>
          <h2 className="text-5xl font-light text-gray-900 leading-tight mb-6">
            PERFILES
            <br />
            <span className="font-medium">MÉDICOS</span>
          </h2>
          <p className="text-lg font-light text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Conecta con especialistas certificados disponibles para atenderte desde la comodidad de tu hogar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 mb-12">
          {displayedDoctors.map((doctor: Doctor) => (
            <div key={doctor.id} className="bg-gray-50 rounded-sm overflow-hidden hover:shadow-lg transition-all duration-300 group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={doctor.photo}
                  alt={doctor.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-sm">
                  <span className="text-sm font-medium text-gray-900">
                    ${Math.round(doctor.price / 1000)}k/hr
                  </span>
                </div>
                {doctor.isAvailable && (
                  <div className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-sm text-xs font-medium">
                    disponible
                  </div>
                )}
                <div
                  className="absolute bottom-4 left-4 bg-gray-900/80 backdrop-blur-sm text-white px-3 py-1 rounded-sm text-sm font-light cursor-pointer hover:bg-gray-900 transition-all duration-200"
                  onClick={() => handleSpecialtyClick(doctor.specialty)}
                >
                  {doctor.specialty}
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-light text-gray-900 mb-2 leading-tight">
                  {doctor.name}
                </h3>
                <p className="text-gray-600 text-sm font-light leading-relaxed mb-4 line-clamp-2">
                  {doctor.description}
                </p>
                <div className="space-y-2 mb-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <div className={`w-2 h-2 rounded-full mr-2 bg-purple-500`}></div>
                      <span className="text-sm font-light text-gray-600 capitalize">{doctor.modality}</span>
                    </div>
                    <span className="text-sm font-light text-gray-500">{doctor.availability}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center">
                      <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      <span className="text-sm font-light text-gray-600">{doctor.rating}</span>
                    </div>
                    <span className="text-sm font-light text-gray-500">{doctor.reviews.toLocaleString()} reseñas</span>
                  </div>
                </div>
                <button
                  onClick={() => handleBookAppointment(doctor.id)}
                  className="w-full py-3 px-4 bg-gray-900 hover:bg-gray-800 text-white rounded-sm text-sm font-medium tracking-wide transition-all duration-200"
                >
                  VER PERFIL
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="bg-white border border-gray-200 text-gray-900 px-8 py-4 text-sm font-medium tracking-wide hover:bg-gray-50 transition-colors"
          >
            {showAll ? 'VER MENOS' : 'VER MÁS MÉDICOS'}
          </button>
        </div>
      </div>
    </section>
  );
};

export default MedicalProfilesSection;


