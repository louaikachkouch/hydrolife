import React, { useState } from 'react';
import { Layout, Card, Button, Modal, Input } from '../components';
import { useHealth } from '../context';

const History = () => {
  const { entries, deleteEntry, updateEntry } = useHealth();
  const [searchTerm, setSearchTerm] = useState('');
  const [editModal, setEditModal] = useState({ open: false, entry: null });
  const [editForm, setEditForm] = useState({});

  // Sort entries by date (newest first)
  const sortedEntries = [...entries].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  );

  // Filter entries based on search
  const filteredEntries = sortedEntries.filter((entry) =>
    entry.date.includes(searchTerm)
  );

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const handleEdit = (entry) => {
    setEditForm({
      steps: entry.steps?.toString() || '',
      water: entry.water?.toString() || '',
      weight: entry.weight?.toString() || '',
      sleep: entry.sleep?.toString() || '',
      calories: entry.calories?.toString() || '',
    });
    setEditModal({ open: true, entry });
  };

  const handleSaveEdit = () => {
    if (editModal.entry) {
      updateEntry(editModal.entry.id, {
        steps: parseInt(editForm.steps) || 0,
        water: parseInt(editForm.water) || 0,
        weight: parseFloat(editForm.weight) || 0,
        sleep: parseFloat(editForm.sleep) || 0,
        calories: parseInt(editForm.calories) || 0,
      });
      setEditModal({ open: false, entry: null });
    }
  };

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this entry?')) {
      deleteEntry(id);
    }
  };

  return (
    <Layout title="History" subtitle="View and manage your health entries">
      <div className="space-y-6">
        {/* Search and filters */}
        <Card padding="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1">
              <input
                type="text"
                placeholder="Search by date (e.g., 2026-01)"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-200 focus:border-primary-500"
              />
            </div>
            <div className="text-sm text-gray-500 flex items-center">
              {filteredEntries.length} entries found
            </div>
          </div>
        </Card>

        {/* Entries table */}
        <Card padding="p-0">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-gray-600">
                    Date
                  </th>
                  <th className="text-center px-4 py-4 text-sm font-semibold text-gray-600">
                    Steps
                  </th>
                  <th className="text-center px-4 py-4 text-sm font-semibold text-gray-600">
                    Water
                  </th>
                  <th className="text-center px-4 py-4 text-sm font-semibold text-gray-600">
                    Sleep
                  </th>
                  <th className="text-center px-4 py-4 text-sm font-semibold text-gray-600">
                    Weight
                  </th>
                  <th className="text-center px-4 py-4 text-sm font-semibold text-gray-600">
                    Calories
                  </th>
                  <th className="text-right px-6 py-4 text-sm font-semibold text-gray-600">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredEntries.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                      No entries found
                    </td>
                  </tr>
                ) : (
                  filteredEntries.map((entry) => (
                    <tr
                      key={entry.id}
                      className="border-b border-gray-50 hover:bg-gray-50 transition-colors"
                    >
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-medium text-gray-800">
                            {formatDate(entry.date)}
                          </p>
                          <p className="text-xs text-gray-500">{entry.date}</p>
                        </div>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-medium text-gray-800">
                          {entry.steps?.toLocaleString() || '-'}
                        </span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-medium text-gray-800">
                          {entry.water || '-'}
                        </span>
                        <span className="text-gray-500 text-sm"> glasses</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-medium text-gray-800">
                          {entry.sleep || '-'}
                        </span>
                        <span className="text-gray-500 text-sm"> hrs</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-medium text-gray-800">
                          {entry.weight || '-'}
                        </span>
                        <span className="text-gray-500 text-sm"> kg</span>
                      </td>
                      <td className="px-4 py-4 text-center">
                        <span className="font-medium text-gray-800">
                          {entry.calories?.toLocaleString() || '-'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => handleEdit(entry)}
                            className="p-2 text-gray-400 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button
                            onClick={() => handleDelete(entry.id)}
                            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                          >
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Edit Modal */}
      <Modal
        isOpen={editModal.open}
        onClose={() => setEditModal({ open: false, entry: null })}
        title={`Edit Entry - ${editModal.entry?.date || ''}`}
      >
        <div className="space-y-4">
          <Input
            label="Steps"
            type="number"
            value={editForm.steps}
            onChange={(e) => setEditForm({ ...editForm, steps: e.target.value })}
          />
          <Input
            label="Water (glasses)"
            type="number"
            value={editForm.water}
            onChange={(e) => setEditForm({ ...editForm, water: e.target.value })}
          />
          <Input
            label="Sleep (hours)"
            type="number"
            step="0.5"
            value={editForm.sleep}
            onChange={(e) => setEditForm({ ...editForm, sleep: e.target.value })}
          />
          <Input
            label="Weight (kg)"
            type="number"
            step="0.1"
            value={editForm.weight}
            onChange={(e) => setEditForm({ ...editForm, weight: e.target.value })}
          />
          <Input
            label="Calories"
            type="number"
            value={editForm.calories}
            onChange={(e) => setEditForm({ ...editForm, calories: e.target.value })}
          />
          <div className="flex gap-3 mt-6">
            <Button onClick={handleSaveEdit} className="flex-1">
              Save Changes
            </Button>
            <Button
              variant="outline"
              onClick={() => setEditModal({ open: false, entry: null })}
            >
              Cancel
            </Button>
          </div>
        </div>
      </Modal>
    </Layout>
  );
};

export default History;
