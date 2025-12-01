import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Contact form submitted:", formData);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* NAVBAR */}
      <header className="bg-white/70 backdrop-blur-md shadow sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex justify-between items-center py-5">
            <h1 className="text-3xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-400 text-transparent bg-clip-text">
              UHAS
            </h1>
            <nav className="hidden md:flex space-x-8 font-medium text-gray-700">
              <Link className="hover:text-blue-600 transition" to="/">
                Home
              </Link>
              <Link className="hover:text-blue-600 transition" to="/about">
                About
              </Link>
              <Link className="hover:text-blue-600 transition" to="/register">
                Register
              </Link>
              <Link
                className="px-5 py-2 rounded-xl bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition flex items-center"
                to="/login"
              >
                Login
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* HERO */}
      <main className="max-w-7xl mx-auto px-6 py-24 lg:py-32">
        <div className="text-center">
          <h2 className="text-4xl sm:text-5xl font-extrabold text-gray-900 leading-tight">
            Contact <span className="text-blue-600">Us</span>
          </h2>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Reach out to our support team for inquiries, assistance, or feedback.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* CONTACT FORM */}
          <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition">
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Send us a message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
              <textarea
                name="message"
                rows={5}
                placeholder="Your Message..."
                value={formData.message}
                onChange={handleChange}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 shadow-sm focus:ring-blue-500 focus:border-blue-500 outline-none"
                required
              />
              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold shadow hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* CONTACT INFO */}
          <div className="space-y-6">
            <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition flex flex-col gap-4">
              <h3 className="text-2xl font-semibold text-gray-900 mb-2">Contact Information</h3>
              <div className="flex items-center gap-3 text-gray-700">
                <Mail className="text-blue-600" />
                <span>support@uhasonline.rw</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <Phone className="text-blue-600" />
                <span>+250 788 123 456</span>
              </div>
              <div className="flex items-center gap-3 text-gray-700">
                <MapPin className="text-blue-600" />
                <span>KG 123 St, Kigali, Rwanda</span>
              </div>
            </div>

            <div className="bg-white/80 backdrop-blur-md p-8 rounded-3xl shadow-lg border border-gray-100 hover:shadow-xl transition">
              <h3 className="text-2xl font-semibold text-gray-900 mb-4">Support Hours</h3>
              <ul className="text-gray-600 space-y-1">
                <li>Monday - Friday: 8:00 AM - 6:00 PM</li>
                <li>Saturday: 9:00 AM - 4:00 PM</li>
                <li>Sunday: Closed</li>
              </ul>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Contact;
