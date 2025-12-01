import React from 'react';

const ChwAppointments: React.FC = () => {
  const appointments = [
    { id: 1, patient: 'Alice Brown', category: 'Pregnancy', date: '2024-01-15', time: '10:00 AM', status: 'Scheduled' },
    { id: 2, patient: 'Charlie Davis', category: 'Vaccination', date: '2024-01-16', time: '2:00 PM', status: 'Scheduled' },
    { id: 3, patient: 'Eva Green', category: 'Chronic illness', date: '2024-01-17', time: '11:00 AM', status: 'Scheduled' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Scheduled': return 'bg-blue-100 text-blue-800';
      case 'Completed': return 'bg-green-100 text-green-800';
      case 'Missed': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">UHAS - CHW Appointments</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/chw" className="text-gray-500 hover:text-gray-900">Dashboard</a>
              <a href="/chw/missed" className="text-gray-500 hover:text-gray-900">Missed</a>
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
            <h2 className="text-3xl font-bold text-gray-900">Upcoming Appointments</h2>
            <p className="mt-2 text-sm text-gray-600">Manage your scheduled appointments.</p>

            <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-md">
              <ul className="divide-y divide-gray-200">
                {appointments.map((appointment) => (
                  <li key={appointment.id}>
                    <div className="px-4 py-4 sm:px-6">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-indigo-600 truncate">{appointment.patient}</p>
                        <div className="ml-2 flex-shrink-0 flex space-x-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            {appointment.status}
                          </span>
                          <button className="bg-green-500 hover:bg-green-700 text-white font-bold py-1 px-2 rounded text-xs">
                            Mark Complete
                          </button>
                        </div>
                      </div>
                      <div className="mt-2 sm:flex sm:justify-between">
                        <div className="sm:flex">
                          <p className="flex items-center text-sm text-gray-500">
                            {appointment.category} - {appointment.date} at {appointment.time}
                          </p>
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

export default ChwAppointments;
