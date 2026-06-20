import React, { useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchAnalytics } from '../../services/api';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import Loading from '../common/Loading';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#FF4444'];

export default function AnalyticsView() {
  const { data, isLoading } = useQuery({
    queryKey: ['analytics'],
    queryFn: () => fetchAnalytics(),
  });

  const chartData = useMemo(() => {
    if (!data) return [];
    return [
      { name: 'Response Time (min)', value: data.avgResponseTime || 0 },
      { name: 'Resources Used', value: data.resourcesUtilized || 0 },
      { name: 'Active Incidents', value: data.activeCount || 0 },
    ];
  }, [data]);

  if (isLoading) return <Loading />;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Analytics & Insights</h2>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Incident Trends</h3>
          <LineChart width={500} height={300} data={data?.trend || []}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="date" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="count" stroke="#8884d8" />
          </LineChart>
        </div>
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Resource Utilization</h3>
          <BarChart width={500} height={300} data={chartData}>
            <CartesianGrid strokeDasharray="3 3" stroke="#444" />
            <XAxis dataKey="name" stroke="#aaa" />
            <YAxis stroke="#aaa" />
            <Tooltip />
            <Bar dataKey="value" fill="#82ca9d" />
          </BarChart>
        </div>
        <div className="bg-gray-800/50 border border-gray-700 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4">Severity Breakdown</h3>
          <PieChart width={400} height={300}>
            <Pie
              data={data?.severityDistribution || []}
              cx={200}
              cy={150}
              outerRadius={100}
              fill="#8884d8"
              dataKey="value"
              label
            >
              {(data?.severityDistribution || []).map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </div>
      </div>
    </div>
  );
}