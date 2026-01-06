// Mock data for the Health Tracking App

export const mockUser = {
  id: '1',
  name: 'John Doe',
  email: 'john@example.com',
  avatar: null,
  createdAt: '2025-12-01',
};

export const mockGoals = {
  steps: 10000,
  water: 8,
  weight: 75,
  sleep: 8,
  calories: 2000,
};

// Generate dates for the past 30 days
const generateDates = (days) => {
  const dates = [];
  for (let i = days - 1; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    dates.push(date.toISOString().split('T')[0]);
  }
  return dates;
};

const dates = generateDates(30);

// Generate realistic mock health entries
export const mockHealthEntries = dates.map((date, index) => ({
  id: `entry-${index + 1}`,
  date,
  steps: Math.floor(Math.random() * 6000) + 5000,
  water: Math.floor(Math.random() * 5) + 4,
  weight: parseFloat((73 + Math.random() * 4).toFixed(1)),
  sleep: parseFloat((6 + Math.random() * 3).toFixed(1)),
  calories: Math.floor(Math.random() * 800) + 1600,
}));

// Get today's entry
export const getTodayEntry = () => {
  const today = new Date().toISOString().split('T')[0];
  return mockHealthEntries.find(entry => entry.date === today) || null;
};

// Get weekly data
export const getWeeklyData = () => {
  return mockHealthEntries.slice(-7);
};

// Get monthly data
export const getMonthlyData = () => {
  return mockHealthEntries;
};

// Calculate weekly averages
export const getWeeklyAverages = () => {
  const weekData = getWeeklyData();
  const count = weekData.length;
  
  return {
    steps: Math.round(weekData.reduce((sum, d) => sum + d.steps, 0) / count),
    water: parseFloat((weekData.reduce((sum, d) => sum + d.water, 0) / count).toFixed(1)),
    weight: parseFloat((weekData.reduce((sum, d) => sum + d.weight, 0) / count).toFixed(1)),
    sleep: parseFloat((weekData.reduce((sum, d) => sum + d.sleep, 0) / count).toFixed(1)),
    calories: Math.round(weekData.reduce((sum, d) => sum + d.calories, 0) / count),
  };
};
