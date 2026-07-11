import React from 'react';
import { View, Dimensions, Text } from 'react-native';
import { Canvas } from '@shopify/react-native-skia';
import { ECGGrid } from './ECGGrid';
import { ECGWave } from './ECGWave';
import { useECGBuffer } from '../../hooks/useECGBuffer';
import { useHealthStore } from '../../store/healthStore';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

/**
 * ECGCanvas Component
 * Orchestrates the grid and the rolling waveform in a professional monitor style.
 */
export const ECGCanvas = () => {
  const { buffer, samplingRate, lead } = useECGBuffer();
  const heartRate = useHealthStore((state: any) => state.currentReading?.heartRate || '--');

  const canvasWidth = SCREEN_WIDTH - 64; // Responsive width
  const canvasHeight = 160;

  return (
    <View className="bg-white rounded-[32px] border border-gray-100 shadow-sm overflow-hidden mb-6">
      {/* Meta Info Header */}
      <View className="flex-row justify-between items-center px-6 py-4 bg-gray-50/50 border-b border-gray-50">
        <View>
          <Text className="text-gray-900 font-black text-sm">{lead}</Text>
          <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">{samplingRate} Hz</Text>
        </View>
        <View className="items-end">
          <Text className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">Real-time HR</Text>
          <View className="flex-row items-baseline">
            <Text className="text-xl font-black text-red-600">{heartRate}</Text>
            <Text className="text-[10px] font-bold text-gray-400 ml-1 uppercase">Bpm</Text>
          </View>
        </View>
      </View>

      {/* Main Rendering Area */}
      <View className="items-center justify-center py-4 bg-white">
        <Canvas style={{ width: canvasWidth, height: canvasHeight }}>
          <ECGGrid width={canvasWidth} height={canvasHeight} />
          <ECGWave buffer={buffer} width={canvasWidth} height={canvasHeight} />
        </Canvas>
      </View>

      {/* Grid Scale Labels */}
      <View className="flex-row justify-between px-6 pb-4">
        <Text className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">25 mm/s</Text>
        <Text className="text-[9px] font-bold text-gray-300 uppercase tracking-widest">10 mm/mV</Text>
      </View>
    </View>
  );
};
