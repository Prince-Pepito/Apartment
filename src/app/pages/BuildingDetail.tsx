import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { ArrowLeft, MapPin, Building2, Check } from 'lucide-react';
import { mockBuildings, mockRooms } from '../data/mockData';
import { RoomCard } from '../components/RoomCard';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function BuildingDetail() {
  const { id } = useParams();
  const building = mockBuildings.find((b) => b.id === id);
  const rooms = mockRooms.filter((r) => r.buildingId === id);
  
  const [filterBedrooms, setFilterBedrooms] = useState<string>('all');
  const [filterAvailable, setFilterAvailable] = useState<boolean>(true);

  if (!building) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p>Building not found</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to buildings
        </Link>
      </div>
    );
  }

  const filteredRooms = rooms.filter((room) => {
    const matchesBedrooms = filterBedrooms === 'all' || room.bedrooms === parseInt(filterBedrooms);
    const matchesAvailable = !filterAvailable || room.available;
    return matchesBedrooms && matchesAvailable;
  });

  const imageUrl = 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=1200&auto=format&fit=crop';

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all buildings
        </Link>

        {/* Building Header */}
        <div className="bg-white rounded-lg shadow-sm overflow-hidden mb-8">
          <div className="h-80 bg-gray-200">
            <ImageWithFallback
              src={imageUrl}
              alt={building.name}
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <Building2 className="w-8 h-8 text-blue-600" />
                  <h1 className="text-4xl">{building.name}</h1>
                </div>
                <div className="flex items-center text-gray-600 text-lg">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>
                    {building.address}, {building.city}, {building.state} {building.zipCode}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">Available Units</p>
                <p className="text-3xl text-blue-600">{building.availableUnits}</p>
                <p className="text-sm text-gray-600">of {building.totalUnits} total</p>
              </div>
            </div>

            <p className="text-gray-700 leading-relaxed mb-6">
              {building.description}
            </p>

            {/* Building Amenities */}
            <div>
              <h3 className="text-xl mb-4">Building Amenities</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                {building.amenities.map((amenity, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-700">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
          <h2 className="text-xl mb-4">Filter Units</h2>
          <div className="flex flex-wrap gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Bedrooms
              </label>
              <select
                value={filterBedrooms}
                onChange={(e) => setFilterBedrooms(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg"
              >
                <option value="all">All</option>
                <option value="1">1 Bedroom</option>
                <option value="2">2 Bedrooms</option>
                <option value="3">3 Bedrooms</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Availability
              </label>
              <label className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg cursor-pointer">
                <input
                  type="checkbox"
                  checked={filterAvailable}
                  onChange={(e) => setFilterAvailable(e.target.checked)}
                  className="w-4 h-4"
                />
                <span>Show only available</span>
              </label>
            </div>
          </div>
        </div>

        {/* Available Units */}
        <div className="mb-8">
          <h2 className="text-2xl mb-6">
            {filteredRooms.length} {filteredRooms.length === 1 ? 'Unit' : 'Units'} Found
          </h2>

          {filteredRooms.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRooms.map((room) => (
                <RoomCard key={room.id} room={room} buildingName={building.name} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-12 text-center">
              <p className="text-gray-500 text-lg">No units match your filters.</p>
              <button
                onClick={() => {
                  setFilterBedrooms('all');
                  setFilterAvailable(false);
                }}
                className="mt-4 px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white text-center">
          <h2 className="text-3xl mb-4">Interested in {building.name}?</h2>
          <p className="text-blue-100 mb-6">
            Contact us today to schedule a tour or learn more about available units.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link
              to="/contact"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 font-semibold"
            >
              Contact Us
            </Link>
            <a
              href="tel:5551234567"
              className="border-2 border-white text-white px-8 py-3 rounded-lg hover:bg-blue-700 font-semibold"
            >
              Call (555) 123-4567
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
