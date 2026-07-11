import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { LineChart } from 'react-native-gifted-charts';
import { useHealthStore } from '../../store/healthStore';
import { Activity } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const SpO2Chart = () => {
  const spo2 = useHealthStore((state) => state.currentReading?.vitals.spo2 ?? 0);
  const history = useHealthStore((state) => state.history);

  const data = history.map(h => ({ value: h.vitals.spo2 || 0 }));
  const chartData = data.length ? data : [{ value: 0 }];

  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
      <View className="flex-row items-center mb-1">
        <Activity size={14} color="#3b82f6" />
        <Text className="ml-2 font-black text-gray-400 uppercase tracking-widest text-[10px]">SpO2</Text>
      </View>
      <View className="flex-row items-baseline mb-4">
        <Text className="text-2xl font-black text-gray-900">{spo2}</Text>
        <Text className="text-[10px] font-bold text-gray-400 ml-0.5">%</Text>
      </View>

      <View className="ml-[-30]">
        <LineChart
          data={chartData}
          height={80}
          width={SCREEN_WIDTH / 2 - 60}
          thickness={3}
          color="#3b82f6"
          hideDataPoints
          animateOnDataChange={false}
          areaChart
          startFillColor="#3b82f6"
          startOpacity={0.1}
          endFillColor="#3b82f6"
          endOpacity={0.01}
          noOfSections={2}
          maxValue={100}
          stepValue={50}
          yAxisTextStyle={{ color: '#94a3b8', fontSize: 9, fontWeight: 'bold' }}
          yAxisThickness={0}
          xAxisThickness={0}
          hideRules
        />
      </View>
    </View>
  );
};
