import React, { useState } from 'react';
import { Layout, Card } from '../components';
import { HealthChart } from '../components/charts';
import { useHealth } from '../context';

const Progress = () => {
  const { getWeeklyData, getMonthlyData, getAverages, goals } = useHealth();
  const [timeRange, setTimeRange] = useState('weekly');

  const weeklyData = getWeeklyData();
  const monthlyData = getMonthlyData();
  const data = timeRange === 'weekly' ? weeklyData : monthlyData;
  const averages = getAverages(data);

  const metrics = [
    { key: 'steps', label: 'Steps', goal: goals.steps, unit: '', icon: '👟' },
    { key: 'water', label: 'Water', goal: goals.water, unit: ' glasses', icon: '💧' },
    { key: 'sleep', label: 'Sleep', goal: goals.sleep, unit: 'h', icon: '😴' },
    { key: 'weight', label: 'Weight', goal: goals.weight, unit: ' kg', icon: '⚖️' },
    { key: 'calories', label: 'Calories', goal: goals.calories, unit: '', icon: '🔥' },
  ];

  const getProgressColor = (value, goal) => {
    if (!goal || !value) return 'bg-gray-200';
    const percentage = (value / goal) * 100;
    if (percentage >= 100) return 'bg-green-500';
    if (percentage >= 75) return 'bg-primary-500';
    if (percentage >= 50) return 'bg-yellow-500';
    return 'bg-red-400';
  };

  return (
    <Layout title="Progress" subtitle="Track your health journey over time">
      <div className="space-y-6">
        {/* Time range selector */}
        <div className="flex gap-2">
          <button
            onClick={() => setTimeRange('weekly')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timeRange === 'weekly'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Weekly
          </button>
          <button
            onClick={() => setTimeRange('monthly')}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              timeRange === 'monthly'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Monthly
          </button>
        </div>

        {/* Main chart */}
        <HealthChart
          data={data}
          title={`${timeRange === 'weekly' ? 'Weekly' : 'Monthly'} Overview`}
          description={`Your metrics for the past ${timeRange === 'weekly' ? '7' : '30'} days`}
        />

        {/* Averages comparison */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {metrics.map((metric) => {
            const avg = averages?.[metric.key] || 0;
            const goalProgress = metric.goal ? Math.round((avg / metric.goal) * 100) : null;

            return (
              <Card key={metric.key} className="text-center">
                <div className="text-2xl mb-2">{metric.icon}</div>
                <p className="text-sm text-gray-500 mb-1">{metric.label}</p>
                <p className="text-2xl font-bold text-gray-800">
                  {typeof avg === 'number' ? avg.toLocaleString() : avg}
                  <span className="text-sm font-normal text-gray-500">
                    {metric.unit}
                  </span>
                </p>
                {metric.goal && (
                  <>
                    <div className="mt-3 h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${getProgressColor(avg, metric.goal)}`}
                        style={{ width: `${Math.min(100, goalProgress)}%` }}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {goalProgress}% of goal ({metric.goal})
                    </p>
                  </>
                )}
              </Card>
            );
          })}
        </div>

        {/* Insights */}
        <Card>
          <Card.Header>
            <Card.Title>Insights</Card.Title>
            <Card.Description>Based on your {timeRange} data</Card.Description>
          </Card.Header>
          <Card.Content>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-green-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="font-medium text-green-800">Great Job!</span>
                </div>
                <p className="text-sm text-green-700">
                  {averages?.steps >= goals.steps
                    ? "You're hitting your step goal consistently!"
                    : averages?.water >= goals.water
                    ? "You're staying well hydrated!"
                    : averages?.sleep >= goals.sleep
                    ? "You're getting enough sleep!"
                    : "Keep up the good work on tracking your health!"}
                </p>
              </div>
              <div className="p-4 bg-blue-50 rounded-xl">
                <div className="flex items-center gap-2 mb-2">
                  <svg className="w-5 h-5 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                  <span className="font-medium text-blue-800">Tip</span>
                </div>
                <p className="text-sm text-blue-700">
                  {averages?.steps < goals.steps
                    ? "Try taking a 10-minute walk after meals to increase your step count."
                    : averages?.water < goals.water
                    ? "Set reminders to drink water throughout the day."
                    : averages?.sleep < goals.sleep
                    ? "Establish a consistent bedtime routine for better sleep."
                    : "Continue maintaining your healthy habits!"}
                </p>
              </div>
            </div>
          </Card.Content>
        </Card>
      </div>
    </Layout>
  );
};

export default Progress;
