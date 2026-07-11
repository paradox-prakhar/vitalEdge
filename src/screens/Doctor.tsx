import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  MessageSquare,
  Video,
  Calendar,
  Star,
  MapPin,
  ChevronLeft,
  Phone,
  Clock
} from 'lucide-react-native';
import { Colors } from '../theme/colors';

const C = Colors.light;

const DOCTOR = {
  name: 'Dr. Sarah Wilson',
  specialty: 'Senior Cardiologist',
  rating: '4.9',
  reviews: '120+',
  experience: '12 years',
  hospital: 'Metropolitan Heart Institute',
  location: '24th Avenue, NY',
  availability: 'Available Today'
};

export default function Doctor() {
  const navigation = useNavigation();

  return (
    <SafeAreaView className="flex-1 bg-surface" edges={['top', 'left', 'right']}>
      {/* Custom Header */}
      <View className="flex-row items-center px-6 py-4 bg-white border-b border-gray-100">
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          className="w-10 h-10 bg-gray-50 rounded-full items-center justify-center border border-gray-100"
        >
          <ChevronLeft size={24} color="#1f2937" />
        </TouchableOpacity>
        <Text className="text-lg font-bold text-gray-900 ml-4">My Physician</Text>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ padding: 24, paddingBottom: 120 }}>

        {/* Doctor Profile Card */}
        <View className="items-center mb-8">
          <View className="w-32 h-32 rounded-full bg-blue-50 border-4 border-white shadow-xl shadow-blue-100 items-center justify-center mb-6 overflow-hidden">
             <View className="w-full h-full bg-primary items-center justify-center">
                <Text className="text-white text-4xl font-black">SW</Text>
             </View>
          </View>
          <Text className="text-2xl font-black text-gray-900 tracking-tight">{DOCTOR.name}</Text>
          <Text className="text-primary font-bold uppercase tracking-widest text-xs mt-1">{DOCTOR.specialty}</Text>

          <View className="flex-row items-center mt-4 bg-white px-4 py-2 rounded-full border border-gray-100 shadow-sm">
            <Star size={16} color="#fbbf24" fill="#fbbf24" />
            <Text className="text-gray-900 font-black ml-1.5">{DOCTOR.rating}</Text>
            <Text className="text-gray-400 font-medium ml-1">({DOCTOR.reviews} reviews)</Text>
          </View>
        </View>

        {/* Stats Row */}
        <View className="flex-row gap-4 mb-8">
          <View className="flex-1 bg-white p-5 rounded-[32px] items-center border border-gray-100 shadow-sm">
            <Text className="text-primary font-black text-xl">{DOCTOR.experience}</Text>
            <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Experience</Text>
          </View>
          <View className="flex-1 bg-white p-5 rounded-[32px] items-center border border-gray-100 shadow-sm">
             <View className="flex-row items-center">
                <Clock size={16} color="#059669" />
                <Text className="text-green-600 font-black text-xl ml-2">Active</Text>
             </View>
            <Text className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">Availability</Text>
          </View>
        </View>

        {/* Location Section */}
        <View className="bg-white p-6 rounded-[32px] mb-8 border border-gray-100 shadow-sm">
          <View className="flex-row items-center mb-4">
            <View className="w-10 h-10 rounded-2xl bg-gray-50 items-center justify-center mr-4">
              <MapPin size={20} color={C.primary} />
            </View>
            <View className="flex-1">
              <Text className="text-gray-900 font-bold text-base">{DOCTOR.hospital}</Text>
              <Text className="text-gray-500 text-xs font-medium">{DOCTOR.location}</Text>
            </View>
          </View>
          <TouchableOpacity className="bg-gray-50 py-4 rounded-2xl items-center border border-gray-100">
            <Text className="text-gray-900 font-bold text-xs uppercase tracking-widest">Get Directions</Text>
          </TouchableOpacity>
        </View>

        {/* Actions */}
        <View className="gap-4">
          <TouchableOpacity className="bg-primary h-18 py-5 rounded-[24px] flex-row items-center justify-center shadow-lg shadow-primary/20">
            <Video size={22} color="white" />
            <Text className="text-white font-black ml-3 uppercase tracking-widest">Tele-Consultation</Text>
          </TouchableOpacity>

          <View className="flex-row gap-4">
            <TouchableOpacity className="flex-1 bg-white border border-gray-100 h-16 rounded-[24px] flex-row items-center justify-center shadow-sm">
              <MessageSquare size={20} color={C.primary} />
              <Text className="text-primary font-black ml-3 uppercase tracking-widest text-xs">Chat</Text>
            </TouchableOpacity>

            <TouchableOpacity className="flex-1 bg-white border border-gray-100 h-16 rounded-[24px] flex-row items-center justify-center shadow-sm">
              <Phone size={20} color="#059669" />
              <Text className="text-green-600 font-black ml-3 uppercase tracking-widest text-xs">Call</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity className="bg-gray-900 h-18 py-5 rounded-[24px] flex-row items-center justify-center mt-2">
            <Calendar size={20} color="white" />
            <Text className="text-white font-black ml-3 uppercase tracking-widest">Book Appointment</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}
