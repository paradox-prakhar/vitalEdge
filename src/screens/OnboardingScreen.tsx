import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { HeartPulse, ChevronRight, Sparkles } from 'lucide-react-native';

/**
 * OnboardingScreen
 * Restored high-fidelity UI using NativeWind v4.
 */
export default function OnboardingScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      <View className="flex-1 px-8 items-center justify-center">

        <View className="w-24 h-24 rounded-[32px] bg-primary/10 items-center justify-center mb-10 border border-primary/20">
          <HeartPulse size={56} color="#0058be" strokeWidth={1.5} />
          <View className="absolute -top-2 -right-2 bg-white w-10 h-10 rounded-xl shadow-lg items-center justify-center">
            <Sparkles size={20} color="#0058be" />
          </View>
        </View>

        <View className="items-center">
          <View className="bg-primary/5 px-4 py-1.5 rounded-full border border-primary/10 mb-4">
            <Text className="text-[11px] font-bold text-primary uppercase tracking-[3px]">Clinical Suite v2.0</Text>
          </View>
          <Text className="text-4xl font-black text-onSurface text-center mb-6 tracking-tighter">
            VitalEdge
          </Text>
          <Text className="text-base text-outline text-center leading-6 font-medium px-4">
            Precision TinyML physiological tracking at your fingertips. Real-time clinical intelligence for everyday health.
          </Text>
        </View>

      </View>

      <View className="px-8 pb-12">
        <TouchableOpacity
          className="bg-primary h-16 rounded-[24px] flex-row items-center justify-center shadow-lg shadow-primary/30"
          activeOpacity={0.85}
          onPress={() => navigation.replace('Login')}
        >
          <Text className="text-white text-lg font-bold uppercase tracking-[2px] ml-2">
            Get Started
          </Text>
          <View className="ml-3 w-8 h-8 rounded-full bg-white/20 items-center justify-center">
            <ChevronRight size={20} color="white" />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
