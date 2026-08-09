import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar, Switch, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  ChevronLeft,
  ChevronRight,
  Bell,
  Shield,
  CircleHelp,
  Info,
  Smartphone,
  Moon,
  LogOut,
  User,
  Database,
  Lock,
  Bluetooth,
  Cpu
} from 'lucide-react-native';
import { useAuthStore } from '../store/useAuthStore';
import { useHealthStore } from '../store/healthStore';
import { bleService } from '../services/BLEService';
import { healthDataService } from '../services/HealthDataService';

function SettingItem({
  icon: Icon,
  label,
  value,
  onPress,
  isLast,
  destructive,
  hasSwitch,
  switchValue
}: any) {
  return (
    <TouchableOpacity
      className={`flex-row items-center py-4 ${!isLast ? 'border-b border-gray-100' : ''}`}
      activeOpacity={onPress ? 0.6 : 1}
      onPress={onPress}
    >
      <View className={`w-10 h-10 rounded-2xl items-center justify-center mr-4 ${destructive ? 'bg-red-50' : 'bg-gray-50'}`}>
        <Icon size={20} color={destructive ? '#ef4444' : '#191c1e'} />
      </View>
      <Text className={`flex-1 text-base font-semibold ${destructive ? 'text-red-600' : 'text-gray-900'}`}>
        {label}
      </Text>
      {hasSwitch ? (
        <Switch
          value={switchValue}
          trackColor={{ false: '#e2e8f0', true: '#0058be' }}
          ios_backgroundColor="#e2e8f0"
        />
      ) : (
        <View className="flex-row items-center">
          {value && <Text className="text-sm text-gray-400 mr-2 font-bold uppercase">{value}</Text>}
          {!destructive && <ChevronRight size={18} color="#d1d5db" />}
        </View>
      )}
    </TouchableOpacity>
  );
}

export default function SettingsScreen() {
  const navigation = useNavigation<any>();
  const { logout, user } = useAuthStore();
  const isMonitoring = useHealthStore((state: any) => state.isMonitoringActive);

  const handleDeviceSwitch = async () => {
    // Disconnect any existing BLE or stop simulation
    await bleService.disconnect();
    healthDataService.stop();
    navigation.navigate('BluetoothScan');
  };

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      <View className="flex-row items-center px-6 py-4 bg-white border-b border-gray-100">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center border border-gray-100">
          <ChevronLeft size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-900 ml-4">System Configuration</Text>
      </View>

      <ScrollView className="flex-1 px-4" contentContainerStyle={{ paddingBottom: 140 }}>

        <Text className="text-[10px] font-black text-primary uppercase tracking-[3px] mt-10 mb-4 px-2">Hardware Connectivity</Text>
        <View className="bg-white rounded-[32px] px-6 border border-gray-100 shadow-sm">
          <SettingItem
            icon={Bluetooth}
            label="Connect Clinical Sensor"
            value={isMonitoring ? "Connected" : "Disconnected"}
            onPress={handleDeviceSwitch}
          />
          <SettingItem
            icon={Cpu}
            label="Raspberry Pi Settings"
            isLast
            onPress={() => {}}
          />
        </View>

        <Text className="text-[10px] font-black text-primary uppercase tracking-[3px] mt-10 mb-4 px-2">Patient Account</Text>
        <View className="bg-white rounded-[32px] px-6 border border-gray-100 shadow-sm">
          <SettingItem icon={User} label="Profile Details" value={user?.bloodType} onPress={() => navigation.navigate('Profile')} />
          <SettingItem icon={Bell} label="Vital Notifications" hasSwitch switchValue={true} />
          <SettingItem icon={Lock} label="Biometric Security" isLast hasSwitch switchValue={true} />
        </View>

        <Text className="text-[10px] font-black text-primary uppercase tracking-[3px] mt-10 mb-4 px-2">System & Support</Text>
        <View className="bg-white rounded-[32px] px-6 border border-gray-100 shadow-sm">
          <SettingItem icon={CircleHelp} label="Help Center" onPress={() => {}} />
          <SettingItem icon={Info} label="Platform Version" value="v2.4.1" isLast onPress={() => {}} />
        </View>

        <TouchableOpacity
          onPress={() => logout()}
          className="mt-10 bg-white rounded-[32px] px-6 border border-red-50 shadow-sm py-4 flex-row items-center justify-center"
        >
          <LogOut size={20} color="#ef4444" />
          <Text className="text-red-600 font-bold ml-3 uppercase tracking-widest text-xs">Sign Out Platform</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
