import { Link } from 'react-router-dom';
import PropTypes from 'prop-types';

interface Specialty {
  id: number;
  name: string;
  price: number;
  duration: number;
}

interface Doctor {
  id: number;
  userId: number;
  name: string;
  email: string;
  specialties: Specialty[];
  biography?: string;
  experience?: string;
  consultations?: number;
  rating?: number;
  status?: string;
  photoUrl?: string;
  schedule?: {
    start?: string;
    end?: string;
  };
  lastAppointment?: string;
  joinDate?: string;
}

interface DoctorCardProps {
  doctor: Doctor;
  onSpecialtyClick: (specialtyName: string) => void;
  onBookAppointment: (doctorId: number) => void;
}

const DoctorCard = ({ doctor, onSpecialtyClick, onBookAppointment }: DoctorCardProps) => {
  // Obtener la primera especialidad del doctor (si existe)
  const primarySpecialty = doctor.specialties && doctor.specialties[0];
  
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow duration-300 w-full max-w-md mx-auto">
      <div className="relative h-64">
        <img 
          src={doctor.photoUrl || 'https://www.scripps.org/sparkle-assets/images/new_doctor_fb-32abb9ba141c8223aadebce90782ac68.jpeg'} 
          alt={doctor.name} 
          className="w-full h-full object-cover"
        />
        {primarySpecialty && (
          <div 
            className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium cursor-pointer hover:bg-black/80 transition-all duration-200"
            onClick={() => onSpecialtyClick(primarySpecialty.name)}
          >
            {primarySpecialty.name}
          </div>
        )}
        
        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center">
          <svg className="w-4 h-4 text-yellow-400 mr-1" fill="currentColor" viewBox="0 0 20 20">
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
          <span className="text-sm font-medium text-gray-800">{doctor.rating?.toFixed(1) || '4.5'}</span>
        </div>
      </div>
      
      <div className="p-6">
        <h3 className="text-xl font-semibold text-gray-900 mb-2 leading-tight">{doctor.name}</h3>
        
        <p className="text-gray-600 text-sm leading-relaxed mb-4 line-clamp-2">{doctor.biography || doctor.experience}</p>
        
        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full mr-2 bg-blue-500"></div>
              <span className="text-sm text-gray-600 capitalize">Videoconsulta</span>
            </div>
            <span className="text-sm text-gray-500">Status: {doctor.status}</span>
          </div>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <div className="w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></div>
              <span className="text-sm text-green-600">Experiencia: {doctor.experience}</span>
            </div>
            <span className="text-sm text-gray-500">{doctor.consultations} consultas</span>
          </div>
        </div>
        
        {/* Precio */}
        <div className="flex items-baseline justify-between mb-6">
          <div className="flex items-baseline">
            <span className="text-2xl font-semibold text-gray-900">
              ${primarySpecialty ? primarySpecialty.price.toLocaleString() : '90000'}
            </span>
            <span className="text-sm text-gray-500 ml-1">por consulta</span>
          </div>
        </div>
        
        <div className="flex gap-3">
          <button
            onClick={() => onBookAppointment(doctor.id)}
            className="flex-1 py-3 px-4 bg-gray-900 hover:bg-gray-800 text-white rounded-xl text-sm font-medium transition-all duration-200 hover:scale-105"
          >
            Agendar
          </button>
          <Link to='/specialist/profile' className="flex-1 py-3 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-xl text-sm font-medium transition-all duration-200 border border-gray-200">
            Ver Perfil
          </Link>
        </div>
      </div>
    </div>
  );
};

DoctorCard.propTypes = {
  doctor: PropTypes.shape({
    id: PropTypes.number.isRequired,
    userId: PropTypes.number.isRequired,
    name: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    specialties: PropTypes.arrayOf(PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
      price: PropTypes.number.isRequired,
      duration: PropTypes.number.isRequired
    })),
    biography: PropTypes.string,
    experience: PropTypes.string,
    consultations: PropTypes.number,
    rating: PropTypes.number,
    status: PropTypes.string,
    photoUrl: PropTypes.string,
    schedule: PropTypes.shape({
      start: PropTypes.string,
      end: PropTypes.string
    }),
    lastAppointment: PropTypes.string,
    joinDate: PropTypes.string
  }).isRequired,
  onSpecialtyClick: PropTypes.func.isRequired,
  onBookAppointment: PropTypes.func.isRequired
};

export default DoctorCard;