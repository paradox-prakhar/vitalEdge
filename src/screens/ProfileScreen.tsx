import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { useAuthStore } from '../store/useAuthStore';

export default function ProfileScreen() {
  const navigation = useNavigation();
  const { user } = useAuthStore();
  return (
    <SafeAreaView className="flex-1 bg-white p-8">
      <Text className="text-2xl font-black mb-8">My Profile</Text>
      <Text className="text-lg">Name: {user?.name}</Text>
      <Text className="text-lg">Email: {user?.email}</Text>
      <TouchableOpacity className="mt-12 p-4 bg-gray-100 items-center rounded-2xl" onPress={() => navigation.goBack()}><Text>Back</Text></TouchableOpacity>
    </SafeAreaView>
  );
}
