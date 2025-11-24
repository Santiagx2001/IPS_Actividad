import { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { useNavigate } from 'react-router-dom';
import axios from '../../../api/axios';
import SearchBar from './SearchBar';
import FiltersPanel from './FiltersPanel';
import DoctorCardGrid from './DoctorCardGrid';
import SpecialtyInfoModal from './SpecialtyInfoModal';

// Define interfaces for type safety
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
  // Additional fields that might be needed for filtering
  modality?: string;
  availability?: string;
  price?: number;
  description?: string;
}

interface FilterState {
  specialty: string;
  priceRange: { min: number; max: number };
  rating: number;
  availability: string;
  modality: string;
}

const DoctorSearchPage = () => {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState('');
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [filteredDoctors, setFilteredDoctors] = useState<Doctor[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [selectedSpecialty, setSelectedSpecialty] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const [filters, setFilters] = useState<FilterState>({
    specialty: '',
    priceRange: { min: 0, max: 500000 },
    rating: 0,
    availability: '',
    modality: ''
  });

  useEffect(() => {
    const fetchDoctors = async () => {
      try {
        const response = await axios.get('/admin/profesional/home');
        // Asegurarnos de que siempre trabajemos con un array
        const rawDoctorData = Array.isArray(response.data) ? response.data : [response.data];

        // Transformar la estructura de datos para que coincida con la interfaz Doctor
        const transformedDoctorData: Doctor[] = rawDoctorData.map((rawDoctor: any) => ({
          id: rawDoctor.id || rawDoctor.id,
          userId: rawDoctor.userId || rawDoctor.id || 0, // Use id if userId is not available
          name: rawDoctor.name || rawDoctor.nombre || 'Nombre no disponible',
          email: rawDoctor.email || rawDoctor.correo || 'No email',
          specialties: rawDoctor.specialties || rawDoctor.especialidades || [],
          biography: rawDoctor.biography || rawDoctor.descripcion || rawDoctor.biografia,
          experience: rawDoctor.experience || rawDoctor.experiencia,
          consultations: rawDoctor.consultations || rawDoctor.consultas || rawDoctor.numeroConsultas,
          rating: rawDoctor.rating || rawDoctor.calificacion,
          status: rawDoctor.status || rawDoctor.estado,
          photoUrl: rawDoctor.photoUrl || rawDoctor.photo || rawDoctor.foto || rawDoctor.profilePic || rawDoctor.imagen,
          schedule: rawDoctor.schedule || {
            start: rawDoctor.schedule?.start,
            end: rawDoctor.schedule?.end
          },
          lastAppointment: rawDoctor.lastAppointment,
          joinDate: rawDoctor.joinDate || rawDoctor.fechaRegistro,
          // Additional fields for filtering
          modality: rawDoctor.modality || rawDoctor.modalidad,
          availability: rawDoctor.availability || rawDoctor.disponibilidad,
          price: rawDoctor.price || rawDoctor.precio,
          description: rawDoctor.description || rawDoctor.descripcion
        }));

        console.log('Doctores obtenidos:', transformedDoctorData); // Para debug
        setDoctors(transformedDoctorData);
        setFilteredDoctors(transformedDoctorData);
        setLoading(false);
      } catch (err) {
        console.error('Error al cargar doctores:', err);
        setError('Error cargando resultados');
        setLoading(false);
      }
    };

    fetchDoctors();
  }, []);

  useEffect(() => {
    let results = doctors;

    if (searchTerm) {
      results = results.filter((doctor: Doctor) => {
        const lowerSearch = searchTerm.toLowerCase();
        const nameMatch = doctor.name.toLowerCase().includes(lowerSearch);
        const specialtyMatch = doctor.specialties && doctor.specialties.some(spec =>
          spec.name.toLowerCase().includes(lowerSearch)
        );
        return nameMatch || specialtyMatch;
      });
    }

    if (filters.specialty) {
      results = results.filter((doctor: Doctor) =>
        doctor.specialties && doctor.specialties.some(spec => spec.name === filters.specialty)
      );
    }

    if (filters.priceRange) {
      results = results.filter((doctor: Doctor) =>
        doctor.specialties && doctor.specialties[0]?.price !== undefined &&
        doctor.specialties[0].price >= filters.priceRange.min &&
        doctor.specialties[0].price <= filters.priceRange.max
      );
    }

    if (filters.rating > 0) {
      results = results.filter((doctor: Doctor) => doctor.rating !== undefined && doctor.rating >= filters.rating);
    }

    if (filters.availability) {
      results = results.filter((doctor: Doctor) => doctor.availability === filters.availability);
    }

    if (filters.modality) {
      results = results.filter((doctor: Doctor) => doctor.modality === filters.modality);
    }

    setFilteredDoctors(results);
  }, [searchTerm, filters, doctors]);

  const handleSpecialtyClick = (specialty: string) => {
    setSelectedSpecialty(specialty);
  };

  const closeModal = () => {
    setSelectedSpecialty(null);
  };

  const handleBookAppointment = (doctorId: number) => {
    navigate('/login');
    // If needed, you can pass the doctorId as a parameter to the appointment page:
    // navigate(`/appointment?doctorId=${doctorId}`);
  };

  const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
            <Link to="/" className="text-2xl font-light tracking-wide text-gray-900">
              TELECONSULTAS<span className="font-medium">IPS</span>
            </Link>
          
          <div className="hidden md:flex items-center space-x-12">
            <Link to="/login/admin" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
              ADMINISTRADOR
            </Link>
            <Link to="/login/specialist" className="text-sm font-light text-gray-600 hover:text-gray-900 transition-colors tracking-wide">
              MÉDICO
            </Link>
            <Link to="/login" className="text-sm font-medium text-gray-900 border-b border-gray-900 pb-1 tracking-wide">
              PACIENTE
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

  return (
    <div className="min-h-screen bg-gray-50 p-4 md:p-8">
      <Navbar/>
      <div className="max-w-7xl mx-auto">
        <h1 className="mt-24 ml-80 text-3xl font-light text-gray-800 mb-6">Buscar Médico</h1>

        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
        />

        <div className="flex flex-col md:flex-row gap-6 mt-6">
          <FiltersPanel
            filters={filters}
            setFilters={setFilters}
            viewMode={viewMode}
            setViewMode={setViewMode}
          />

          <div className="flex-1">
            {loading ? (
              <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-gray-800"></div>
              </div>
            ) : error ? (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            ) : filteredDoctors.length === 0 ? (
              <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 rounded">
                No se encontraron profesionales con estas características
              </div>
            ) : (
              <DoctorCardGrid
                doctors={filteredDoctors}
                viewMode={viewMode}
                onSpecialtyClick={handleSpecialtyClick}
                onBookAppointment={handleBookAppointment}
              />
            )}
          </div>
        </div>
      </div>

      {selectedSpecialty && (
        <SpecialtyInfoModal
          specialty={selectedSpecialty}
          onClose={closeModal}
        />
      )}
    </div>
  );
};

export default DoctorSearchPage;
