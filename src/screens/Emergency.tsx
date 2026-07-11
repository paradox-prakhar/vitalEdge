import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, Linking, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  Phone,
  ShieldAlert,
  ChevronLeft,
  User,
  AlertTriangle,
  MapPin,
  Siren
} from 'lucide-react-native';

export default function Emergency() {
  const navigation = useNavigation();

  const handleEmergencyCall = () => {
    Linking.openURL('tel:911');
  };

  return (
    <SafeAreaView className="flex-1 bg-red-50" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-red-100">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 bg-red-50 rounded-full items-center justify-center border border-red-100"
        >
          <ChevronLeft size={24} color="#ef4444" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-red-600 ml-4 uppercase tracking-[2px]">Emergency Protocol</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24, paddingBottom: 140 }}>

        {/* Warning Card */}
        <View className="bg-white p-8 rounded-[40px] items-center border border-red-100 shadow-sm mb-8">
          <View className="w-24 h-24 rounded-full bg-red-50 items-center justify-center mb-6 border-2 border-dashed border-red-200">
             <View className="w-18 h-18 rounded-full bg-red-500 items-center justify-center shadow-xl shadow-red-200">
                <Siren size={38} color="white" />
             </View>
          </View>
          <Text className="text-3xl font-black text-gray-900 text-center tracking-tight">Urgent Action Required</Text>
          <Text className="text-gray-500 text-center mt-3 text-base font-medium leading-6 px-2">
             A critical physiological anomaly has been detected. Follow the protocol below immediately.
          </Text>
        </View>

        {/* Primary Action */}
        <TouchableOpacity
          onPress={handleEmergencyCall}
          className="bg-red-600 h-24 rounded-[32px] flex-row items-center justify-center shadow-2xl shadow-red-300 mb-10"
          activeOpacity={0.8}
        >
          <Phone size={32} color="white" fill="white" />
          <Text className="text-white font-black text-2xl ml-4 uppercase tracking-widest">Call 911 Now</Text>
        </TouchableOpacity>

        {/* Emergency Contacts */}
        <Text className="text-gray-400 font-bold uppercase tracking-[3px] mb-4 px-1 text-[10px]">Trusted Contacts</Text>
        <View className="bg-white p-6 rounded-[32px] border border-red-100 mb-8 shadow-sm">
          <View className="flex-row items-center justify-between mb-6 pb-6 border-b border-gray-50">
            <View className="flex-row items-center">
              <View className="w-12 h-12 rounded-full bg-gray-50 items-center justify-center mr-4">
                 <User size={24} color="#374151" />
              </View>
              <View>
                <Text className="text-gray-900 font-black text-xl">Jane Doe</Text>
                <Text className="text-red-500 font-bold text-[10px] uppercase tracking-widest mt-0.5">Primary Guardian</Text>
              </View>
            </View>
          </View>
          <TouchableOpacity className="bg-red-50 py-5 rounded-2xl items-center flex-row justify-center border border-red-100">
            <Phone size={20} color="#ef4444" />
            <Text className="text-red-600 font-black ml-3 text-lg">+1 234 567 8900</Text>
          </TouchableOpacity>
        </View>

        {/* Status Section */}
        <View className="bg-red-100 p-6 rounded-[32px] flex-row items-start border border-red-200">
          <MapPin size={24} color="#ef4444" className="mt-1" />
          <View className="ml-4 flex-1">
             <Text className="text-red-900 font-black text-sm uppercase tracking-widest mb-1">Broadcasting GPS</Text>
             <Text className="text-red-800 text-xs font-medium leading-5">
               Your current coordinates and clinical profile have been shared with emergency services.
             </Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
