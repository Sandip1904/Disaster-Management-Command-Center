import { useEffect, useRef } from 'react';
import { io } from 'socket.io-client';
import useStore from '../store/useStore';

export function useSocket() {
  const socketRef = useRef(null);
  const setIncidents = useStore((s) => s.setIncidents);
  const setResources = useStore((s) => s.setResources);
  const setAlerts = useStore((s) => s.setAlerts);
  const setTeams = useStore((s) => s.setTeams);
  const addActivity = useStore((s) => s.addActivity);

  useEffect(() => {
    const socket = io('/', {
      transports: ['websocket'],
      reconnection: true,
      reconnectionAttempts: Infinity,
      reconnectionDelay: 1000,
    });
    socketRef.current = socket;

    socket.on('connect', () => addActivity({ type: 'connection', message: 'Connected to server' }));
    socket.on('disconnect', () => addActivity({ type: 'disconnection', message: 'Disconnected' }));
    socket.on('incidents:update', (data) => {
      setIncidents(data.incidents);
      addActivity({ type: 'incident', message: 'Incidents updated' });
    });
    socket.on('resources:update', (data) => {
      setResources(data.resources);
      addActivity({ type: 'resource', message: 'Resources updated' });
    });
    socket.on('alerts:update', (data) => {
      setAlerts(data.alerts);
      addActivity({ type: 'alert', message: 'Alerts updated' });
    });
    socket.on('teams:update', (data) => {
      setTeams(data.teams);
      addActivity({ type: 'team', message: 'Teams updated' });
    });

    return () => {
      socket.disconnect();
    };
  }, [setIncidents, setResources, setAlerts, setTeams, addActivity]);
}