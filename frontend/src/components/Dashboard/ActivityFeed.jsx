import React from 'react';

export default function ActivityFeed({ activities = [] }) {
  return (
    <div className="bg-gray-800/50 backdrop-blur border border-gray-700 rounded-xl p-4">
      <h3 className="text-lg font-semibold mb-3">Live Activity</h3>
      <div className="space-y-2 max-h-64 overflow-y-auto text-sm">
        {activities.length === 0 ? (
          <p className="text-gray-500">No activity yet</p>
        ) : (
          activities.map((act, i) => (
            <div key={i} className="flex gap-2 items-start">
              <span className="w-2 h-2 mt-1.5 bg-blue-400 rounded-full flex-shrink-0" />
              <div>
                <p className="text-gray-300">{act.message}</p>
                <p className="text-xs text-gray-500">
                  {new Date().toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}