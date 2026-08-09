import { useEffect } from 'react';
import { healthDataService } from '../services/HealthDataService';

export const useHealthMonitor = () => {
  useEffect(() => {
    // Note: If real hardware is connected via BLEService,
    // it will update the store directly.
    // We only start simulation here if needed.
    return () => healthDataService.stop();
  }, []);
};
