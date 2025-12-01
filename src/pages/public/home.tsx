import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* ================== NAVBAR ================== */}
      <header className="bg-white/70 backdrop-blur-md shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-5">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-400 text-transparent bg-clip-text tracking-tight">
              UHAS
            </h1>

            <nav className="hidden md:flex space-x-10 font-medium">
              <Link className="hover:text-blue-600 transition" to="/about">
                About
              </Link>
              <Link className="hover:text-blue-600 transition" to="/contact">
                Contact
              </Link>
              <Link className="hover:text-blue-600 transition" to="/register">
                Register
              </Link>
              <Link className="hover:text-blue-600 transition" to="/login">
                Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* ================== HERO SECTION ================== */}
      <main>
        <section className="max-w-7xl mx-auto px-6 py-24 lg:py-32 grid lg:grid-cols-2 gap-10 items-center">
          
          {/* Text */}
          <div>
            <h2 className="text-5xl md:text-6xl font-extrabold leading-tight text-gray-900">
              Umurinzi Health <br />
              <span className="bg-gradient-to-r from-blue-600 to-blue-400 text-transparent bg-clip-text">
                Alert System
              </span>
            </h2>

            <p className="mt-5 text-lg text-gray-600 max-w-xl">
              A smart digital platform connecting community health workers, 
              patients, and medical facilities to improve health outcomes 
              across Rwanda.
            </p>

            {/* Buttons */}
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/register"
                className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-xl shadow-md hover:bg-blue-700 transition flex items-center gap-2"
              >
                Register Now <ArrowRight size={20} />
              </Link>

              <Link
                to="/about"
                className="px-8 py-3 bg-white border border-gray-300 text-gray-700 font-semibold rounded-xl shadow-sm hover:bg-gray-50 transition"
              >
                Learn More
              </Link>
            </div>
          </div>

          {/* Hero Illustration Placeholder */}
          <div className="hidden lg:block">
            <div className="w-full h-96 bg-gradient-to-br from-blue-200 to-blue-100 rounded-3xl shadow-lg flex items-center justify-center">
              <p className="text-blue-700 font-semibold opacity-70">
                (Health Illustration Here)
              </p>
            </div>
          </div>
        </section>

        {/* ================== HOW IT WORKS ================== */}
        <section className="py-20 bg-white border-t border-gray-100">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center">
              <h3 className="text-4xl font-extrabold text-gray-900">
                How It Works
              </h3>
              <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">
                UHAS streamlines communication between health workers, patients,
                and medical institutions.
              </p>
            </div>

            {/* Steps */}
            <div className="mt-16 grid md:grid-cols-3 gap-12">
              {/* Step 1 */}
              <div className="text-center p-8 rounded-2xl bg-blue-50 hover:bg-blue-100 transition shadow-sm">
                <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-full bg-blue-600 text-white text-xl font-bold">
                  1
                </div>
                <h4 className="mt-4 text-xl font-semibold text-gray-900">
                  Register
                </h4>
                <p className="mt-2 text-gray-600">
                  Patients register their medical information and preferences.
                </p>
              </div>

              {/* Step 2 */}
              <div className="text-center p-8 rounded-2xl bg-blue-50 hover:bg-blue-100 transition shadow-sm">
                <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-full bg-blue-600 text-white text-xl font-bold">
                  2
                </div>
                <h4 className="mt-4 text-xl font-semibold text-gray-900">
                  Monitor
                </h4>
                <p className="mt-2 text-gray-600">
                  CHWs monitor patient status, symptoms, and appointments.
                </p>
              </div>

              {/* Step 3 */}
              <div className="text-center p-8 rounded-2xl bg-blue-50 hover:bg-blue-100 transition shadow-sm">
                <div className="mx-auto h-14 w-14 flex items-center justify-center rounded-full bg-blue-600 text-white text-xl font-bold">
                  3
                </div>
                <h4 className="mt-4 text-xl font-semibold text-gray-900">
                  Respond
                </h4>
                <p className="mt-2 text-gray-600">
                  Health facilities receive alerts and take immediate action.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
