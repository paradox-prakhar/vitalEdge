import React from 'react';
import { View, Text, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { HeartPulse, ChevronRight, Sparkles } from 'lucide-react-native';

export default function OnboardingScreen() {
  const navigation = useNavigation<any>();

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>

        <View style={styles.iconContainer}>
          <HeartPulse size={56} color="#0058be" strokeWidth={1.5} />
          <View style={styles.sparkleContainer}>
            <Sparkles size={20} color="#0058be" />
          </View>
        </View>

        <View style={styles.textContainer}>
          <View style={styles.tag}>
            <Text style={styles.tagText}>Clinical Suite v2.0</Text>
          </View>
          <Text style={styles.title}>VitalEdge</Text>
          <Text style={styles.description}>
            Precision TinyML physiological tracking at your fingertips. Real-time clinical intelligence for everyday health.
          </Text>
        </View>

      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.85}
          onPress={() => navigation.replace('BluetoothScan')}
        >
          <Text style={styles.buttonText}>Get Started</Text>
          <View style={styles.buttonIcon}>
            <ChevronRight size={20} color="white" />
          </View>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: 32,
    backgroundColor: 'rgba(0, 88, 190, 0.1)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 40,
    borderWidth: 1,
    borderColor: 'rgba(0, 88, 190, 0.2)',
  },
  sparkleContainer: {
    position: 'absolute',
    top: -8,
    right: -8,
    backgroundColor: '#ffffff',
    width: 40,
    height: 40,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },
  textContainer: {
    alignItems: 'center',
  },
  tag: {
    backgroundColor: 'rgba(0, 88, 190, 0.05)',
    paddingHorizontal: 16,
    paddingVertical: 6,
    borderRadius: 100,
    borderWidth: 1,
    borderColor: 'rgba(0, 88, 190, 0.1)',
    marginBottom: 16,
  },
  tagText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#0058be',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  title: {
    fontSize: 40,
    fontWeight: '900',
    color: '#191c1e',
    textAlign: 'center',
    marginBottom: 24,
    letterSpacing: -1,
  },
  description: {
    fontSize: 16,
    color: '#727785',
    textAlign: 'center',
    lineHeight: 24,
    fontWeight: '500',
    paddingHorizontal: 16,
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 48,
  },
  button: {
    backgroundColor: '#0058be',
    height: 64,
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0058be',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 18,
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 2,
  },
  buttonIcon: {
    marginLeft: 12,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
});
