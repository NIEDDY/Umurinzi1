import React from 'react';

const ChwEmergencies: React.FC = () => {
  const emergencies = [
    { id: 1, patient: 'Alice Brown', type: 'High Blood Pressure', severity: 'High', time: '2 hours ago', location: 'Gasabo Sector' },
    { id: 2, patient: 'Charlie Davis', type: 'Severe Headache', severity: 'Medium', time: '4 hours ago', location: 'Kicukiro Sector' },
    { id: 3, patient: 'Eva Green', type: 'Chest Pain', severity: 'High', time: '6 hours ago', location: 'Nyarugenge Sector' },
  ];

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'High': return 'bg-red-100 text-red-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'Low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">UHAS - Emergency Alerts</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/chw" className="text-gray-500 hover:text-gray-900">Dashboard</a>
              <a href="/chw/appointments" className="text-gray-500 hover:text-gray-900">Appointments</a>
              <a href="/chw/missed" className="text-gray-500 hover:text-gray-900">Missed</a>
              <a href="/chw/reports" className="text-gray-500 hover:text-gray-900">Reports</a>
              <a href="/chw/profile" className="text-gray-500 hover:text-gray-900">Profile</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h2 className="text-3xl font-bold text-gray-900">Emergency Alerts</h2>
            <p className="mt-2 text-sm text-gray-600">Real-time emergency notifications requiring immediate attention.</p>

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
                          <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-xs">
                            Respond
                          </button>
                          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-xs">
                            Call Ambulance
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {emergency.type} - {emergency.location}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>{emergency.time}</p>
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

export default ChwEmergencies;
