import React from 'react';
import { View, Text, Dimensions } from 'react-native';
import { BarChart } from 'react-native-gifted-charts';
import { useHealthStore } from '../../store/healthStore';
import { Zap } from 'lucide-react-native';

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export const BloodPressureChart = () => {
  const current = useHealthStore((state) => state.currentReading?.vitals.bloodPressure);
  const history = useHealthStore((state) => state.history).slice(-4);

  const data: any[] = [];
  history.forEach(h => {
    if (h.vitals.bloodPressure) {
      data.push({ value: h.vitals.bloodPressure.systolic, frontColor: '#a855f7', label: 'S' });
      data.push({ value: h.vitals.bloodPressure.diastolic, frontColor: '#e9d5ff', spacing: 12 });
    }
  });

  const finalData = data.length ? data : [{ value: 0 }];

  return (
    <View className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm">
      <View className="flex-row items-center mb-1">
        <Zap size={14} color="#a855f7" />
        <Text className="ml-2 font-black text-gray-400 uppercase tracking-widest text-[10px]">BP</Text>
      </View>
      <View className="flex-row items-baseline mb-4">
        <Text className="text-xl font-black text-gray-900">{current ? `${current.systolic}/${current.diastolic}` : '--/--'}</Text>
      </View>

      <View className="ml-[-25]">
        <BarChart
          data={finalData}
          height={80}
          width={SCREEN_WIDTH / 2 - 60}
          barWidth={6}
          hideRules
          hideYAxisText
          initialSpacing={10}
          spacing={4}
          yAxisThickness={0}
          xAxisThickness={0}
          noOfSections={3}
          maxValue={180}
        />
      </View>
    </View>
  );
};
