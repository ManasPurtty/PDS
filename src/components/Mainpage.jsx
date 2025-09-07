
import React from 'react';
import { Link } from 'react-router-dom';

function Mainpage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-green-100 flex flex-col">
      {/* Hero Section */}
  <section className="flex flex-col justify-center items-center text-center px-4 pt-32 pb-20 min-h-[60vh] md:min-h-[70vh] bg-gradient-to-br from-blue-100 to-blue-200">
        {/* <img src="" alt="PDS Logo" className="w-24 h-24 mb-4 mx-auto" /> */}
        <h1 className="text-4xl md:text-6xl font-extrabold text-blue-700 mb-4 drop-shadow-lg">
          Public Distribution System
        </h1>
        <p className="text-lg md:text-2xl text-gray-700 max-w-2xl mx-auto mb-8">
          Empowering communities by ensuring food security and transparency. Access your monthly ration, check shop availability, and manage your entitlements with ease.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <Link to="/beneficiary/login" className="px-8 py-3 bg-blue-600 text-white rounded-lg font-semibold shadow hover:bg-blue-700 transition">Beneficiary Login</Link>
          <Link to="/shopkeeper/login" className="px-8 py-3 bg-green-600 text-white rounded-lg font-semibold shadow hover:bg-green-700 transition">Shopkeeper Login</Link>
          <Link to="/about" className="px-8 py-3 bg-white border border-blue-600 text-blue-700 rounded-lg font-semibold shadow hover:bg-blue-50 transition">Learn More</Link>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white py-10 px-4 shadow-inner">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold text-blue-800 mb-4">What is the Public Distribution System?</h2>
          <p className="text-gray-700 text-lg mb-6">
            The Public Distribution System (PDS) is a government initiative to provide essential food grains and commodities to eligible citizens at subsidized rates. Through a network of fair price shops, PDS ensures that no one goes hungry and every family receives their entitled quota efficiently and transparently.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
            <div className="bg-blue-50 rounded-xl p-6 shadow text-left">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">For Beneficiaries</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>View and track your monthly ration quota</li>
                <li>Find nearby ration shops and check stock availability</li>
                <li>Transparent record of your purchases and entitlements</li>
              </ul>
            </div>
            <div className="bg-green-50 rounded-xl p-6 shadow text-left">
              <h3 className="text-xl font-semibold text-green-700 mb-2">For Shopkeepers</h3>
              <ul className="list-disc list-inside text-gray-700 space-y-1">
                <li>Update and manage ration stock in real-time</li>
                <li>Provide shop details and availability to beneficiaries</li>
                <li>Ensure fair and transparent distribution</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm mt-auto">
        &copy; {new Date().getFullYear()} Public Distribution System. All rights reserved.
      </footer>
    </div>
  );
}

export default Mainpage;
