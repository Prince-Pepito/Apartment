import { useState } from 'react';
import { useParams, Link } from 'react-router';
import { MapPin, Bed, Bath, Maximize, ArrowLeft, Check, Phone, Mail, Building2 } from 'lucide-react';
import { mockRooms, mockBuildings } from '../data/mockData';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';

export function RoomDetail() {
  const { buildingId, roomId } = useParams();
  const room = mockRooms.find((r) => r.id === roomId);
  const building = mockBuildings.find((b) => b.id === buildingId);
  const [showInquiryForm, setShowInquiryForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    moveInDate: '',
  });

  if (!room || !building) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p>Unit not found</p>
        <Link to="/" className="text-blue-600 hover:underline">
          Back to buildings
        </Link>
      </div>
    );
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Inquiry submitted! We will contact you soon.');
    setShowInquiryForm(false);
    setFormData({ name: '', email: '', phone: '', message: '', moveInDate: '' });
  };

  const images = [
    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800&auto=format&fit=crop',
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-600 mb-6">
        <Link to="/" className="hover:text-blue-600">
          All Buildings
        </Link>
        <span>/</span>
        <Link to={`/building/${buildingId}`} className="hover:text-blue-600">
          {building.name}
        </Link>
        <span>/</span>
        <span className="text-gray-900">Unit {room.unitNumber}</span>
      </div>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        <div className="md:col-span-2 h-96 bg-gray-200 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={images[0]}
            alt={`Unit ${room.unitNumber}`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="h-64 bg-gray-200 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={images[1]}
            alt={`Unit ${room.unitNumber} - Interior`}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="h-64 bg-gray-200 rounded-lg overflow-hidden">
          <ImageWithFallback
            src={images[2]}
            alt={`Unit ${room.unitNumber} - Kitchen`}
            className="w-full h-full object-cover"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <div className="mb-4">
            {room.available ? (
              <span className="inline-block bg-green-500 text-white px-4 py-2 rounded-full text-sm mb-4">
                Available Now
              </span>
            ) : (
              <span className="inline-block bg-red-500 text-white px-4 py-2 rounded-full text-sm mb-4">
                Currently Rented
              </span>
            )}
          </div>

          <h1 className="text-3xl mb-2">Unit {room.unitNumber}</h1>
          <div className="flex items-center text-gray-600 mb-1">
            <Building2 className="w-5 h-5 mr-2" />
            <span className="text-lg">{building.name}</span>
          </div>
          <div className="flex items-center text-gray-600 mb-4">
            <MapPin className="w-5 h-5 mr-2" />
            <span>
              {building.address}, {building.city}, {building.state} {building.zipCode}
            </span>
          </div>

          <div className="flex gap-6 mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center gap-2">
              <Bed className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Bedrooms</p>
                <p className="font-semibold">{room.bedrooms}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Bath className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Bathrooms</p>
                <p className="font-semibold">{room.bathrooms}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Maximize className="w-5 h-5 text-gray-600" />
              <div>
                <p className="text-sm text-gray-600">Square Feet</p>
                <p className="font-semibold">{room.squareFeet}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div>
                <p className="text-sm text-gray-600">Floor</p>
                <p className="font-semibold">{room.floor}</p>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="mb-8">
            <h2 className="text-2xl mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{room.description}</p>
          </div>

          {/* Unit Amenities */}
          <div className="mb-8">
            <h2 className="text-2xl mb-4">Unit Features</h2>
            <div className="grid grid-cols-2 gap-3">
              {room.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-green-500" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Building Amenities */}
          <div className="mb-8">
            <h2 className="text-2xl mb-4">Building Amenities</h2>
            <div className="grid grid-cols-2 gap-3">
              {building.amenities.map((amenity, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Check className="w-5 h-5 text-blue-500" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="mb-8">
            <h2 className="text-2xl mb-4">Location</h2>
            <div className="bg-gray-100 rounded-lg p-8 h-64 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                <p className="text-gray-600">Map view</p>
                <p className="text-sm text-gray-500">
                  {building.latitude}, {building.longitude}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-gray-200 rounded-lg p-6 sticky top-24">
            <div className="mb-6">
              <p className="text-gray-600 text-sm mb-2">Monthly Rent</p>
              <p className="text-4xl">${room.price.toLocaleString()}</p>
            </div>

            {room.available ? (
              <>
                <button
                  onClick={() => setShowInquiryForm(!showInquiryForm)}
                  className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors mb-3"
                >
                  Schedule a Tour
                </button>
                <button className="w-full border border-blue-600 text-blue-600 py-3 rounded-lg hover:bg-blue-50 transition-colors">
                  Apply Now
                </button>
              </>
            ) : (
              <button
                disabled
                className="w-full bg-gray-300 text-gray-600 py-3 rounded-lg cursor-not-allowed"
              >
                Currently Unavailable
              </button>
            )}

            <div className="mt-6 pt-6 border-t border-gray-200">
              <h3 className="font-semibold mb-4">Contact Property Manager</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-gray-600">
                  <Phone className="w-5 h-5" />
                  <span>(555) 123-4567</span>
                </div>
                <div className="flex items-center gap-3 text-gray-600">
                  <Mail className="w-5 h-5" />
                  <span>info@pepitosapartment.com</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-gray-200">
              <Link
                to={`/building/${buildingId}`}
                className="text-blue-600 hover:text-blue-700 text-sm"
              >
                ← View all units in {building.name}
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Inquiry Form Modal */}
      {showInquiryForm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-2xl mb-4">Schedule a Tour</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone
                </label>
                <input
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Move-in Date
                </label>
                <input
                  type="date"
                  required
                  value={formData.moveInDate}
                  onChange={(e) => setFormData({ ...formData, moveInDate: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Message
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <div className="flex gap-3">
                <button
                  type="submit"
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
                >
                  Submit
                </button>
                <button
                  type="button"
                  onClick={() => setShowInquiryForm(false)}
                  className="flex-1 border border-gray-300 py-2 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
