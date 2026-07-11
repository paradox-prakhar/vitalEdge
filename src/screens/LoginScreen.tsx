import React from 'react';
import { View, Text, TextInput, TouchableOpacity, StatusBar, KeyboardAvoidingView, Platform, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { HeartPulse, Mail, Lock, ShieldCheck } from 'lucide-react-native';

export default function LoginScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" />
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <ScrollView contentContainerStyle={{ flexGrow: 1 }} showsVerticalScrollIndicator={false}>
          <View className="flex-1 px-8 pt-12 pb-8 justify-between">

            <View className="items-center">
              <View className="w-20 h-20 rounded-3xl bg-primary items-center justify-center shadow-xl shadow-primary/40 mb-6">
                <HeartPulse size={44} color="white" />
              </View>
              <Text className="text-4xl font-black text-onSurface tracking-tighter">VitalEdge</Text>
              <View className="flex-row items-center mt-2 bg-primary/5 px-3 py-1 rounded-full border border-primary/10">
                <ShieldCheck size={14} color="#0058be" />
                <Text className="text-[12px] font-bold text-primary uppercase tracking-[2px] ml-2">Clinical Sign In</Text>
              </View>
            </View>

            <View className="mt-12">
              <View className="mb-6">
                <View className="flex-row items-center bg-white border border-surface-variant rounded-2xl px-4 h-14 shadow-sm">
                  <Mail size={20} color="#727785" />
                  <TextInput
                    className="flex-1 ml-3 text-base font-medium text-onSurface"
                    placeholder="clinical.admin@vitaledge.com"
                    placeholderTextColor="#727785"
                    keyboardType="email-address"
                    autoCapitalize="none"
                  />
                </View>
              </View>

              <View className="mb-8">
                <View className="flex-row items-center bg-white border border-surface-variant rounded-2xl px-4 h-14 shadow-sm">
                  <Lock size={20} color="#727785" />
                  <TextInput
                    className="flex-1 ml-3 text-base font-medium text-onSurface"
                    placeholder="••••••••"
                    placeholderTextColor="#727785"
                    secureTextEntry
                  />
                </View>
              </View>

              <TouchableOpacity
                className="bg-primary h-16 rounded-2xl items-center justify-center shadow-lg shadow-primary/30"
                onPress={() => navigation.navigate('Dashboard')}
                activeOpacity={0.8}
              >
                <Text className="text-white text-lg font-bold uppercase tracking-widest">Sign In to Platform</Text>
              </TouchableOpacity>
            </View>

            <View className="mt-8 items-center">
              <Text className="text-outline text-xs font-bold uppercase tracking-widest">Authorized Clinical Device Only</Text>
            </View>

          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
