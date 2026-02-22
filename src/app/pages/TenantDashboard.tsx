import { useState } from 'react';
import { Home, CreditCard, Wrench, FileText, Calendar, DollarSign } from 'lucide-react';
import { mockTenant, mockTransactions, mockMaintenanceRequests, mockBuildings, mockRooms } from '../data/mockData';
import { PaymentModal } from '../components/PaymentModal';
import { MaintenanceRequestForm } from '../components/MaintenanceRequestForm';

export function TenantDashboard() {
  const [activeTab, setActiveTab] = useState<'overview' | 'payments' | 'maintenance' | 'lease'>('overview');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showMaintenanceForm, setShowMaintenanceForm] = useState(false);

  const building = mockBuildings.find((b) => b.id === mockTenant.buildingId);
  const room = mockRooms.find((r) => r.id === mockTenant.roomId);
  const nextPaymentDue = new Date('2026-03-01');
  const daysUntilDue = Math.ceil((nextPaymentDue.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));

  const tabs = [
    { id: 'overview', label: 'Overview', icon: Home },
    { id: 'payments', label: 'Payments', icon: CreditCard },
    { id: 'maintenance', label: 'Maintenance', icon: Wrench },
    { id: 'lease', label: 'Lease Info', icon: FileText },
  ] as const;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl mb-2">Welcome back, {mockTenant.name}!</h1>
          <p className="text-gray-600">Manage your rental account and property details</p>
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
                  </button>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Overview Tab */}
        {activeTab === 'overview' && (
          <div className="space-y-6">
            {/* Payment Alert */}
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <div className="flex items-start gap-4">
                <div className="bg-blue-600 text-white p-3 rounded-lg">
                  <DollarSign className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="font-semibold text-lg mb-1">Next Payment Due</h3>
                  <p className="text-gray-600 mb-4">
                    ${mockTenant.rentAmount.toLocaleString()} due on {nextPaymentDue.toLocaleDateString()} ({daysUntilDue} days)
                  </p>
                  <button
                    onClick={() => setShowPaymentModal(true)}
                    className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                  >
                    Pay Now
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-green-100 p-3 rounded-lg">
                    <Home className="w-6 h-6 text-green-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Current Unit</p>
                    <p className="font-semibold">{building?.name} - Unit {room?.unitNumber}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-purple-100 p-3 rounded-lg">
                    <Calendar className="w-6 h-6 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Lease Expires</p>
                    <p className="font-semibold">{new Date(mockTenant.leaseEnd).toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-orange-100 p-3 rounded-lg">
                    <Wrench className="w-6 h-6 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-gray-600 text-sm">Open Requests</p>
                    <p className="font-semibold">
                      {mockMaintenanceRequests.filter((r) => r.status !== 'completed').length}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl mb-4">Recent Activity</h2>
              <div className="space-y-4">
                {mockTransactions.slice(0, 3).map((transaction) => (
                  <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-gray-100 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${transaction.status === 'completed' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                      <div>
                        <p className="font-medium">{transaction.description}</p>
                        <p className="text-sm text-gray-600">{new Date(transaction.date).toLocaleDateString()}</p>
                      </div>
                    </div>
                    <p className="font-semibold">${transaction.amount.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Payments Tab */}
        {activeTab === 'payments' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl">Payment History</h2>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Make Payment
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4">Date</th>
                      <th className="text-left py-3 px-4">Description</th>
                      <th className="text-left py-3 px-4">Type</th>
                      <th className="text-left py-3 px-4">Amount</th>
                      <th className="text-left py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {mockTransactions.map((transaction) => (
                      <tr key={transaction.id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4">{new Date(transaction.date).toLocaleDateString()}</td>
                        <td className="py-3 px-4">{transaction.description}</td>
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
          </div>
        )}

        {/* Maintenance Tab */}
        {activeTab === 'maintenance' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl">Maintenance Requests</h2>
                <button
                  onClick={() => setShowMaintenanceForm(true)}
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
                >
                  Submit Request
                </button>
              </div>

              <div className="space-y-4">
                {mockMaintenanceRequests.map((request) => (
                  <div key={request.id} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-lg">{request.title}</h3>
                      <span
                        className={`px-3 py-1 rounded-full text-sm ${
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
                    <p className="text-gray-600 mb-3">{request.description}</p>
                    <div className="flex gap-4 text-sm text-gray-500">
                      <span>Priority: <span className="capitalize font-medium">{request.priority}</span></span>
                      <span>Submitted: {new Date(request.dateSubmitted).toLocaleDateString()}</span>
                      {request.dateCompleted && (
                        <span>Completed: {new Date(request.dateCompleted).toLocaleDateString()}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Lease Tab */}
        {activeTab === 'lease' && (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="text-xl mb-6">Lease Information</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-600">Building</label>
                  <p className="font-semibold text-lg">{building?.name}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Unit Number</label>
                  <p className="font-semibold text-lg">{room?.unitNumber}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Address</label>
                  <p className="font-semibold text-lg">
                    {building?.address}, {building?.city}, {building?.state}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Lease Start Date</label>
                  <p className="font-semibold text-lg">
                    {new Date(mockTenant.leaseStart).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Lease End Date</label>
                  <p className="font-semibold text-lg">
                    {new Date(mockTenant.leaseEnd).toLocaleDateString()}
                  </p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Monthly Rent</label>
                  <p className="font-semibold text-lg">${mockTenant.rentAmount.toLocaleString()}</p>
                </div>
                <div>
                  <label className="text-sm text-gray-600">Contact Information</label>
                  <p className="font-semibold text-lg">{mockTenant.email}</p>
                  <p className="text-gray-600">{mockTenant.phone}</p>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-gray-200">
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 mr-3">
                  Download Lease Agreement
                </button>
                <button className="border border-blue-600 text-blue-600 px-6 py-2 rounded-lg hover:bg-blue-50">
                  Request Lease Renewal
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {showPaymentModal && <PaymentModal onClose={() => setShowPaymentModal(false)} />}
      {showMaintenanceForm && <MaintenanceRequestForm onClose={() => setShowMaintenanceForm(false)} />}
    </div>
  );
}