import { useState, useEffect, useRef } from 'react';
import { useHealthStore } from '../store/healthStore';

const MAX_BUFFER_SIZE = 400; // Visible samples window

/**
 * useECGBuffer Hook
 * Manages a rolling circular buffer of ECG samples.
 * Appends new packets from the store and removes oldest samples.
 */
export const useECGBuffer = () => {
  const currentECG = useHealthStore((state: any) => state.currentReading?.ecg);
  const [buffer, setBuffer] = useState<number[]>(new Array(MAX_BUFFER_SIZE).fill(0));
  const bufferRef = useRef<number[]>(new Array(MAX_BUFFER_SIZE).fill(0));

  useEffect(() => {
    if (!currentECG || !currentECG.samples) return;

    const newSamples = currentECG.samples;

    // Efficiently update rolling buffer
    const updatedBuffer = [...bufferRef.current.slice(newSamples.length), ...newSamples];
    bufferRef.current = updatedBuffer;
    setBuffer(updatedBuffer);

  }, [currentECG]);

  return {
    buffer,
    samplingRate: currentECG?.samplingRate || 250,
    lead: currentECG?.lead || 'Lead II'
  };
};
