import React, { useState, useCallback } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { createIncident, updateIncident, fetchIncidents } from '../../services/api';
import useStore from '../../store/useStore';
import Loading from '../common/Loading';
import { motion } from 'framer-motion';

export default function IncidentManager() {
  const queryClient = useQueryClient();
  const setIncidents = useStore((s) => s.setIncidents);
  const { data: incidents = [], isLoading } = useQuery({
    queryKey: ['incidents'],
    queryFn: fetchIncidents,
  });

  const [form, setForm] = useState({
    title: '',
    description: '',
    severity: 'medium',
    location: { address: '', coordinates: [0, 0] },
  });

  const createMutation = useMutation({
    mutationFn: createIncident,
    onSuccess: (newIncident) => {
      queryClient.invalidateQueries(['incidents']);
      setForm({ title: '', description: '', severity: 'medium', location: { address: '', coordinates: [0, 0] } });
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }) => updateIncident(id, data),
    onSuccess: () => queryClient.invalidateQueries(['incidents']),
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    createMutation.mutate(form);
  };

  if (isLoading) return <Loading />;

  return (
    <div className="space-y-6">
      <motion.div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">Create New Incident</h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Title</label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
              value={form.title}
              onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
              required
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-sm font-medium mb-1">Description</label>
            <textarea
              className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
              rows={3}
              value={form.description}
              onChange={(e) => setForm((p) => ({ ...p, description: e.target.value }))}
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Severity</label>
            <select
              className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
              value={form.severity}
              onChange={(e) => setForm((p) => ({ ...p, severity: e.target.value }))}
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Location Address</label>
            <input
              type="text"
              className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
              placeholder="Address"
              value={form.location.address}
              onChange={(e) =>
                setForm((p) => ({ ...p, location: { ...p.location, address: e.target.value } }))
              }
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              disabled={createMutation.isLoading}
              className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded font-medium transition disabled:opacity-50"
            >
              {createMutation.isLoading ? 'Creating...' : 'Create Incident'}
            </button>
          </div>
        </form>
      </motion.div>

      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
        <h2 className="text-xl font-bold mb-4">All Incidents</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-gray-700/50">
              <tr>
                <th className="p-3">Title</th>
                <th className="p-3">Severity</th>
                <th className="p-3">Status</th>
                <th className="p-3">Location</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {incidents.map((inc) => (
                <tr key={inc._id} className="border-b border-gray-700 hover:bg-gray-700/50">
                  <td className="p-3">{inc.title}</td>
                  <td className="p-3 capitalize">{inc.severity}</td>
                  <td className="p-3 capitalize">{inc.status}</td>
                  <td className="p-3">{inc.location?.address || 'N/A'}</td>
                  <td className="p-3 space-x-2">
                    <button
                      onClick={() => updateMutation.mutate({ id: inc._id, data: { status: 'resolved' } })}
                      className="text-green-400 hover:underline"
                    >
                      Resolve
                    </button>
                    <button
                      onClick={() => updateMutation.mutate({ id: inc._id, data: { status: 'in-progress' } })}
                      className="text-yellow-400 hover:underline"
                    >
                      In Progress
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}