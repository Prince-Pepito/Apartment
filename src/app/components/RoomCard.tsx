import { Link } from 'react-router';
import { Bed, Bath, Maximize, DollarSign, MapPin } from 'lucide-react';
import { Room } from '../data/mockData';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface RoomCardProps {
  room: Room;
  buildingName?: string;
}

export function RoomCard({ room, buildingName }: RoomCardProps) {
  const imageUrl = `https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&auto=format&fit=crop`;

  return (
    <Link
      to={`/building/${room.buildingId}/room/${room.id}`}
      className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow"
    >
      <div className="relative h-48 bg-gray-200">
        <ImageWithFallback
          src={imageUrl}
          alt={`Unit ${room.unitNumber}`}
          className="w-full h-full object-cover"
        />
        {room.available ? (
          <span className="absolute top-4 right-4 bg-green-500 text-white px-3 py-1 rounded-full text-sm">
            Available
          </span>
        ) : (
          <span className="absolute top-4 right-4 bg-red-500 text-white px-3 py-1 rounded-full text-sm">
            Rented
          </span>
        )}
        <div className="absolute bottom-4 left-4 bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold">
          ${room.price.toLocaleString()}/mo
        </div>
      </div>

      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-xl">Unit {room.unitNumber}</h3>
          <span className="text-sm text-gray-600">Floor {room.floor}</span>
        </div>

        {buildingName && (
          <div className="flex items-center text-gray-600 mb-3">
            <MapPin className="w-4 h-4 mr-1" />
            <span className="text-sm">{buildingName}</span>
          </div>
        )}

        <div className="flex gap-4 text-gray-700 mb-3 pb-3 border-b border-gray-200">
          <div className="flex items-center gap-1">
            <Bed className="w-4 h-4" />
            <span className="text-sm">{room.bedrooms} Bed</span>
          </div>
          <div className="flex items-center gap-1">
            <Bath className="w-4 h-4" />
            <span className="text-sm">{room.bathrooms} Bath</span>
          </div>
          <div className="flex items-center gap-1">
            <Maximize className="w-4 h-4" />
            <span className="text-sm">{room.squareFeet} sqft</span>
          </div>
        </div>

        <p className="text-gray-600 text-sm mb-3 line-clamp-2">
          {room.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {room.amenities.slice(0, 2).map((amenity, index) => (
            <span
              key={index}
              className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-xs"
            >
              {amenity}
            </span>
          ))}
          {room.amenities.length > 2 && (
            <span className="text-gray-500 text-xs py-1">
              +{room.amenities.length - 2} more
            </span>
          )}
        </div>
      </div>
    </Link>
  );
}
