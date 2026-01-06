import React, { useState, useEffect } from 'react';
import { Card, Button, Input } from '../ui';
import { useHealth } from '../../context';

const HealthEntryForm = ({ existingEntry, onSuccess }) => {
  const { addEntry, updateEntry, goals } = useHealth();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    steps: '',
    water: '',
    weight: '',
    sleep: '',
    calories: '',
  });

  useEffect(() => {
    if (existingEntry) {
      setFormData({
        steps: existingEntry.steps?.toString() || '',
        water: existingEntry.water?.toString() || '',
        weight: existingEntry.weight?.toString() || '',
        sleep: existingEntry.sleep?.toString() || '',
        calories: existingEntry.calories?.toString() || '',
      });
    }
  }, [existingEntry]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const entry = {
        steps: parseInt(formData.steps) || 0,
        water: parseInt(formData.water) || 0,
        weight: parseFloat(formData.weight) || 0,
        sleep: parseFloat(formData.sleep) || 0,
        calories: parseInt(formData.calories) || 0,
      };

      if (existingEntry?.id) {
        updateEntry(existingEntry.id, entry);
      } else {
        addEntry(entry);
      }

      setSuccess(true);
      if (onSuccess) onSuccess();
      
      // Reset form if new entry
      if (!existingEntry) {
        setFormData({
          steps: '',
          water: '',
          weight: '',
          sleep: '',
          calories: '',
        });
      }

      setTimeout(() => setSuccess(false), 3000);
    } catch (error) {
      console.error('Error saving entry:', error);
    } finally {
      setLoading(false);
    }
  };

  const fields = [
    {
      name: 'steps',
      label: 'Steps',
      icon: '👟',
      placeholder: 'e.g., 8000',
      type: 'number',
      goal: goals.steps,
    },
    {
      name: 'water',
      label: 'Water (glasses)',
      icon: '💧',
      placeholder: 'e.g., 8',
      type: 'number',
      goal: goals.water,
    },
    {
      name: 'weight',
      label: 'Weight (kg)',
      icon: '⚖️',
      placeholder: 'e.g., 75.5',
      type: 'number',
      step: '0.1',
      goal: goals.weight,
    },
    {
      name: 'sleep',
      label: 'Sleep (hours)',
      icon: '😴',
      placeholder: 'e.g., 7.5',
      type: 'number',
      step: '0.5',
      goal: goals.sleep,
    },
    {
      name: 'calories',
      label: 'Calories (optional)',
      icon: '🔥',
      placeholder: 'e.g., 2000',
      type: 'number',
      goal: goals.calories,
    },
  ];

  return (
    <Card>
      <Card.Header>
        <Card.Title>
          {existingEntry ? 'Edit Health Entry' : "Log Today's Health Data"}
        </Card.Title>
        <Card.Description>
          {new Date().toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </Card.Description>
      </Card.Header>
      <Card.Content>
        {success && (
          <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
            </svg>
            Entry saved successfully!
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {fields.map((field) => (
              <div key={field.name} className="relative">
                <Input
                  label={
                    <span className="flex items-center gap-2">
                      <span>{field.icon}</span>
                      {field.label}
                    </span>
                  }
                  type={field.type}
                  name={field.name}
                  value={formData[field.name]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  step={field.step}
                  min="0"
                  helperText={field.goal ? `Goal: ${field.goal}` : ''}
                />
              </div>
            ))}
          </div>

          <div className="mt-6 flex gap-3">
            <Button type="submit" loading={loading} className="flex-1">
              {existingEntry ? 'Update Entry' : 'Save Entry'}
            </Button>
            {existingEntry && (
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFormData({
                    steps: '',
                    water: '',
                    weight: '',
                    sleep: '',
                    calories: '',
                  });
                }}
              >
                Clear
              </Button>
            )}
          </div>
        </form>
      </Card.Content>
    </Card>
  );
};

export default HealthEntryForm;
