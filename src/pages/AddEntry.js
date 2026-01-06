import React from 'react';
import { Layout, HealthEntryForm } from '../components';
import { useHealth } from '../context';

const AddEntry = () => {
  const { getTodayEntry } = useHealth();
  const todayEntry = getTodayEntry();

  return (
    <Layout
      title={todayEntry ? "Update Today's Entry" : "Add Health Entry"}
      subtitle="Log your daily health metrics"
    >
      <div className="max-w-2xl mx-auto">
        <HealthEntryForm existingEntry={todayEntry} />
        
        {/* Tips section */}
        <div className="mt-6 bg-gradient-to-br from-primary-50 to-secondary-50 rounded-2xl p-6 border border-primary-100">
          <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <svg className="w-5 h-5 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Tips for Accurate Tracking
          </h3>
          <ul className="space-y-2 text-sm text-gray-600">
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-0.5">•</span>
              Track your steps at the end of the day for the most accurate count
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-0.5">•</span>
              Weigh yourself at the same time each day, preferably in the morning
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-0.5">•</span>
              A standard glass of water is about 250ml (8 oz)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary-500 mt-0.5">•</span>
              Include both nighttime sleep and any naps in your sleep total
            </li>
          </ul>
        </div>
      </div>
    </Layout>
  );
};

export default AddEntry;
