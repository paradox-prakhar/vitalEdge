import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';

export default function RegisterScreen() {
  const navigation = useNavigation<any>();
  return (
    <SafeAreaView className="flex-1 bg-white p-8 justify-center">
      <Text className="text-3xl font-black mb-8">Create Account</Text>
      <TextInput className="bg-gray-50 p-4 rounded-2xl mb-4" placeholder="Name" />
      <TextInput className="bg-gray-50 p-4 rounded-2xl mb-4" placeholder="Email" />
      <TextInput className="bg-gray-50 p-4 rounded-2xl mb-8" placeholder="Password" secureTextEntry />
      <TouchableOpacity className="bg-primary py-4 rounded-2xl items-center" onPress={() => navigation.navigate('Dashboard')}>
        <Text className="text-white font-bold text-lg">Sign Up</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
}
