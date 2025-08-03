import React, { useState, useEffect, useMemo } from 'react';
import AppHeader from '../../components/ui/AppHeader';
import SearchBar from './components/SearchBar';
import SpecializationFilter from './components/SpecializationFilter';
import DoctorGrid from './components/DoctorGrid';
import StatsOverview from './components/StatsOverview';

const DoctorDiscoveryLandingPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeFilters, setActiveFilters] = useState([]);
  const [loading, setLoading] = useState(true);

  // Mock doctors data
  const doctorsData = [
    {
      id: 1,
      name: "Sarah Johnson",
      specialization: "Cardiology",
      profileImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
      isAvailable: true,
      experience: 12,
      rating: 4.8,
      location: "New York Medical Center",
      consultationFee: 150,
      nextAvailable: "Today 2:00 PM"
    },
    {
      id: 2,
      name: "Michael Chen",
      specialization: "Dermatology",
      profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
      isAvailable: false,
      experience: 8,
      rating: 4.6,
      location: "Downtown Skin Clinic",
      consultationFee: 120,
      nextAvailable: "Tomorrow 10:00 AM"
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      specialization: "Pediatrics",
      profileImage: "https://images.unsplash.com/photo-1594824475317-d8b6b0b0e8e8?w=400&h=400&fit=crop&crop=face",
      isAvailable: true,
      experience: 15,
      rating: 4.9,
      location: "Children\'s Healthcare",
      consultationFee: 100,
      nextAvailable: "Today 4:30 PM"
    },
    {
      id: 4,
      name: "David Thompson",
      specialization: "Orthopedics",
      profileImage: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop&crop=face",
      isAvailable: true,
      experience: 20,
      rating: 4.7,
      location: "Sports Medicine Institute",
      consultationFee: 180,
      nextAvailable: "Today 3:15 PM"
    },
    {
      id: 5,
      name: "Lisa Wang",
      specialization: "Neurology",
      profileImage: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&h=400&fit=crop&crop=face",
      isAvailable: false,
      experience: 18,
      rating: 4.8,
      location: "Brain & Spine Center",
      consultationFee: 200,
      nextAvailable: "Monday 9:00 AM"
    },
    {
      id: 6,
      name: "Robert Martinez",
      specialization: "Cardiology",
      profileImage: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=400&h=400&fit=crop&crop=face",
      isAvailable: true,
      experience: 25,
      rating: 4.9,
      location: "Heart Care Specialists",
      consultationFee: 220,
      nextAvailable: "Today 5:00 PM"
    },
    {
      id: 7,
      name: "Jennifer Kim",
      specialization: "Dermatology",
      profileImage: "https://images.unsplash.com/photo-1594824475317-d8b6b0b0e8e8?w=400&h=400&fit=crop&crop=face",
      isAvailable: true,
      experience: 10,
      rating: 4.5,
      location: "Aesthetic Dermatology",
      consultationFee: 140,
      nextAvailable: "Today 1:30 PM"
    },
    {
      id: 8,
      name: "James Wilson",
      specialization: "Orthopedics",
      profileImage: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop&crop=face",
      isAvailable: false,
      experience: 16,
      rating: 4.6,
      location: "Joint Replacement Center",
      consultationFee: 190,
      nextAvailable: "Tuesday 11:00 AM"
    },
    {
      id: 9,
      name: "Amanda Davis",
      specialization: "Pediatrics",
      profileImage: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop&crop=face",
      isAvailable: true,
      experience: 12,
      rating: 4.7,
      location: "Family Health Center",
      consultationFee: 110,
      nextAvailable: "Today 6:00 PM"
    }
  ];

  // Get unique specializations
  const specializations = useMemo(() => {
    return [...new Set(doctorsData.map(doctor => doctor.specialization))];
  }, []);

  // Filter doctors based on search and filters
  const filteredDoctors = useMemo(() => {
    return doctorsData?.filter(doctor => {
      const matchesSearch = searchTerm === '' || 
        doctor?.name?.toLowerCase()?.includes(searchTerm?.toLowerCase()) ||
        doctor?.specialization?.toLowerCase()?.includes(searchTerm?.toLowerCase());
      
      const matchesFilter = activeFilters?.length === 0 || 
        activeFilters?.includes(doctor?.specialization);
      
      return matchesSearch && matchesFilter;
    });
  }, [searchTerm, activeFilters]);

  // Calculate stats
  const stats = useMemo(() => {
    const availableDoctors = filteredDoctors?.filter(doctor => doctor?.isAvailable)?.length;
    return {
      total: filteredDoctors?.length,
      available: availableDoctors,
      specializations: specializations?.length
    };
  }, [filteredDoctors, specializations]);

  // Handle filter toggle
  const handleFilterToggle = (specialization) => {
    setActiveFilters(prev => 
      prev?.includes(specialization)
        ? prev?.filter(f => f !== specialization)
        : [...prev, specialization]
    );
  };

  // Clear all filters
  const handleClearFilters = () => {
    setActiveFilters([]);
  };

  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <AppHeader title="Find Your Doctor" />
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Hero Section */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Find the Right Doctor for You
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse through our network of qualified healthcare professionals and book your appointment today.
            </p>
          </div>

          {/* Search Bar */}
          <div className="mb-6">
            <SearchBar
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              placeholder="Search doctors by name or specialization..."
            />
          </div>

          {/* Stats Overview */}
          <StatsOverview
            totalDoctors={stats?.total}
            availableDoctors={stats?.available}
            specializations={stats?.specializations}
          />

          {/* Specialization Filters */}
          <div className="mb-8">
            <SpecializationFilter
              specializations={specializations}
              activeFilters={activeFilters}
              onFilterToggle={handleFilterToggle}
              onClearFilters={handleClearFilters}
            />
          </div>

          {/* Results Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-semibold text-foreground">
                Available Doctors
              </h2>
              <p className="text-sm text-muted-foreground">
                {filteredDoctors?.length} doctor{filteredDoctors?.length !== 1 ? 's' : ''} found
                {searchTerm && ` for "${searchTerm}"`}
                {activeFilters?.length > 0 && ` in ${activeFilters?.join(', ')}`}
              </p>
            </div>
          </div>

          {/* Doctor Grid */}
          <DoctorGrid doctors={filteredDoctors} loading={loading} />
        </div>
      </main>
    </div>
  );
};

export default DoctorDiscoveryLandingPage;