import React from 'react';

const HospitalAmbulance: React.FC = () => {
  const emergencies = [
    { id: 1, patient: 'Alice Brown', location: 'Gasabo Sector', severity: 'High', status: 'Pending', time: '10:30 AM' },
    { id: 2, patient: 'Charlie Davis', location: 'Kicukiro Sector', severity: 'Medium', status: 'On the way', time: '9:45 AM' },
    { id: 3, patient: 'Eva Green', location: 'Nyarugenge Sector', severity: 'Low', status: 'Resolved', time: '8:15 AM' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Pending': return 'bg-gray-100 text-gray-800';
      case 'On the way': return 'bg-blue-100 text-blue-800';
      case 'Resolved': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">UHAS - Ambulance Management</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/hospital" className="text-gray-500 hover:text-gray-900">Dashboard</a>
              <a href="/hospital/coverage" className="text-gray-500 hover:text-gray-900">Coverage</a>
              <a href="/hospital/chw-performance" className="text-gray-500 hover:text-gray-900">CHW Performance</a>
              <a href="/hospital/appointments" className="text-gray-500 hover:text-gray-900">Appointments</a>
              <a href="/hospital/reports" className="text-gray-500 hover:text-gray-900">Reports</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h2 className="text-3xl font-bold text-gray-900">Emergency Ambulance Requests</h2>
            <p className="mt-2 text-sm text-gray-600">Manage ambulance dispatches for emergency situations.</p>

            <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {emergencies.map((emergency) => (
                  <li key={emergency.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-indigo-600 truncate">{emergency.patient}</p>
                        <div className="ml-2 flex-shrink-0 flex space-x-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(emergency.severity)}`}>
                            {emergency.severity}
                          </span>
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(emergency.status)}`}>
                            {emergency.status}
                          </span>
                          {emergency.status === 'Pending' && (
                            <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-xs">
                              Assign Ambulance
                            </button>
                          )}
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            Location: {emergency.location}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>Time: {emergency.time}</p>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default HospitalAmbulance;
