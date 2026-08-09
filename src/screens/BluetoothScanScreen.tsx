import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Platform,
  PermissionsAndroid,
  StyleSheet,
  Alert
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { Device } from 'react-native-ble-plx';
import { Bluetooth, RefreshCw, Smartphone, ChevronRight, AlertTriangle } from 'lucide-react-native';
import * as Location from 'expo-location';
import { bleService } from '../services/BLEService';
import { healthDataService } from '../services/HealthDataService';

/**
 * BluetoothScanScreen
 * Manages real-time BLE scanning for Raspberry Pi and medical sensors.
 * High-fidelity UI with safety guards for native builds.
 */
export default function BluetoothScanScreen() {
  const [isScanning, setIsScanning] = useState(false);
  const [devices, setDevices] = useState<Device[]>([]);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isBleSupported, setIsBleSupported] = useState(bleService.isAvailable());
  const navigation = useNavigation<any>();

  useEffect(() => {
    // Detect environment capabilities
    setIsBleSupported(bleService.isAvailable());

    return () => {
      try {
        if (bleService.isAvailable()) {
          bleService.getManager().stopDeviceScan();
        }
      } catch (e) {}
    };
  }, []);

  const requestPermissions = async () => {
    if (Platform.OS === 'android') {
      if (Platform.Version >= 31) {
        const results = await PermissionsAndroid.requestMultiple([
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN,
          PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT,
          PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        ]);
        return results[PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN] === 'granted';
      } else {
        const result = await PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION);
        return result === 'granted';
      }
    } else {
      const { status } = await Location.requestForegroundPermissionsAsync();
      return status === 'granted';
    }
  };

  const startScan = async () => {
    if (!isBleSupported) {
      Alert.alert(
        "Simulation Mode",
        "Bluetooth hardware is only available in native builds. Using simulated data mode.",
        [{ text: "OK" }]
      );
      return;
    }

    const granted = await requestPermissions();
    if (!granted) {
      Alert.alert('Permission Denied', 'Location and Bluetooth access is required to scan.');
      return;
    }

    setDevices([]);
    setIsScanning(true);

    try {
      bleService.getManager().startDeviceScan(null, null, (error, device) => {
        if (error) {
          console.error(error);
          setIsScanning(false);
          return;
        }
        if (device && (device.name || device.localName)) {
          setDevices((prev) => {
            if (!prev.find((d) => d.id === device.id)) return [...prev, device];
            return prev;
          });
        }
      });

      setTimeout(() => {
        try {
          bleService.getManager().stopDeviceScan();
        } catch (e) {}
        setIsScanning(false);
      }, 10000);
    } catch (e) {
      setIsScanning(false);
    }
  };

  const handleConnect = async (device: Device) => {
    setIsConnecting(true);
    try {
      bleService.getManager().stopDeviceScan();
    } catch (e) {}

    const success = await bleService.connectToDevice(device);
    setIsConnecting(false);

    if (success) {
      navigation.navigate('PairingSuccess');
    } else {
      Alert.alert('Connection Failed', 'Could not establish link with the Pi.');
    }
  };

  const handleSkip = () => {
    healthDataService.startSimulation();
    navigation.navigate('Dashboard');
  };

  useEffect(() => {
    if (isBleSupported) {
      startScan();
    }
  }, [isBleSupported]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Connect Hardware</Text>
          <Text style={styles.headerSubtitle}>
            {isBleSupported ? 'Scanning for Raspberry Pi' : 'Demo Mode Active'}
          </Text>
        </View>
        <TouchableOpacity
          onPress={startScan}
          disabled={isScanning || isConnecting}
          style={styles.refreshButton}
        >
          {isScanning ? (
            <ActivityIndicator color="#0058be" size="small" />
          ) : (
            <RefreshCw size={20} color="#0058be" />
          )}
        </TouchableOpacity>
      </View>

      {!isBleSupported && (
        <View style={styles.warningBanner}>
           <AlertTriangle size={16} color="#ba1a1a" />
           <Text style={styles.warningText}>Native BLE module not detected. Using Demo Mode.</Text>
        </View>
      )}

      <FlatList
        data={devices}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={() => (
          <View style={styles.emptyContainer}>
            <Bluetooth size={48} color="#d1d5db" />
            <Text style={styles.emptyText}>
              {isScanning ? 'Searching for devices...' : 'No Raspberry Pi detected.'}
            </Text>
          </View>
        )}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.deviceCard}
            onPress={() => handleConnect(item)}
            disabled={isConnecting}
          >
            <View style={styles.deviceIconContainer}>
              <Smartphone size={24} color="#0058be" />
            </View>
            <View style={styles.deviceInfo}>
              <Text style={styles.deviceName}>{item.name || item.localName || 'Clinical Sensor'}</Text>
              <Text style={styles.deviceId}>{item.id}</Text>
            </View>
            {isConnecting ? (
              <ActivityIndicator size="small" color="#0058be" />
            ) : (
              <ChevronRight size={20} color="#cbd5e1" />
            )}
          </TouchableOpacity>
        )}
      />

      <View style={styles.footer}>
        <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
          <Text style={styles.skipButtonText}>USE SIMULATED DATA</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f7f9fb'
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: '#ffffff',
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9'
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: '#191c1e'
  },
  headerSubtitle: {
    fontSize: 10,
    color: '#727785',
    fontWeight: 'bold',
    textTransform: 'uppercase',
    letterSpacing: 1
  },
  refreshButton: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    alignItems: 'center',
    justifyContent: 'center'
  },
  warningBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffdad6',
    padding: 12,
    marginHorizontal: 16,
    marginTop: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ba1a1a'
  },
  warningText: {
    marginLeft: 8,
    color: '#ba1a1a',
    fontSize: 12,
    fontWeight: 'bold'
  },
  listContent: {
    padding: 16
  },
  deviceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 24,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#f1f5f9',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2
  },
  deviceIconContainer: {
    width: 48,
    height: 48,
    borderRadius: 16,
    backgroundColor: '#f0f7ff',
    alignItems: 'center',
    justifyContent: 'center'
  },
  deviceInfo: {
    flex: 1,
    marginLeft: 16
  },
  deviceName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#191c1e'
  },
  deviceId: {
    fontSize: 11,
    color: '#94a3b8',
    marginTop: 2
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 100
  },
  emptyText: {
    marginTop: 16,
    color: '#94a3b8',
    fontSize: 14,
    fontWeight: '500'
  },
  footer: {
    padding: 24,
    backgroundColor: '#ffffff',
    borderTopWidth: 1,
    borderTopColor: '#f1f5f9'
  },
  skipButton: {
    backgroundColor: '#0058be',
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center'
  },
  skipButtonText: {
    color: '#ffffff',
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 1.5
  }
});
