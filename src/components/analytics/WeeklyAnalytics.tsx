import React, { useMemo } from 'react';
import { View } from 'react-native';
import { CartesianChart, Line } from 'victory-native';
import { useHealthStore } from '../../store/healthStore';

/**
 * WeeklyAnalytics Component
 * Uses Victory Native v41+ for high-performance clinical trends.
 */
export const WeeklyAnalytics = () => {
  const history = useHealthStore((state: any) => state.history);

  const data: any[] = useMemo(() => {
    if (!history || history.length === 0) return [{ x: 0, y: 0 }];
    return history.map((item: any, index: number) => ({
      x: index,
      y: Number(item.vitals?.heartRate || 0)
    }));
  }, [history]);

  return (
    <View style={{ height: 200 }} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm">
      {data.length > 1 ? (
        <CartesianChart
          data={data}
          xKey="x"
          yKeys={["y"]}
        >
          {({ points }) => (
            <Line
              points={(points as any).y}
              color="#ef4444"
              strokeWidth={3}
              animate={{ type: "timing", duration: 500 }}
            />
          )}
        </CartesianChart>
      ) : (
        <View className="flex-1 items-center justify-center bg-gray-50 rounded-2xl">
          {/* Waiting for clinical data stream... */}
        </View>
      )}
    </View>
  );
};
