import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  ChevronLeft,
  Pill,
  Clock,
  Plus,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Sparkles
} from 'lucide-react-native';

const MEDICATIONS = [
  { id: '1', name: 'Lisinopril', dosage: '10mg', frequency: 'Once daily', time: '08:00 AM', status: 'Taken', taken: true, color: '#3b82f6' },
  { id: '2', name: 'Atorvastatin', dosage: '20mg', frequency: 'Before bed', time: '09:00 PM', status: 'Pending', taken: false, color: '#a855f7' },
  { id: '3', name: 'Metformin', dosage: '500mg', frequency: 'With meals', time: '12:00 PM', status: 'Pending', taken: false, color: '#f97316' }
];

export default function Medication() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
      {/* Header */}
      <View className="flex-row items-center justify-between px-6 py-4 bg-white border-b border-gray-100">
        <View className="flex-row items-center">
          <TouchableOpacity
            onPress={() => navigation.goBack()}
            className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center border border-gray-100"
          >
            <ChevronLeft size={24} color="#1f2937" />
          </TouchableOpacity>
          <Text className="text-lg font-bold text-gray-900 ml-4">Medications</Text>
        </View>
        <TouchableOpacity className="w-12 h-12 bg-primary rounded-2xl items-center justify-center shadow-lg shadow-primary/20">
          <Plus size={24} color="white" />
        </TouchableOpacity>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24, paddingBottom: 140 }}>

        {/* Adherence Card */}
        <View className="bg-white p-8 rounded-[40px] border border-gray-100 mb-10 shadow-sm">
          <View className="flex-row items-center gap-2 mb-4">
             <Sparkles size={16} color="#0058be" />
             <Text className="text-gray-400 font-bold uppercase tracking-[3px] text-[10px]">Daily Adherence</Text>
          </View>
          <View className="flex-row items-center">
            <Text className="text-5xl font-black text-gray-900">33%</Text>
            <View className="ml-6 flex-1 h-3 bg-gray-100 rounded-full overflow-hidden">
              <View style={{ width: '33%' }} className="h-full bg-primary" />
            </View>
          </View>
          <Text className="text-primary font-bold mt-4 text-xs">2 doses remaining for today</Text>
        </View>

        <Text className="text-gray-400 font-bold uppercase tracking-[3px] mb-4 px-1 text-[10px]">Daily Schedule</Text>

        {MEDICATIONS.map((med) => (
          <View key={med.id} className="bg-white p-6 rounded-[32px] border border-gray-100 mb-4 shadow-sm">
            <View className="flex-row justify-between items-start mb-6">
              <View className="flex-row items-center">
                <View style={{ backgroundColor: `${med.color}15` }} className="w-14 h-14 rounded-2xl items-center justify-center">
                  <Pill size={28} color={med.color} />
                </View>
                <View className="ml-4">
                  <Text className="text-xl font-black text-gray-900">{med.name}</Text>
                  <Text className="text-gray-500 font-bold text-xs uppercase tracking-widest mt-0.5">{med.dosage} • {med.frequency}</Text>
                </View>
              </View>
              <View className={`px-3 py-1.5 rounded-full flex-row items-center ${med.taken ? 'bg-green-50' : 'bg-gray-50'}`}>
                <Clock size={12} color={med.taken ? '#059669' : '#6b7280'} />
                <Text className={`text-[10px] font-black ml-1.5 uppercase tracking-widest ${med.taken ? 'text-green-700' : 'text-gray-500'}`}>{med.time}</Text>
              </View>
            </View>

            <TouchableOpacity
              className={`py-5 rounded-[24px] items-center justify-center flex-row ${med.taken ? 'bg-green-600 shadow-lg shadow-green-100' : 'border border-primary/20 bg-primary/5'}`}
              activeOpacity={0.8}
            >
              {med.taken ? (
                <>
                  <CheckCircle2 size={20} color="white" strokeWidth={3} />
                  <Text className="text-white font-black ml-2 uppercase tracking-[2px] text-xs">Taken Successfully</Text>
                </>
              ) : (
                <>
                  <Text className="text-primary font-black mr-2 uppercase tracking-[2px] text-xs">Mark as Taken</Text>
                  <ArrowRight size={16} color="#0058be" />
                </>
              )}
            </TouchableOpacity>
          </View>
        ))}

        {/* AI Insight */}
        <View className="bg-gray-900 p-8 rounded-[40px] shadow-2xl shadow-black/30 mt-6">
          <AlertCircle size={32} color="white" className="mb-4" />
          <Text className="text-white font-black text-2xl mb-2 tracking-tight">Prescription Alert</Text>
          <Text className="text-white/60 text-sm font-medium leading-6 italic">
            TinyML analysis indicates potential interaction between current vitals and Metformin dosage. Follow-up consultation scheduled for Tuesday.
          </Text>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
