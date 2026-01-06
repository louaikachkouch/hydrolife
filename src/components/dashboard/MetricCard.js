import React from 'react';
import { Card, ProgressBar } from '../ui';

const MetricCard = ({
  title,
  value,
  unit,
  goal,
  icon,
  color = 'primary',
  trend,
}) => {
  const progress = goal ? Math.min(100, (value / goal) * 100) : null;
  
  const colorClasses = {
    primary: {
      bg: 'bg-primary-50',
      icon: 'text-primary-500',
      accent: 'text-primary-600',
    },
    secondary: {
      bg: 'bg-secondary-50',
      icon: 'text-secondary-500',
      accent: 'text-secondary-600',
    },
    accent: {
      bg: 'bg-accent-50',
      icon: 'text-accent-500',
      accent: 'text-accent-600',
    },
    purple: {
      bg: 'bg-purple-50',
      icon: 'text-purple-500',
      accent: 'text-purple-600',
    },
    orange: {
      bg: 'bg-orange-50',
      icon: 'text-orange-500',
      accent: 'text-orange-600',
    },
  };

  const colors = colorClasses[color] || colorClasses.primary;

  return (
    <Card className="relative overflow-hidden">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-500">{title}</p>
          <div className="flex items-baseline gap-1 mt-2">
            <span className="text-3xl font-bold text-gray-800">{value}</span>
            <span className="text-sm text-gray-500">{unit}</span>
          </div>
          {goal && (
            <p className="text-xs text-gray-400 mt-1">
              Goal: {goal} {unit}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-xl ${colors.bg}`}>
          <span className={colors.icon}>{icon}</span>
        </div>
      </div>
      
      {progress !== null && (
        <div className="mt-4">
          <ProgressBar
            value={value}
            max={goal}
            color={color}
            size="sm"
            showLabel={false}
          />
          <p className={`text-xs font-medium mt-1 ${colors.accent}`}>
            {Math.round(progress)}% of daily goal
          </p>
        </div>
      )}

      {trend && (
        <div className={`flex items-center gap-1 mt-2 text-xs ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
          <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d={trend > 0 ? 'M5 15l7-7 7 7' : 'M19 9l-7 7-7-7'}
            />
          </svg>
          <span>{Math.abs(trend)}% from last week</span>
        </div>
      )}
    </Card>
  );
};

export default MetricCard;
