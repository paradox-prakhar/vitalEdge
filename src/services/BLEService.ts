import { BleManager, Device } from 'react-native-ble-plx';
import { NativeModules, Platform } from 'react-native';
import { useHealthStore, PatientReading } from '../store/healthStore';
import { StorageService } from './StorageService';
import { Buffer } from 'buffer';

const HEART_RATE_SERVICE_UUID = '0000180d-0000-1000-8000-00805f9b34fb';
const HEART_RATE_MEASUREMENT_CHARACTERISTIC_UUID = '00002a37-0000-1000-8000-00805f9b34fb';
const VITAL_EDGE_PI_SERVICE_UUID = 'e0000001-0000-1000-8000-00805f9b34fb';
const BP_PULSE_CHARACTERISTIC_UUID = 'e0000002-0000-1000-8000-00805f9b34fb';

class BLEService {
  private manager: BleManager | null = null;
  private connectedDevice: Device | null = null;

  constructor() {}

  /**
   * Checks if the native BLE module is linked and available.
   * This is safe to call even in Expo Go.
   */
  isAvailable(): boolean {
    if (Platform.OS === 'web') return false;
    // Check if the native bridge for BLE exists
    return !!NativeModules.BleClientManager;
  }

  /**
   * Returns the BleManager instance.
   * Initialize only if available to prevent crashes.
   */
  getManager(): BleManager {
    if (!this.isAvailable()) {
      throw new Error('BLE Native Module not detected. Please use a native development client.');
    }

    if (!this.manager) {
      this.manager = new BleManager();
    }
    return this.manager;
  }

  async connectToDevice(device: Device) {
    try {
      const connected = await device.connect();
      this.connectedDevice = connected;
      await connected.discoverAllServicesAndCharacteristics();
      this.setupNotifications(connected);
      useHealthStore.getState().setMonitoringStatus(true);
      return true;
    } catch (error) {
      console.error('Connection failed:', error);
      return false;
    }
  }

  private setupNotifications(device: Device) {
    device.monitorCharacteristicForService(
      HEART_RATE_SERVICE_UUID,
      HEART_RATE_MEASUREMENT_CHARACTERISTIC_UUID,
      (error, characteristic) => {
        if (characteristic?.value) {
          this.handleHeartRateUpdate(characteristic.value);
        }
      }
    );

    device.monitorCharacteristicForService(
      VITAL_EDGE_PI_SERVICE_UUID,
      BP_PULSE_CHARACTERISTIC_UUID,
      (error, characteristic) => {
        if (characteristic?.value) {
          this.handleVitalsUpdate(characteristic.value);
        }
      }
    );
  }

  private handleHeartRateUpdate(base64Value: string) {
    const data = Buffer.from(base64Value, 'base64');
    const heartRate = data[1];
    this.updateStoreAndSave({ heartRate });
  }

  private handleVitalsUpdate(base64Value: string) {
    const data = Buffer.from(base64Value, 'base64');
    this.updateStoreAndSave({
      heartRate: data[0],
      systolic: data[1],
      diastolic: data[2],
      spo2: data[3],
      temperature: data[4] / 10
    });
  }

  private async updateStoreAndSave(updates: any) {
    const store = useHealthStore.getState();
    const current = store.currentReading;

    const newReading: PatientReading = {
      timestamp: new Date().toISOString(),
      status: 'normal',
      vitals: {
        heartRate: updates.heartRate || current?.vitals.heartRate || 70,
        spo2: updates.spo2 || current?.vitals.spo2 || 98,
        temperature: updates.temperature || current?.vitals.temperature || 36.8,
        respirationRate: 18,
        bloodPressure: {
          systolic: updates.systolic || current?.vitals.bloodPressure.systolic || 120,
          diastolic: updates.diastolic || current?.vitals.bloodPressure.diastolic || 80
        }
      },
      ecg: current?.ecg || { lead: 'Lead II', samplingRate: 250, unit: 'mV', samples: [] }
    };

    store.setCurrentReading(newReading);
    await StorageService.saveReading(newReading);
  }

  async disconnect() {
    if (this.connectedDevice) {
      await this.connectedDevice.cancelConnection();
      this.connectedDevice = null;
    }
    useHealthStore.getState().setMonitoringStatus(false);
  }

  destroy() {
    if (this.manager) {
      this.manager.destroy();
      this.manager = null;
    }
  }
}

export const bleService = new BLEService();
