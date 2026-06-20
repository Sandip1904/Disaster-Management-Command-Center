import React, { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { fetchResources } from '../../services/api';
import useStore from '../../store/useStore';
import Loading from '../common/Loading';

export default function ResourceAllocation() {
  const resources = useStore((s) => s.resources);
  const setResources = useStore((s) => s.setResources);
  const { data, isLoading } = useQuery({ queryKey: ['resources'], queryFn: fetchResources });

  useEffect(() => {
    if (data) setResources(data);
  }, [data, setResources]);

  if (isLoading) return <Loading />;

  const typeIcons = {
    ambulance: '🚑',
    fire_truck: '🚒',
    boat: '🚤',
    food: '🍲',
    medical: '💊',
    water: '💧',
    shelter: '🏠',
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold">Resource Allocation</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {resources.map((res) => (
          <div
            key={res._id}
            className="bg-gray-800/50 border border-gray-700 rounded-xl p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <span className="text-2xl">{typeIcons[res.type] || '📦'}</span>
              <div>
                <p className="font-medium capitalize">{res.type.replace('_', ' ')}</p>
                <p className="text-sm text-gray-400">
                  Available: {res.available} / Total: {res.total}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm text-gray-400">{res.location?.address || 'Unassigned'}</p>
              <div className="w-24 h-2 bg-gray-700 rounded-full mt-1">
                <div
                  className="h-2 bg-green-500 rounded-full"
                  style={{ width: `${(res.available / res.total) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}