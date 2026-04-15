"use client"
import React, { useState } from 'react';
import PredictionForm from '@/components/PredictionForm';
import ResultCard from '@/components/ResultCard';

const HEART_ATTACK_FIELDS = [
  {
    name: 'age',
    label: 'Age',
    type: 'number',
    description: 'Patient age in years',
    min: 0,
    max: 150
  },
  {
    name: 'anaemia',
    label: 'Anaemia Status',
    type: 'select',
    description: 'Does patient have anaemia?',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' }
    ]
  },
  {
    name: 'creatinine_phosphokinase',
    label: 'Creatinine Phosphokinase (CPK)',
    type: 'number',
    description: 'CPK level in mcg/L',
    min: 0
  },
  {
    name: 'diabetes',
    label: 'Diabetes Status',
    type: 'select',
    description: 'Does patient have diabetes?',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' }
    ]
  },
  {
    name: 'ejection_fraction',
    label: 'Ejection Fraction',
    type: 'number',
    description: 'Percentage of blood leaving the heart (%)',
    min: 0,
    max: 100
  },
  {
    name: 'high_blood_pressure',
    label: 'High Blood Pressure',
    type: 'select',
    description: 'Does patient have hypertension?',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' }
    ]
  },
  {
    name: 'platelets',
    label: 'Platelets',
    type: 'number',
    description: 'Platelets in kiloplatelets/mL',
    min: 0
  },
  {
    name: 'serum_creatinine',
    label: 'Serum Creatinine',
    type: 'number',
    description: 'Serum creatinine level in mg/dL',
    min: 0,
    step: 0.1
  },
  {
    name: 'serum_sodium',
    label: 'Serum Sodium',
    type: 'number',
    description: 'Serum sodium level in mEq/L',
    min: 0,
    max: 200
  },
  {
    name: 'sex',
    label: 'Gender',
    type: 'select',
    description: 'Patient gender',
    options: [
      { value: 0, label: 'Female' },
      { value: 1, label: 'Male' }
    ]
  },
  {
    name: 'smoking',
    label: 'Smoking Status',
    type: 'select',
    description: 'Does patient smoke?',
    options: [
      { value: 0, label: 'No' },
      { value: 1, label: 'Yes' }
    ]
  },
  {
    name: 'time',
    label: 'Follow-up Time',
    type: 'number',
    description: 'Follow-up period in days',
    min: 0
  }
];

export default function HeartAttackPrediction() {
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (formData) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch('http://localhost:8000/api/predict-heart-attack', {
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
        modelName="Heart Attack Mortality Prediction"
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
        fields={HEART_ATTACK_FIELDS}
        modelName="Heart Attack Mortality Risk Assessment"
        onSubmit={handleSubmit}
        loading={loading}
      />
    </div>
  );
}
