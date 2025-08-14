import React, { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

export default function SignUpPage() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  // Basic client-side validation
  if (formData.password !== formData.confirmPassword) {
    alert("Passwords do not match!");
    return;
  }

  try {
    const response = await fetch('http://localhost:3000/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        name: formData.fullName,
        email: formData.email,
        password: formData.password,
      }),
      credentials: 'include', // If your backend sets cookies
    });

    const data = await response.json();

    if (response.ok) {
      alert(data.message || "Signup successful!");
      window.location.href = '/login'; // Redirect to login page
    }
     else {
      alert(data.message || "Signup failed!");
    }
  } catch (error) {
    alert("An error occurred. Please try again.");
    console.error(error);
  }
};

  return (
    <div className="min-h-screen flex">
      {/* Left Side - Illustration */}
      <div className="flex-1 bg-gradient-to-br from-emerald-500 to-slate-800 flex items-center justify-center p-8">
        <div className="relative">
          {/* Daily To-Do Board */}
          <div className="bg-slate-800 rounded-lg p-6 mb-8 border-2 border-cyan-400 shadow-lg">
            <h3 className="text-cyan-400 text-sm font-bold mb-4 text-center">DAILY TO-DO</h3>
            <div className="space-y-2">
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-pink-500 rounded"></div>
                <span className="text-white text-sm">Wake</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-yellow-400 rounded"></div>
                <span className="text-white text-sm">Eat</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-4 h-4 bg-blue-400 rounded"></div>
                <span className="text-white text-sm">Code</span>
              </div>
            </div>
          </div>
          
          {/* Characters */}
          <div className="flex items-end space-x-4">
            {/* Left Character */}
            <div className="relative">
              <div className="w-16 h-24 bg-emerald-400 rounded-t-full"></div>
              <div className="w-20 h-16 bg-white rounded-lg -mt-2"></div>
              <div className="w-8 h-12 bg-pink-300 mx-auto"></div>
              <div className="flex space-x-1 justify-center">
                <div className="w-6 h-8 bg-emerald-400 rounded"></div>
                <div className="w-6 h-8 bg-emerald-400 rounded"></div>
              </div>
            </div>
            
            {/* Right Character */}
            <div className="relative">
              <div className="w-16 h-24 bg-yellow-400 rounded-t-full"></div>
              <div className="w-20 h-16 bg-yellow-400 rounded-lg -mt-2"></div>
              <div className="w-8 h-12 bg-pink-300 mx-auto"></div>
              <div className="flex space-x-1 justify-center">
                <div className="w-6 h-8 bg-emerald-400 rounded"></div>
                <div className="w-6 h-8 bg-emerald-400 rounded"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Sign Up Form */}
      <div className="flex-1 bg-gray-50 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Sign Up</h1>
            <p className="text-gray-600">To Create Account, Please fill out the form below</p>
          </div>

          <div className="space-y-6">
            {/* Full Name */}
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2">
                Full Name
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleInputChange}
                placeholder="Enter your full name"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                required
              />
            </div>

            {/* Email Address */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter your email address"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                required
              />
            </div>

            {/* Password */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  id="password"
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  placeholder="••••••••••••••••"
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-700 mb-2">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmPassword"
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  placeholder="Retype password"
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-colors"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* Sign Up Button */}
            <button
              type="button"
              onClick={handleSubmit}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-3 px-4 rounded-lg transition-colors duration-200 focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
            >
              Sign Up
            </button>

            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-2 bg-gray-50 text-gray-500">Or</span>
              </div>
            </div>

            {/* Login Link */}
            <div className="text-center">
              <span className="text-gray-600">Already have an account? </span>
              <a
                href="/login"
                className="text-emerald-600 hover:text-emerald-700 font-medium"
              >
                Log In
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}