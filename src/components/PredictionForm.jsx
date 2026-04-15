"use client"
import React, { useState } from 'react';
import Link from 'next/link';

export default function PredictionForm({ 
  fields, 
  modelName, 
  onSubmit, 
  loading 
}) {
  const [formData, setFormData] = useState({});
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: parseFloat(value) || value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    fields.forEach(field => {
      if (formData[field.name] === undefined || formData[field.name] === '') {
        newErrors[field.name] = `${field.label} is required`;
      }
      if (field.min !== undefined && formData[field.name] < field.min) {
        newErrors[field.name] = `${field.label} must be at least ${field.min}`;
      }
      if (field.max !== undefined && formData[field.name] > field.max) {
        newErrors[field.name] = `${field.label} must not exceed ${field.max}`;
      }
    });
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    await onSubmit(formData);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-800 py-12 px-4">
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-lg shadow-2xl p-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {modelName}
            </h1>
            <div className="h-1 w-16 bg-gradient-to-r from-cyan-500 to-blue-500 rounded"></div>
            <p className="text-gray-600 mt-4">
              Enter the patient's clinical details to get a risk assessment.
            </p>
          </div>

          {/* Medical Disclaimer */}
          <div className="mb-6 p-4 bg-amber-50 border-l-4 border-amber-400 rounded">
            <p className="text-sm text-amber-800">
              ⚠️ <strong>Medical Disclaimer:</strong> This prediction tool is for educational and research purposes only. 
              It should not be used as a substitute for professional medical diagnosis or clinical judgment.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {fields.map((field) => (
                <div key={field.name} className="flex flex-col">
                  <label 
                    htmlFor={field.name}
                    className="block text-sm font-medium text-gray-700 mb-2"
                  >
                    {field.label}
                    {field.description && (
                      <span className="text-xs text-gray-500 block mt-1">
                        {field.description}
                      </span>
                    )}
                  </label>
                  
                  {field.type === 'select' ? (
                    <select
                      id={field.name}
                      name={field.name}
                      value={formData[field.name] || ''}
                      onChange={handleChange}
                      className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-black bg-white ${
                        errors[field.name] ? 'border-red-500' : 'border-gray-300'
                      }`}
                    >
                      <option value="">Select {field.label}</option>
                      {field.options?.map(opt => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={field.name}
                      type={field.type || 'number'}
                      name={field.name}
                      placeholder={field.placeholder || `Enter ${field.label}`}
                      value={formData[field.name] || ''}
                      onChange={handleChange}
                      step="any"
                      className={`px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 text-black bg-white ${
                        errors[field.name] ? 'border-red-500' : 'border-gray-300'
                      }`}
                    />
                  )}
                  
                  {errors[field.name] && (
                    <span className="text-red-500 text-sm mt-1">
                      {errors[field.name]}
                    </span>
                  )}
                </div>
              ))}
            </div>

            {/* Buttons */}
            <div className="flex gap-4 pt-6">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold py-3 rounded-lg hover:from-cyan-600 hover:to-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? (
                  <span className="flex items-center justify-center">
                    <div className="animate-spin h-5 w-5 mr-2 border-2 border-white border-t-transparent rounded-full"></div>
                    Predicting...
                  </span>
                ) : (
                  'Get Prediction'
                )}
              </button>
              
              <Link href="/">
                <button
                  type="button"
                  className="flex-1 bg-gray-200 text-gray-800 font-semibold py-3 rounded-lg hover:bg-gray-300 transition-all duration-200"
                >
                  Back to Home
                </button>
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
