import React, { useState, useEffect } from 'react';
import { Activity, AlertCircle, CheckCircle } from 'lucide-react';
import { healthAPI } from '@/lib/api';

export function HealthCheck() {
  const [status, setStatus] = useState<'checking' | 'healthy' | 'error'>('checking');
  const [lastChecked, setLastChecked] = useState<Date | null>(null);

  const checkHealth = async () => {
    setStatus('checking');
    try {
      await healthAPI.check();
      setStatus('healthy');
      setLastChecked(new Date());
    } catch (error) {
      setStatus('error');
      setLastChecked(new Date());
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30 seconds
    return () => clearInterval(interval);
  }, []);

  const getStatusIcon = () => {
    switch (status) {
      case 'checking':
        return <Activity className="w-4 h-4 text-warning-600 animate-pulse" />;
      case 'healthy':
        return <CheckCircle className="w-4 h-4 text-success-600" />;
      case 'error':
        return <AlertCircle className="w-4 h-4 text-error-600" />;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case 'checking': return 'Checking...';
      case 'healthy': return 'Backend Online';
      case 'error': return 'Backend Offline';
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'checking': return 'text-warning-600';
      case 'healthy': return 'text-success-600';
      case 'error': return 'text-error-600';
    }
  };

  return (
    <button
      onClick={checkHealth}
      className="flex items-center space-x-2 px-3 py-1.5 rounded-lg bg-secondary-50 hover:bg-secondary-100 transition-colors duration-200"
      title={lastChecked ? `Last checked: ${lastChecked.toLocaleTimeString()}` : 'Click to check backend status'}
    >
      {getStatusIcon()}
      <span className={`text-sm font-medium ${getStatusColor()}`}>
        {getStatusText()}
      </span>
    </button>
  );
}