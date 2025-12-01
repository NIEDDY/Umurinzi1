import React from "react";

const About: React.FC = () => {
  const beneficiaries = [
    { title: "Pregnant Women", desc: "Receive timely prenatal reminders and emergency assistance." },
    { title: "Children", desc: "Support with vaccination schedules and growth follow-up." },
    { title: "Chronic Disease Patients", desc: "Helps maintain medication adherence and health checks." },
    { title: "HIV/AIDS Patients", desc: "ART reminders and support services." },
    { title: "TB Patients", desc: "Continuous treatment monitoring and follow-ups." },
    { title: "NCD Patients", desc: "Management of hypertension and diabetes." },
  ];

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      {/* NAVBAR */}
      <header className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-5">
            <h1 className="text-3xl font-bold text-blue-600 tracking-wide">UHAS</h1>
            <nav className="hidden md:flex space-x-8 text-lg">
              <a href="/" className="text-gray-700 hover:text-blue-600 transition font-medium">Home</a>
              <a href="/contact" className="text-gray-700 hover:text-blue-600 transition font-medium">Contact</a>
              <a href="/register" className="text-gray-700 hover:text-blue-600 transition font-medium">Register</a>
              <a href="/login" className="text-white bg-blue-600 px-4 py-2 rounded-lg shadow hover:bg-blue-700 transition font-medium">Login</a>
            </nav>
          </div>
        </div>
      </header>

      <main>
        {/* HERO */}
        <div className="max-w-7xl mx-auto py-20 px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold leading-tight">
            About <span className="text-blue-600">Umurinzi Health Alert System</span>
          </h2>
          <p className="mt-5 max-w-2xl mx-auto text-lg text-gray-700">
            Our mission is to improve health outcomes in Rwanda by connecting communities with healthcare providers through inclusive and innovative technology.
          </p>
        </div>

        {/* PROBLEM & SOLUTION CARDS */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 gap-12 mt-12">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transition transform hover:-translate-y-1">
            <h3 className="text-2xl font-bold text-blue-600">The Problem</h3>
            <p className="mt-4 text-gray-700 leading-relaxed">
              Many Rwandan communities still struggle to access timely healthcare due to limited digital literacy, infrastructure, and communication gaps between patients, CHWs, and health centers—leading to preventable emergencies and delayed treatments.
            </p>
          </div>
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-200 hover:shadow-2xl transition transform hover:-translate-y-1">
            <h3 className="text-2xl font-bold text-blue-600">Our Solution</h3>
            <p className="mt-4 text-gray-700 leading-relaxed">
              UHAS bridges this gap by offering real-time alerts, appointment reminders, emergency reporting, and follow-up monitoring—across SMS, USSD, voice calls, mobile app, and CHW dashboards. A system built for everyone, including non-smartphone users.
            </p>
          </div>
        </div>

        {/* BENEFICIARIES */}
        <section className="mt-24 px-4 sm:px-6 lg:px-8">
          <h3 className="text-3xl font-extrabold text-center text-gray-900 mb-12">
            Who Benefits from UHAS?
          </h3>
          <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {beneficiaries.map((b, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 shadow-lg border border-gray-200 hover:shadow-2xl transition transform hover:-translate-y-1">
                <h4 className="text-lg font-semibold text-blue-600">{b.title}</h4>
                <p className="mt-2 text-gray-700">{b.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default About;
