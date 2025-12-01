import React from 'react';

const ChwMissed: React.FC = () => {
  const missedAppointments = [
    { id: 1, name: 'Alice Brown', category: 'Pregnancy', lastVisit: '2024-01-10', reason: 'No show' },
    { id: 2, name: 'Charlie Davis', category: 'Vaccination', lastVisit: '2024-01-08', reason: 'Transportation issue' },
    { id: 3, name: 'Eva Green', category: 'Chronic illness', lastVisit: '2024-01-05', reason: 'Forgot appointment' },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">UHAS - CHW Missed Appointments</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/chw" className="text-gray-500 hover:text-gray-900">Dashboard</a>
              <a href="/chw/appointments" className="text-gray-500 hover:text-gray-900">Appointments</a>
              <a href="/chw/emergencies" className="text-gray-500 hover:text-gray-900">Emergencies</a>
              <a href="/chw/reports" className="text-gray-500 hover:text-gray-900">Reports</a>
              <a href="/chw/profile" className="text-gray-500 hover:text-gray-900">Profile</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h2 className="text-3xl font-bold text-gray-900">Missed Appointments</h2>
            <p className="mt-2 text-sm text-gray-600">Follow up with patients who missed their appointments.</p>

            <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {missedAppointments.map((appointment) => (
                  <li key={appointment.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-indigo-600 truncate">{appointment.name}</p>
                        <div className="ml-2 flex-shrink-0 flex space-x-2">
                          <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded text-xs">
                            Mark Visited
                          </button>
                          <button className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-1 px-2 rounded text-xs">
                            Follow-up Done
                          </button>
                          <button className="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded text-xs">
                            Referred
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {appointment.category} - Last visit: {appointment.lastVisit}
                          </p>
                        </div>
                        <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                          <p>Reason: {appointment.reason}</p>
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

export default ChwMissed;
