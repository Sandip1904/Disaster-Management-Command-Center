import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { generateReport } from '../../services/api';
import Loading from '../common/Loading';

export default function ReportGenerator() {
  const [format, setFormat] = useState('pdf');
  const [dateRange, setDateRange] = useState('last7');
  const { data, isLoading } = useQuery({
    queryKey: ['reportStatus'],
    queryFn: () => ({ status: 'ready' }),
  });

  const handleGenerate = async () => {
    try {
      const blob = await generateReport({ format, range: dateRange });
      const url = window.URL.createObjectURL(new Blob([blob]));
      const a = document.createElement('a');
      a.href = url;
      a.download = `report.${format}`;
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Report Generator</h2>
      <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6 max-w-md">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Format</label>
            <select
              className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
              value={format}
              onChange={(e) => setFormat(e.target.value)}
            >
              <option value="pdf">PDF</option>
              <option value="excel">Excel</option>
              <option value="csv">CSV</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Date Range</label>
            <select
              className="w-full bg-gray-900 border border-gray-600 rounded p-2 text-white"
              value={dateRange}
              onChange={(e) => setDateRange(e.target.value)}
            >
              <option value="today">Today</option>
              <option value="last7">Last 7 days</option>
              <option value="last30">Last 30 days</option>
              <option value="custom">Custom</option>
            </select>
          </div>
          <button
            onClick={handleGenerate}
            className="bg-blue-600 hover:bg-blue-700 px-6 py-2 rounded font-medium"
          >
            Generate Report
          </button>
        </div>
      </div>
      <div className="text-sm text-gray-400">
        Reports include incident summaries, resource allocation, and response times.
      </div>
    </div>
  );
}