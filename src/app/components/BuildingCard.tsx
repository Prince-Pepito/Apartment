import { Link } from 'react-router';
import { MapPin, Building2, Home } from 'lucide-react';
import { Building } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface BuildingCardProps {
  building: Building;
}

export function BuildingCard({ building }: BuildingCardProps) {
  const imageUrl = `https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800&auto=format&fit=crop`;

  return (
    <Link
      to={`/building/${building.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="relative h-48 bg-gray-200">
        <ImageWithFallback
          src={imageUrl}
          alt={building.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
          {building.availableUnits} Units Available
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-start gap-2 mb-2">
          <Building2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-1" />
          <h3 className="text-xl">{building.name}</h3>
        </div>
        
        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">
            {building.address}, {building.city}, {building.state}
          </span>
        </div>

        <p className="text-gray-700 text-sm mb-4 line-clamp-2">
          {building.description}
        </p>

        <div className="flex items-center justify-between mb-3 pb-3 border-b border-gray-200">
          <div className="flex items-center gap-2 text-gray-700">
            <Home className="w-4 h-4" />
            <span className="text-sm">{building.totalUnits} Total Units</span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          {building.amenities.slice(0, 3).map((amenity, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
            >
              {amenity}
            </span>
          ))}
          {building.amenities.length > 3 && (
            <span className="text-gray-500 text-xs py-1">
              +{building.amenities.length - 3} more
            </span>
          )}
        </div>

        <button className="w-full mt-4 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors">
          View Available Units
        </button>
      </div>
    </Link>
  );
}
