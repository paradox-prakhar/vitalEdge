import React from 'react';
import { View, Text } from 'react-native';
import { AlertTriangle } from 'lucide-react-native';

export const AlertCard = ({ alert }: any) => (
  <View className="p-4 rounded-2xl mb-3 flex-row items-center border bg-red-50 border-red-100">
    <AlertTriangle size={20} color="#ef4444" />
    <View className="ml-4 flex-1">
      <Text className="font-bold text-sm text-red-900">{alert.message}</Text>
      <Text className="text-gray-500 text-xs">{new Date(alert.timestamp).toLocaleTimeString()}</Text>
    </View>
  </View>
);
