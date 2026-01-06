import React from 'react';
import { Card } from '../ui';

const QuickStats = ({ weeklyData, averages }) => {
  const stats = [
    {
      label: 'Avg. Steps',
      value: averages?.steps?.toLocaleString() || '-',
      change: '+5%',
      positive: true,
    },
    {
      label: 'Avg. Sleep',
      value: averages?.sleep ? `${averages.sleep}h` : '-',
      change: '+0.5h',
      positive: true,
    },
    {
      label: 'Avg. Water',
      value: averages?.water ? `${averages.water}` : '-',
      unit: 'glasses',
      change: '-1',
      positive: false,
    },
    {
      label: 'Entries',
      value: weeklyData?.length || 0,
      unit: 'this week',
      change: '',
      positive: true,
    },
  ];

  return (
    <Card>
      <Card.Header>
        <Card.Title>Weekly Overview</Card.Title>
        <Card.Description>Your average metrics for the past 7 days</Card.Description>
      </Card.Header>
      <Card.Content>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-4 bg-gray-50 rounded-xl"
            >
              <p className="text-2xl font-bold text-gray-800">{stat.value}</p>
              {stat.unit && (
                <p className="text-xs text-gray-500">{stat.unit}</p>
              )}
              <p className="text-sm text-gray-600 mt-1">{stat.label}</p>
              {stat.change && (
                <p className={`text-xs mt-1 ${stat.positive ? 'text-green-600' : 'text-red-600'}`}>
                  {stat.change}
                </p>
              )}
            </div>
          ))}
        </div>
      </Card.Content>
    </Card>
  );
};

export default QuickStats;
