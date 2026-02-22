import { Bell, TrendingUp, AlertCircle, Info } from 'lucide-react';
import { mockAnnouncements } from '../data/mockData';

export function Announcements() {
  const getIcon = (type: string) => {
    switch (type) {
      case 'promotion':
        return <TrendingUp className="w-6 h-6" />;
      case 'urgent':
        return <AlertCircle className="w-6 h-6" />;
      case 'maintenance':
        return <Bell className="w-6 h-6" />;
      default:
        return <Info className="w-6 h-6" />;
    }
  };

  const getColor = (type: string) => {
    switch (type) {
      case 'promotion':
        return 'bg-green-100 text-green-700 border-green-200';
      case 'urgent':
        return 'bg-red-100 text-red-700 border-red-200';
      case 'maintenance':
        return 'bg-orange-100 text-orange-700 border-orange-200';
      default:
        return 'bg-blue-100 text-blue-700 border-blue-200';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-4xl mb-2">Announcements & Updates</h1>
          <p className="text-gray-600">Stay informed about property updates, maintenance, and special offers</p>
        </div>

        <div className="space-y-6">
          {mockAnnouncements.map((announcement) => (
            <div
              key={announcement.id}
              className={`bg-white border rounded-lg p-6 ${getColor(announcement.type)}`}
            >
              <div className="flex gap-4">
                <div className={`${getColor(announcement.type)} p-3 rounded-lg h-fit`}>
                  {getIcon(announcement.type)}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-2">
                    <h2 className="text-2xl">{announcement.title}</h2>
                    <span className="text-sm text-gray-600 whitespace-nowrap ml-4">
                      {new Date(announcement.date).toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-gray-700 leading-relaxed">{announcement.content}</p>
                  <div className="mt-4">
                    <span className="inline-block px-3 py-1 bg-white rounded-full text-sm capitalize">
                      {announcement.type}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className="mt-12 bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white">
          <div className="max-w-2xl mx-auto text-center">
            <Bell className="w-12 h-12 mx-auto mb-4" />
            <h2 className="text-3xl mb-4">Stay Updated</h2>
            <p className="text-blue-100 mb-6">
              Subscribe to receive announcements, maintenance updates, and exclusive promotions directly to your inbox.
            </p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900"
              />
              <button
                type="submit"
                className="bg-white text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 font-semibold"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
