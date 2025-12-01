import React, { useState } from 'react';

const ChwReports: React.FC = () => {
  const [selectedPatient, setSelectedPatient] = useState('');
  const [reportType, setReportType] = useState('');
  const [notes, setNotes] = useState('');

  const patients = [
    { id: 1, name: 'Alice Brown' },
    { id: 2, name: 'Charlie Davis' },
    { id: 3, name: 'Eva Green' },
  ];

  const reportTypes = [
    'Visited',
    'Follow-up Done',
    'Referred to Health Center'
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Save report to mock data
    console.log('Report submitted:', { selectedPatient, reportType, notes });
    // Reset form
    setSelectedPatient('');
    setReportType('');
    setNotes('');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">UHAS - CHW Reports</h1>
            </div>
            <nav className="hidden md:flex space-x-8">
              <a href="/chw" className="text-gray-500 hover:text-gray-900">Dashboard</a>
              <a href="/chw/appointments" className="text-gray-500 hover:text-gray-900">Appointments</a>
              <a href="/chw/missed" className="text-gray-500 hover:text-gray-900">Missed</a>
              <a href="/chw/emergencies" className="text-gray-500 hover:text-gray-900">Emergencies</a>
              <a href="/chw/profile" className="text-gray-500 hover:text-gray-900">Profile</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <div className="px-4 py-6 sm:px-0">
            <h2 className="text-3xl font-bold text-gray-900">Follow-up Reports</h2>
            <p className="mt-2 text-sm text-gray-600">Record follow-up actions for patients.</p>

            <div className="mt-8 bg-white shadow overflow-hidden sm:rounded-md">
              <form onSubmit={handleSubmit} className="p-6">
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="patient" className="block text-sm font-medium text-gray-700">
                      Select Patient
                    </label>
                    <select
                      id="patient"
                      name="patient"
                      value={selectedPatient}
                      onChange={(e) => setSelectedPatient(e.target.value)}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Choose a patient</option>
                      {patients.map((patient) => (
                        <option key={patient.id} value={patient.id}>
                          {patient.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="reportType" className="block text-sm font-medium text-gray-700">
                      Report Type
                    </label>
                    <select
                      id="reportType"
                      name="reportType"
                      value={reportType}
                      onChange={(e) => setReportType(e.target.value)}
                      className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                      required
                    >
                      <option value="">Select report type</option>
                      {reportTypes.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="mt-6">
                  <label htmlFor="notes" className="block text-sm font-medium text-gray-700">
                    Notes
                  </label>
                  <textarea
                    id="notes"
                    name="notes"
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500"
                    placeholder="Enter follow-up notes..."
                  />
                </div>
                <div className="mt-6">
                  <button
                    type="submit"
                    className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                  >
                    Submit Report
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ChwReports;
