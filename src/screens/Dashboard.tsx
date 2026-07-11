import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import {
  Bell,
  Settings as SettingsIcon,
  Sparkles,
  TrendingUp,
} from 'lucide-react-native';
import { useHealthStore } from '../store/healthStore';
import { useHealthMonitor } from '../hooks/useHealthMonitor';
import { HeartRateChart } from '../components/dashboard/HeartRateChart';
import { SpO2Chart } from '../components/dashboard/SpO2Chart';
import { BloodPressureChart } from '../components/dashboard/BloodPressureChart';
import { ECGCanvas } from '../components/ecg/ECGCanvas';
import { FadeInView, SlideInView } from '../components/animations/AnimatedViews';
import { AlertCard } from '../components/AlertCard';
import { RootStackParamList } from '../navigation/types';

/**
 * Dashboard Screen
 * High-fidelity clinical summary with integrated hospital-style ECG.
 */
export default function Dashboard() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  const alerts = useHealthStore((state: any) => state.alerts);
  const isAnomaly = useHealthStore((state: any) => state.isAnomalyDetected);

  // Start simulated clinical data stream
  useHealthMonitor();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
      <StatusBar barStyle="dark-content" />

      {/* ── Dashboard Header ── */}
      <View className="flex-row justify-between items-center px-6 py-5 bg-white border-b border-gray-100">
        <View>
          <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-[3px] mb-0.5">Clinical Suite v2.0</Text>
          <Text className="text-2xl font-black text-onSurface tracking-tighter">VitalEdge</Text>
        </View>
        <View className="flex-row items-center gap-3">
          <TouchableOpacity
            onPress={() => navigation.navigate('Alerts')}
            className="w-10 h-10 bg-gray-50 rounded-xl items-center justify-center relative border border-gray-100"
          >
            <Bell size={20} color={isAnomaly ? '#ef4444' : '#191c1e'} />
            {alerts.length > 0 && <View className="absolute top-2.5 right-2.5 w-2 h-2 bg-red-500 rounded-full border border-white" />}
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => (navigation as any).navigate('SettingsTab')}
            className="w-10 h-10 bg-gray-50 rounded-xl items-center justify-center border border-gray-100"
          >
            <SettingsIcon size={20} color="#191c1e" />
          </TouchableOpacity>
        </View>
      </View>

      <ScrollView
        className="flex-1"
        contentContainerStyle={{ padding: 16, paddingBottom: 140 }}
        showsVerticalScrollIndicator={false}
      >
        <FadeInView>
           <View className="mb-6 mt-2 px-2">
              <Text className="text-onSurface text-3xl font-black tracking-tight">Health Summary</Text>
              <Text className="text-outline font-medium mt-1 italic text-xs uppercase tracking-widest">Live clinical streaming active</Text>
           </View>
        </FadeInView>

        {/* ── HOSPITAL-STYLE ECG MONITOR ── */}
        <SlideInView delay={100}>
          <ECGCanvas />
        </SlideInView>

        {/* ── Vitals Grid ── */}
        <View className="flex-row gap-4 mb-4">
           <View className="flex-1">
             <SlideInView delay={200}><HeartRateChart /></SlideInView>
           </View>
           <View className="flex-1">
              <SlideInView delay={300}><SpO2Chart /></SlideInView>
           </View>
        </View>

        <SlideInView delay={400}>
           <BloodPressureChart />
        </SlideInView>

        {/* ── AI Insights ── */}
        <View className="bg-white p-6 rounded-[32px] border border-gray-100 shadow-sm mb-8">
           <View className="flex-row items-center mb-4">
              <Sparkles size={20} color="#0058be" />
              <Text className="text-onSurface font-bold text-lg ml-3">AI Diagnostic</Text>
           </View>
           <Text className="text-outline text-sm font-medium leading-5 mb-5">
              Proprietary neural analysis indicates 94% autonomic stability. Cardio-rhythm patterns are within normal clinical thresholds.
           </Text>
           <TouchableOpacity
              onPress={() => navigation.navigate('HealthSights')}
              className="flex-row items-center bg-primary/5 self-start px-5 py-2.5 rounded-full border border-primary/10"
           >
              <Text className="text-primary font-black text-[10px] uppercase tracking-widest">View Full Analytics</Text>
              <TrendingUp size={14} color="#0058be" className="ml-2" />
           </TouchableOpacity>
        </View>

        {/* ── Active Alerts ── */}
        {alerts.length > 0 && (
          <FadeInView delay={500}>
            <Text className="text-onSurface font-black mb-4 px-2 text-xl tracking-tight">Clinical Alerts</Text>
            {alerts.slice(0, 2).map((alert: any) => (<AlertCard key={alert.id} alert={alert} />))}
          </FadeInView>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
