"use client"
import React, { useState } from 'react';
import PredictionForm from '@/components/PredictionForm';
import ResultCard from '@/components/ResultCard';

const HEAT_STROKE_FIELDS = [
  {
    name: 'age',
    label: 'Age',
    type: 'number',
    description: 'Patient age in years',
    min: 0,
    max: 150
  },
  {
    name: 'alcohol_use',
    label: 'Alcohol Use',
    type: 'select',
    description: 'Does patient use alcohol?',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' }
    ]
  },
  {
    name: 'acclimatization_level',
    label: 'Acclimatization Level',
    type: 'select',
    description: 'How acclimatized is patient to heat?',
    options: [
      { value: 0, label: 'Low' },
      { value: 1, label: 'Medium' },
      { value: 2, label: 'High' }
    ]
  },
  {
    name: 'clothing_type',
    label: 'Clothing Type',
    type: 'select',
    description: 'Type of clothing worn',
    options: [
      { value: 1, label: 'Light' },
      { value: 2, label: 'Medium' },
      { value: 3, label: 'Heavy' }
    ]
  },
  {
    name: 'ambient_temperature',
    label: 'Ambient Temperature',
    type: 'number',
    description: 'Environmental temperature (°C)',
    min: -50,
    max: 60,
    step: 0.1
  },
  {
    name: 'humidity',
    label: 'Humidity',
    type: 'number',
    description: 'Air humidity percentage (%)',
    min: 0,
    max: 100,
    step: 0.1
  },
  {
    name: 'physical_exertion',
    label: 'Physical Exertion',
    type: 'select',
    description: 'Level of physical activity',
    options: [
      { value: 1, label: 'Low (Rest/Light activity)' },
      { value: 2, label: 'Medium (Moderate exercise)' },
      { value: 3, label: 'High (Intense exercise)' }
    ]
  },
  {
    name: 'body_temperature',
    label: 'Body Temperature',
    type: 'number',
    description: 'Core body temperature (°C)',
    min: 35,
    max: 42,
    step: 0.1
  },
  {
    name: 'heart_rate',
    label: 'Heart Rate',
    type: 'number',
    description: 'Heart rate (bpm)',
    min: 30,
    max: 200
  },
  {
    name: 'respiration_rate',
    label: 'Respiration Rate',
    type: 'number',
    description: 'Breathing rate (breaths/min)',
    min: 5,
    max: 60
  },
  {
    name: 'sweat_level',
    label: 'Sweat Level',
    type: 'select',
    description: 'Intensity of sweating',
    options: [
      { value: 1, label: 'Low' },
      { value: 2, label: 'Medium' },
      { value: 3, label: 'High' }
    ]
  }
];

export default function HeatStrokePrediction() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/api/predict-heat-stroke', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.detail || 'Prediction failed');
      }

      const data = await response.json();
      setResult(data);
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
      console.error('Prediction error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleNewPrediction = () => {
    setResult(null);
    setError(null);
  };

  if (result) {
    return (
      <ResultCard
        result={result}
        modelName="Heat Stroke Risk Prediction"
        onNewPrediction={handleNewPrediction}
      />
    );
  }

  return (
    <div>
      {error && (
        <div className="fixed top-4 right-4 bg-red-500 text-white p-4 rounded-lg shadow-lg z-50">
          {error}
        </div>
      )}
      <PredictionForm
        fields={HEAT_STROKE_FIELDS}
        modelName="Heat Stroke Risk Assessment"
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}
