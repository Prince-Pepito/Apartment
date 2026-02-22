import { useState } from 'react';
import { Building2, Users, Wrench, DollarSign, Plus, Search, Edit, Trash2 } from 'lucide-react';
import { mockBuildings, mockRooms, mockMaintenanceRequests, mockTransactions } from '../data/mockData';

export function AdminPanel() {
  const [activeTab, setActiveTab] = useState<'buildings' | 'rooms' | 'tenants' | 'maintenance' | 'payments'>('buildings');
  const [searchTerm, setSearchTerm] = useState('');

  const tabs = [
    { id: 'buildings', label: 'Buildings', icon: Building2, count: mockBuildings.length },
    { id: 'rooms', label: 'Units', icon: Building2, count: mockRooms.length },
    { id: 'tenants', label: 'Tenants', icon: Users, count: 12 },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench, count: mockMaintenanceRequests.length },
    { id: 'payments', label: 'Payments', icon: DollarSign, count: mockTransactions.length },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Admin Management Panel</h1>
          <p className="text-gray-600">Manage properties, tenants, and operations</p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Buildings</p>
                <p className="text-3xl mt-1">{mockBuildings.length}</p>
              </div>
              <div className="bg-blue-100 p-3 rounded-lg">
                <Building2 className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Total Units</p>
                <p className="text-3xl mt-1">{mockRooms.length}</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <Building2 className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Pending Requests</p>
                <p className="text-3xl mt-1">
                  {mockMaintenanceRequests.filter(r => r.status === 'pending').length}
                </p>
              </div>
              <div className="bg-orange-100 p-3 rounded-lg">
                <Wrench className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-sm p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">Monthly Revenue</p>
                <p className="text-3xl mt-1">$18.5K</p>
              </div>
              <div className="bg-purple-100 p-3 rounded-lg">
                <DollarSign className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg shadow-sm mb-6">
          <div className="border-b border-gray-200">
            <nav className="flex -mb-px">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center gap-2 px-6 py-4 border-b-2 transition-colors ${
                      activeTab === tab.id
                        ? 'border-blue-600 text-blue-600'
                        : 'border-transparent text-gray-600 hover:text-gray-900 hover:border-gray-300'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    {tab.label}
                    <span className="bg-gray-100 px-2 py-1 rounded-full text-xs">{tab.count}</span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          {/* Buildings Tab */}
          {activeTab === 'buildings' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl">Building Management</h2>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  <Plus className="w-5 h-5" />
                  Add Building
                </button>
              </div>

              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search buildings..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Building Name</th>
                      <th className="text-left py-3 px-4">Location</th>
                      <th className="text-left py-3 px-4">Total Units</th>
                      <th className="text-left py-3 px-4">Available</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockBuildings.map((building) => (
                      <tr key={building.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <p className="font-medium">{building.name}</p>
                        </td>
                        <td className="py-3 px-4">{building.city}, {building.state}</td>
                        <td className="py-3 px-4">{building.totalUnits}</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
                            {building.availableUnits} available
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Rooms/Units Tab */}
          {activeTab === 'rooms' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl">Unit Management</h2>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  <Plus className="w-5 h-5" />
                  Add Unit
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Unit Number</th>
                      <th className="text-left py-3 px-4">Building</th>
                      <th className="text-left py-3 px-4">Bedrooms</th>
                      <th className="text-left py-3 px-4">Price</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockRooms.map((room) => {
                      const building = mockBuildings.find(b => b.id === room.buildingId);
                      return (
                        <tr key={room.id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-medium">Unit {room.unitNumber}</p>
                              <p className="text-sm text-gray-600">{room.bedrooms} bed • {room.bathrooms} bath</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">{building?.name}</td>
                          <td className="py-3 px-4">{room.bedrooms}</td>
                          <td className="py-3 px-4 font-semibold">${room.price.toLocaleString()}/mo</td>
                          <td className="py-3 px-4">
                            <span
                              className={`px-3 py-1 rounded-full text-sm ${
                                room.available
                                  ? 'bg-green-100 text-green-700'
                                  : 'bg-red-100 text-red-700'
                              }`}
                            >
                              {room.available ? 'Available' : 'Rented'}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex gap-2">
                              <button className="text-blue-600 hover:text-blue-700">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="text-red-600 hover:text-red-700">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Tenants Tab */}
          {activeTab === 'tenants' && (
            <div>
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl">Tenant Management</h2>
                <button className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  <Plus className="w-5 h-5" />
                  Add Tenant
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Name</th>
                      <th className="text-left py-3 px-4">Property</th>
                      <th className="text-left py-3 px-4">Lease Period</th>
                      <th className="text-left py-3 px-4">Rent</th>
                      <th className="text-left py-3 px-4">Status</th>
                      <th className="text-left py-3 px-4">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...Array(5)].map((_, i) => (
                      <tr key={i} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">
                          <div>
                            <p className="font-medium">John Smith</p>
                            <p className="text-sm text-gray-600">john@email.com</p>
                          </div>
                        </td>
                        <td className="py-3 px-4">Modern Downtown Apartment</td>
                        <td className="py-3 px-4">12/15/2025 - 12/15/2026</td>
                        <td className="py-3 px-4 font-semibold">$2,500/mo</td>
                        <td className="py-3 px-4">
                          <span className="px-3 py-1 rounded-full text-sm bg-green-100 text-green-700">
                            Active
                          </span>
                        </td>
                        <td className="py-3 px-4">
                          <div className="flex gap-2">
                            <button className="text-blue-600 hover:text-blue-700">
                              <Edit className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-700">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Maintenance Tab */}
          {activeTab === 'maintenance' && (
            <div>
              <h2 className="text-2xl mb-6">Maintenance Requests</h2>

              <div className="space-y-4">
                {mockMaintenanceRequests.map((request) => (
                  <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg">{request.title}</h3>
                        <p className="text-gray-600 mt-1">{request.description}</p>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm whitespace-nowrap ml-4 ${
                          request.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : request.status === 'in-progress'
                            ? 'bg-blue-100 text-blue-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {request.status}
                      </span>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-500 mt-3">
                      <span>Priority: <span className={`font-medium capitalize ${
                        request.priority === 'high' ? 'text-red-600' :
                        request.priority === 'medium' ? 'text-orange-600' :
                        'text-gray-600'
                      }`}>{request.priority}</span></span>
                      <span>Submitted: {new Date(request.dateSubmitted).toLocaleDateString()}</span>
                    </div>
                    {request.status !== 'completed' && (
                      <div className="mt-4 flex gap-2">
                        <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm">
                          Mark In Progress
                        </button>
                        <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 text-sm">
                          Mark Completed
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Payments Tab */}
          {activeTab === 'payments' && (
            <div>
              <h2 className="text-2xl mb-6">Payment History</h2>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Tenant</th>
                      <th className="text-left py-3 px-4">Property</th>
                      <th className="text-left py-3 px-4">Type</th>
                      <th className="text-left py-3 px-4">Amount</th>
                      <th className="text-left py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTransactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{new Date(transaction.date).toLocaleDateString()}</td>
                        <td className="py-3 px-4">John Smith</td>
                        <td className="py-3 px-4">Modern Downtown Apartment</td>
                        <td className="py-3 px-4 capitalize">{transaction.type}</td>
                        <td className="py-3 px-4 font-semibold">${transaction.amount.toLocaleString()}</td>
                        <td className="py-3 px-4">
                          <span
                            className={`px-3 py-1 rounded-full text-sm ${
                              transaction.status === 'completed'
                                ? 'bg-green-100 text-green-700'
                                : transaction.status === 'pending'
                                ? 'bg-yellow-100 text-yellow-700'
                                : 'bg-red-100 text-red-700'
                            }`}
                          >
                            {transaction.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}