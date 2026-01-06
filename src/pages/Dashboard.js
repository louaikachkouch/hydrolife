import React from 'react';
import { Layout, MetricCard, QuickStats, RecentEntries } from '../components';
import { HealthChart } from '../components/charts';
import { useHealth } from '../context';

const Dashboard = () => {
  const { getTodayEntry, getWeeklyData, getAverages, goals } = useHealth();
  
  const todayEntry = getTodayEntry();
  const weeklyData = getWeeklyData();
  const weeklyAverages = getAverages(weeklyData);

  const metricCards = [
    {
      title: 'Steps',
      value: todayEntry?.steps?.toLocaleString() || '0',
      unit: 'steps',
      goal: goals.steps,
      color: 'primary',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Water',
      value: todayEntry?.water || 0,
      unit: 'glasses',
      goal: goals.water,
      color: 'accent',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: 'Sleep',
      value: todayEntry?.sleep || 0,
      unit: 'hours',
      goal: goals.sleep,
      color: 'purple',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
        </svg>
      ),
    },
    {
      title: 'Weight',
      value: todayEntry?.weight || '--',
      unit: 'kg',
      goal: null,
      color: 'secondary',
      icon: (
        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3" />
        </svg>
      ),
    },
  ];

  return (
    <Layout title="Dashboard" subtitle="Track your daily health metrics">
      <div className="space-y-6">
        {/* Today's metrics */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {metricCards.map((metric, index) => (
            <MetricCard key={index} {...metric} />
          ))}
        </div>

        {/* Weekly stats */}
        <QuickStats weeklyData={weeklyData} averages={weeklyAverages} />

        {/* Charts and Recent entries */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <HealthChart
            data={weeklyData}
            title="Weekly Progress"
            description="Your metrics for the past 7 days"
          />
          <RecentEntries entries={weeklyData.slice().reverse()} />
        </div>
      </div>
    </Layout>
  );
};

export default Dashboard;
