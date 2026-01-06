import React, { useState } from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { Card } from '../ui';

const HealthChart = ({ data, title, description }) => {
  const [activeMetric, setActiveMetric] = useState('steps');
  const [chartType, setChartType] = useState('line');

  const metrics = [
    { key: 'steps', label: 'Steps', color: '#00a6a6', unit: '' },
    { key: 'water', label: 'Water', color: '#2196f3', unit: ' glasses' },
    { key: 'sleep', label: 'Sleep', color: '#9c27b0', unit: 'h' },
    { key: 'weight', label: 'Weight', color: '#4caf50', unit: ' kg' },
    { key: 'calories', label: 'Calories', color: '#ff9800', unit: '' },
  ];

  const activeMetricConfig = metrics.find((m) => m.key === activeMetric);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const formattedData = data.map((entry) => ({
    ...entry,
    formattedDate: formatDate(entry.date),
  }));

  const CustomTooltip = ({ active, payload, label }) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-white p-3 rounded-lg shadow-lg border border-gray-100">
          <p className="text-sm font-medium text-gray-800">{label}</p>
          <p className="text-sm text-gray-600">
            {activeMetricConfig.label}: {payload[0].value}
            {activeMetricConfig.unit}
          </p>
        </div>
      );
    }
    return null;
  };

  const renderChart = () => {
    const commonProps = {
      data: formattedData,
      margin: { top: 10, right: 10, left: -20, bottom: 0 },
    };

    switch (chartType) {
      case 'area':
        return (
          <AreaChart {...commonProps}>
            <defs>
              <linearGradient id={`gradient-${activeMetric}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={activeMetricConfig.color} stopOpacity={0.3} />
                <stop offset="95%" stopColor={activeMetricConfig.color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="formattedDate"
              tick={{ fontSize: 12, fill: '#888' }}
              tickLine={false}
              axisLine={{ stroke: '#e0e0e0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#888' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Area
              type="monotone"
              dataKey={activeMetric}
              stroke={activeMetricConfig.color}
              fill={`url(#gradient-${activeMetric})`}
              strokeWidth={2}
            />
          </AreaChart>
        );

      case 'bar':
        return (
          <BarChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="formattedDate"
              tick={{ fontSize: 12, fill: '#888' }}
              tickLine={false}
              axisLine={{ stroke: '#e0e0e0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#888' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Bar
              dataKey={activeMetric}
              fill={activeMetricConfig.color}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        );

      default:
        return (
          <LineChart {...commonProps}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
            <XAxis
              dataKey="formattedDate"
              tick={{ fontSize: 12, fill: '#888' }}
              tickLine={false}
              axisLine={{ stroke: '#e0e0e0' }}
            />
            <YAxis
              tick={{ fontSize: 12, fill: '#888' }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey={activeMetric}
              stroke={activeMetricConfig.color}
              strokeWidth={2}
              dot={{ fill: activeMetricConfig.color, strokeWidth: 0, r: 4 }}
              activeDot={{ r: 6, fill: activeMetricConfig.color }}
            />
          </LineChart>
        );
    }
  };

  return (
    <Card>
      <Card.Header>
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <Card.Title>{title || 'Health Metrics'}</Card.Title>
            <Card.Description>{description || 'Track your progress over time'}</Card.Description>
          </div>
          <div className="flex items-center gap-2">
            <select
              value={chartType}
              onChange={(e) => setChartType(e.target.value)}
              className="text-sm border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none focus:ring-2 focus:ring-primary-200"
            >
              <option value="line">Line</option>
              <option value="area">Area</option>
              <option value="bar">Bar</option>
            </select>
          </div>
        </div>
      </Card.Header>
      <Card.Content>
        {/* Metric selector */}
        <div className="flex flex-wrap gap-2 mb-6">
          {metrics.map((metric) => (
            <button
              key={metric.key}
              onClick={() => setActiveMetric(metric.key)}
              className={`
                px-3 py-1.5 rounded-full text-sm font-medium transition-all
                ${activeMetric === metric.key
                  ? 'text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }
              `}
              style={{
                backgroundColor: activeMetric === metric.key ? metric.color : undefined,
              }}
            >
              {metric.label}
            </button>
          ))}
        </div>

        {/* Chart */}
        <div className="h-64 sm:h-80">
          <ResponsiveContainer width="100%" height="100%">
            {renderChart()}
          </ResponsiveContainer>
        </div>
      </Card.Content>
    </Card>
  );
};

export default HealthChart;
