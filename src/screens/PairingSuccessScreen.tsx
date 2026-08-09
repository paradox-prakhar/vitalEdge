import React, { useEffect } from 'react';
import { View, Text, TouchableOpacity, StatusBar, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { CheckCircle2, Cpu, Activity, Zap } from 'lucide-react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withDelay, withTiming } from 'react-native-reanimated';

export default function PairingSuccessScreen() {
  const navigation = useNavigation<any>();
  const scale = useSharedValue(0);
  const opacity = useSharedValue(0);

  useEffect(() => {
    scale.value = withSpring(1);
    opacity.value = withTiming(1, { duration: 800 });
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.content}>

        <Animated.View style={[styles.successContainer, animatedStyle]}>
          <View style={styles.iconCircle}>
            <CheckCircle2 size={56} color="white" />
          </View>
          <Text style={styles.title}>Hardware Linked</Text>
          <Text style={styles.subtitle}>Raspberry Pi Clinical Bridge Active</Text>
        </Animated.View>

        <View style={styles.detailsCard}>
          <View style={styles.detailRow}>
            <Cpu size={20} color="#0058be" />
            <Text style={styles.detailText}>Protocol: BLE Secure Sync</Text>
          </View>
          <View style={styles.detailRow}>
            <Activity size={20} color="#ef4444" />
            <Text style={styles.detailText}>Vitals: Streaming Ready</Text>
          </View>
          <View style={[styles.detailRow, { borderBottomWidth: 0 }]}>
            <Zap size={20} color="#f97316" />
            <Text style={styles.detailText}>Mode: Low Latency Real-time</Text>
          </View>
        </View>

      </View>

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.button}
          activeOpacity={0.8}
          onPress={() => navigation.replace('Dashboard')}
        >
          <Text style={styles.buttonText}>LAUNCH DASHBOARD</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#ffffff'
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 32
  },
  successContainer: {
    alignItems: 'center',
    marginBottom: 48
  },
  iconCircle: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: '#059669',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    shadowColor: '#059669',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10
  },
  title: {
    fontSize: 32,
    fontWeight: '900',
    color: '#191c1e',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: 14,
    color: '#059669',
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginTop: 8
  },
  detailsCard: {
    width: '100%',
    backgroundColor: '#f7f9fb',
    borderRadius: 32,
    padding: 24,
    borderWidth: 1,
    borderColor: '#eceef0'
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#eceef0'
  },
  detailText: {
    marginLeft: 16,
    fontSize: 15,
    fontWeight: '600',
    color: '#424754'
  },
  footer: {
    paddingHorizontal: 32,
    paddingBottom: 48
  },
  button: {
    backgroundColor: '#191c1e',
    height: 64,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5
  },
  buttonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: 'bold',
    letterSpacing: 2
  }
});
