import { useEffect } from 'react';
import { healthDataService } from '../services/HealthDataService';

export const useHealthMonitor = () => {
  useEffect(() => {
    healthDataService.start();
    return () => healthDataService.stop();
  }, []);
};
