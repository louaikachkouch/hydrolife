import React, { createContext, useContext, useState, useEffect } from 'react';
import { mockHealthEntries, mockGoals } from '../data/mockData';

const HealthContext = createContext(null);

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (!context) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
};

export const HealthProvider = ({ children }) => {
  const [entries, setEntries] = useState([]);
  const [goals, setGoals] = useState(mockGoals);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load data from localStorage or use mock data
    const storedEntries = localStorage.getItem('healthApp_entries');
    const storedGoals = localStorage.getItem('healthApp_goals');
    
    if (storedEntries) {
      setEntries(JSON.parse(storedEntries));
    } else {
      setEntries(mockHealthEntries);
      localStorage.setItem('healthApp_entries', JSON.stringify(mockHealthEntries));
    }
    
    if (storedGoals) {
      setGoals(JSON.parse(storedGoals));
    }
    
    setLoading(false);
  }, []);

  const saveEntries = (newEntries) => {
    setEntries(newEntries);
    localStorage.setItem('healthApp_entries', JSON.stringify(newEntries));
  };

  const addEntry = (entry) => {
    const today = new Date().toISOString().split('T')[0];
    const existingIndex = entries.findIndex(e => e.date === today);
    
    let newEntries;
    if (existingIndex >= 0) {
      // Update existing entry
      newEntries = [...entries];
      newEntries[existingIndex] = { ...newEntries[existingIndex], ...entry, date: today };
    } else {
      // Add new entry
      newEntries = [...entries, { ...entry, id: `entry-${Date.now()}`, date: today }];
    }
    
    saveEntries(newEntries);
  };

  const updateEntry = (id, updates) => {
    const newEntries = entries.map(entry => 
      entry.id === id ? { ...entry, ...updates } : entry
    );
    saveEntries(newEntries);
  };

  const deleteEntry = (id) => {
    const newEntries = entries.filter(entry => entry.id !== id);
    saveEntries(newEntries);
  };

  const getEntryByDate = (date) => {
    return entries.find(entry => entry.date === date) || null;
  };

  const getTodayEntry = () => {
    const today = new Date().toISOString().split('T')[0];
    return getEntryByDate(today);
  };

  const getWeeklyData = () => {
    const sorted = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));
    return sorted.slice(0, 7).reverse();
  };

  const getMonthlyData = () => {
    const sorted = [...entries].sort((a, b) => new Date(b.date) - new Date(a.date));
    return sorted.slice(0, 30).reverse();
  };

  const getAverages = (data) => {
    if (data.length === 0) return null;
    
    const count = data.length;
    return {
      steps: Math.round(data.reduce((sum, d) => sum + (d.steps || 0), 0) / count),
      water: parseFloat((data.reduce((sum, d) => sum + (d.water || 0), 0) / count).toFixed(1)),
      weight: parseFloat((data.reduce((sum, d) => sum + (d.weight || 0), 0) / count).toFixed(1)),
      sleep: parseFloat((data.reduce((sum, d) => sum + (d.sleep || 0), 0) / count).toFixed(1)),
      calories: Math.round(data.reduce((sum, d) => sum + (d.calories || 0), 0) / count),
    };
  };

  const updateGoals = (newGoals) => {
    setGoals(newGoals);
    localStorage.setItem('healthApp_goals', JSON.stringify(newGoals));
  };

  const getProgress = (metric, value) => {
    const goal = goals[metric];
    if (!goal || !value) return 0;
    return Math.min(100, Math.round((value / goal) * 100));
  };

  const value = {
    entries,
    goals,
    loading,
    addEntry,
    updateEntry,
    deleteEntry,
    getEntryByDate,
    getTodayEntry,
    getWeeklyData,
    getMonthlyData,
    getAverages,
    updateGoals,
    getProgress,
  };

  return (
    <HealthContext.Provider value={value}>
      {children}
    </HealthContext.Provider>
  );
};
