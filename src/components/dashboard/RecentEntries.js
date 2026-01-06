import React from 'react';
import { Link } from 'react-router-dom';
import { Card } from '../ui';

const RecentEntries = ({ entries = [] }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const recentEntries = entries.slice(0, 5);

  return (
    <Card>
      <Card.Header className="flex items-center justify-between">
        <div>
          <Card.Title>Recent Entries</Card.Title>
          <Card.Description>Your latest health logs</Card.Description>
        </div>
        <Link
          to="/history"
          className="text-sm text-primary-600 hover:text-primary-700 font-medium"
        >
          View all →
        </Link>
      </Card.Header>
      <Card.Content>
        {recentEntries.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <p>No entries yet. Start tracking your health!</p>
            <Link
              to="/add-entry"
              className="inline-block mt-3 text-primary-600 hover:text-primary-700 font-medium"
            >
              Add your first entry →
            </Link>
          </div>
        ) : (
          <div className="space-y-3">
            {recentEntries.map((entry) => (
              <div
                key={entry.id}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 bg-primary-100 rounded-lg flex items-center justify-center">
                    <span className="text-sm font-semibold text-primary-600">
                      {new Date(entry.date).getDate()}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {formatDate(entry.date)}
                    </p>
                    <p className="text-xs text-gray-500">
                      {entry.steps?.toLocaleString()} steps • {entry.water} glasses • {entry.sleep}h sleep
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-medium text-gray-700">
                    {entry.weight} kg
                  </span>
                  <svg className="w-4 h-4 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            ))}
          </div>
        )}
      </Card.Content>
    </Card>
  );
};

export default RecentEntries;
