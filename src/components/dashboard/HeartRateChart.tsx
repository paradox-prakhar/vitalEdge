import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { useHealthStore } from '../../store/healthStore';
import { Heart } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const HeartRateChart = () => {
  const heartRate = useHealthStore((state) => state.currentReading?.vitals.heartRate ?? 0);
  const history = useHealthStore((state) => state.history);

  const data = history.map(h => ({ value: h.vitals.heartRate || 0 }));
  const chartData = data.length ? data : [{ value: 0 }];

  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm mb-4">
      <View className="flex-row justify-between mb-4">
        <View className="flex-row items-center">
          <Heart size={18} color="#ef4444" fill="#ef4444" />
          <Text className="ml-2 font-black text-gray-900 uppercase tracking-widest text-[10px]">Heart Rate</Text>
        </View>
        <View className="flex-row items-baseline">
           <Text className="text-2xl font-black text-gray-900">{heartRate}</Text>
           <Text className="text-[10px] font-bold text-gray-400 ml-1">BPM</Text>
        </View>
      </View>

      <View className="ml-[-20]">
        <LineChart
          data={chartData}
          height={100}
          width={SCREEN_WIDTH - 100}
          thickness={3}
          color="#ef4444"
          hideDataPoints
          animateOnDataChange={false}
          areaChart
          startFillColor="#ef4444"
          startOpacity={0.2}
          endFillColor="#ef4444"
          endOpacity={0.01}
          noOfSections={3}
          maxValue={160}
          stepValue={40}
          yAxisTextStyle={{ color: '#94a3b8', fontSize: 10, fontWeight: 'bold' }}
          yAxisThickness={0}
          xAxisThickness={0}
          hideRules
        />
      </View>
    </View>
  );
};
