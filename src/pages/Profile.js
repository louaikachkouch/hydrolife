import React, { useState } from 'react';
import { Layout, Card, Button, Input } from '../components';
import { useAuth, useHealth } from '../context';

const Profile = () => {
  const { user, updateProfile } = useAuth();
  const { goals, updateGoals } = useHealth();
  
  const [profileForm, setProfileForm] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  
  const [goalsForm, setGoalsForm] = useState({
    steps: goals.steps?.toString() || '',
    water: goals.water?.toString() || '',
    weight: goals.weight?.toString() || '',
    sleep: goals.sleep?.toString() || '',
    calories: goals.calories?.toString() || '',
  });

  const [savedProfile, setSavedProfile] = useState(false);
  const [savedGoals, setSavedGoals] = useState(false);

  const handleProfileChange = (e) => {
    const { name, value } = e.target;
    setProfileForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleGoalsChange = (e) => {
    const { name, value } = e.target;
    setGoalsForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    updateProfile(profileForm);
    setSavedProfile(true);
    setTimeout(() => setSavedProfile(false), 3000);
  };

  const handleSaveGoals = (e) => {
    e.preventDefault();
    updateGoals({
      steps: parseInt(goalsForm.steps) || 10000,
      water: parseInt(goalsForm.water) || 8,
      weight: parseFloat(goalsForm.weight) || 70,
      sleep: parseFloat(goalsForm.sleep) || 8,
      calories: parseInt(goalsForm.calories) || 2000,
    });
    setSavedGoals(true);
    setTimeout(() => setSavedGoals(false), 3000);
  };

  const goalFields = [
    { name: 'steps', label: 'Daily Steps', icon: '👟', placeholder: '10000', unit: 'steps' },
    { name: 'water', label: 'Water Intake', icon: '💧', placeholder: '8', unit: 'glasses' },
    { name: 'weight', label: 'Target Weight', icon: '⚖️', placeholder: '70', unit: 'kg' },
    { name: 'sleep', label: 'Sleep Duration', icon: '😴', placeholder: '8', unit: 'hours' },
    { name: 'calories', label: 'Daily Calories', icon: '🔥', placeholder: '2000', unit: 'kcal' },
  ];

  return (
    <Layout title="Profile & Goals" subtitle="Manage your account and health goals">
      <div className="max-w-2xl mx-auto space-y-6">
        {/* Profile Section */}
        <Card>
          <Card.Header>
            <Card.Title>Profile Information</Card.Title>
            <Card.Description>Update your personal details</Card.Description>
          </Card.Header>
          <Card.Content>
            {savedProfile && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Profile updated successfully!
              </div>
            )}
            
            <form onSubmit={handleSaveProfile}>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-secondary-400 rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {profileForm.name?.charAt(0).toUpperCase() || 'U'}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{profileForm.name}</h3>
                  <p className="text-sm text-gray-500">{profileForm.email}</p>
                  <p className="text-xs text-gray-400 mt-1">
                    Member since {new Date(user?.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
              
              <Input
                label="Full Name"
                name="name"
                value={profileForm.name}
                onChange={handleProfileChange}
                placeholder="Your name"
              />
              
              <Input
                label="Email"
                type="email"
                name="email"
                value={profileForm.email}
                onChange={handleProfileChange}
                placeholder="your@email.com"
              />
              
              <Button type="submit" className="mt-2">
                Save Profile
              </Button>
            </form>
          </Card.Content>
        </Card>

        {/* Goals Section */}
        <Card>
          <Card.Header>
            <Card.Title>Health Goals</Card.Title>
            <Card.Description>Set your daily health targets</Card.Description>
          </Card.Header>
          <Card.Content>
            {savedGoals && (
              <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-xl text-green-700 text-sm flex items-center gap-2">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Goals updated successfully!
              </div>
            )}
            
            <form onSubmit={handleSaveGoals}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {goalFields.map((field) => (
                  <div key={field.name}>
                    <label className="block text-sm font-medium text-gray-700 mb-1.5">
                      <span className="flex items-center gap-2">
                        <span>{field.icon}</span>
                        {field.label}
                      </span>
                    </label>
                    <div className="relative">
                      <input
                        type="number"
                        name={field.name}
                        value={goalsForm[field.name]}
                        onChange={handleGoalsChange}
                        placeholder={field.placeholder}
                        step={field.name === 'weight' || field.name === 'sleep' ? '0.1' : '1'}
                        min="0"
                        className="w-full px-4 py-2.5 pr-16 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500"
                      />
                      <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                        {field.unit}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button type="submit" className="mt-6">
                Save Goals
              </Button>
            </form>
          </Card.Content>
        </Card>

        {/* Danger Zone */}
        <Card className="border-red-100">
          <Card.Header>
            <Card.Title className="text-red-600">Danger Zone</Card.Title>
            <Card.Description>Irreversible account actions</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-xl">
              <div>
                <p className="font-medium text-gray-800">Clear all data</p>
                <p className="text-sm text-gray-500">
                  This will delete all your health entries
                </p>
              </div>
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  if (window.confirm('Are you sure? This action cannot be undone.')) {
                    localStorage.removeItem('healthApp_entries');
                    window.location.reload();
                  }
                }}
              >
                Clear Data
              </Button>
            </div>
          </Card.Content>
        </Card>
      </div>
    </Layout>
  );
};

export default Profile;
