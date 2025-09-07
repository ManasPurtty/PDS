import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function BeneficiaryLogin() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // Directly navigate to beneficiary dashboard without backend
    navigate("/beneficiary/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-100 via-green-50 to-blue-200">
      <form onSubmit={handleSubmit} className="bg-white p-10 rounded-3xl shadow-2xl w-full max-w-md border border-blue-100">
        <h2 className="text-3xl font-extrabold mb-8 text-blue-700 text-center tracking-tight drop-shadow">Beneficiary Login</h2>
        <input
          type="text"
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          className="w-full mb-6 px-5 py-3 border-2 border-blue-300 focus:border-blue-600 rounded-xl text-blue-900 bg-blue-50 shadow placeholder:text-blue-400 focus:ring-2 focus:ring-blue-200 outline-none transition"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          className="w-full mb-8 px-5 py-3 border-2 border-green-300 focus:border-green-600 rounded-xl text-green-900 bg-green-50 shadow placeholder:text-green-400 focus:ring-2 focus:ring-green-200 outline-none transition"
          required
        />
        <button
          type="submit"
          className="w-full bg-gradient-to-r from-blue-600 to-green-500 text-white py-3 rounded-xl font-bold shadow-lg hover:from-blue-700 hover:to-green-600 transition"
        >
          Login
        </button>
      </form>
    </div>
  );
}

export default BeneficiaryLogin;
