import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import mqtt from 'mqtt';

// Importaciones locales
import { APP_CONFIG, PHASES } from '../constants/config';
import { styles } from '../styles/theme';
import { SetupScreen } from '../screens/SetupScreen';
import { ProvisioningScreen } from '../screens/ProvisioningScreen';
import { SyncScreen } from '../screens/SyncScreen';
import { ControlScreen } from '../screens/ControlScreen';

export default function App() {
  const [currentPhase, setCurrentPhase] = useState(PHASES.SETUP);
  const [appToken, setAppToken] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  
  const [countdown, setCountdown] = useState(APP_CONFIG.TIMEOUT_SECONDS);
  const [lampStatus, setLampStatus] = useState('OFF');
  const [mqttClient, setMqttClient] = useState<any>(null);
  
  const syncIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    setAppToken(Math.random().toString(36).substring(2, 15));
    return () => {
      if (syncIntervalRef.current) clearInterval(syncIntervalRef.current);
    };
  }, []);

  const handleProvisioning = async (credentials: any) => {
    if (!credentials.ssid || !credentials.password) {
      setErrorMsg('Por favor, completa todos los campos.');
      return;
    }
    setErrorMsg('');

    const payload = { ssid: credentials.ssid, password: credentials.password, token: appToken };

    try {
      fetch(`${APP_CONFIG.ESP32_IP}/config`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      }).catch(() => console.log('Fetch atrapado (entorno de desarrollo)'));
      
      setCurrentPhase(PHASES.SYNCING);
      startSyncCountdown();
      initializeMQTTConnection();
    } catch (err) {
      setErrorMsg('Error de red al comunicar con la lámpara.');
    }
  };

  const startSyncCountdown = useCallback(() => {
    setCountdown(APP_CONFIG.TIMEOUT_SECONDS);
    const intervalId = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(intervalId);
          handleSyncTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    syncIntervalRef.current = intervalId; 
  }, []);

  const handleSyncTimeout = () => {
    setCurrentPhase((phase) => {
      if (phase !== PHASES.CONTROL) {
        setErrorMsg('Timeout: La lámpara no logró conectar a internet.');
        return PHASES.PROVISIONING;
      }
      return phase;
    });
  };

  const initializeMQTTConnection = useCallback(() => {
    const client = mqtt.connect(APP_CONFIG.MQTT_BROKER);
    
    client.on('connect', () => {
      client.subscribe(`lamps/${APP_CONFIG.MOCK_DEVICE_ID}/status`);
      
      setTimeout(() => {
        if(syncIntervalRef.current) {
          client.publish(`lamps/${APP_CONFIG.MOCK_DEVICE_ID}/status`, JSON.stringify({status: 'OK'}));
        }
      }, 5000);
    });

    client.on('message', (topic, message) => {
      try {
        const msg = JSON.parse(message.toString());
        if (msg.status === 'OK') {
          if (syncIntervalRef.current) clearInterval(syncIntervalRef.current);
          setCurrentPhase(PHASES.CONTROL);
        } else if (msg.status === 'ON' || msg.status === 'OFF') {
          setLampStatus(msg.status);
        }
      } catch (e) {
        console.error("Error parseando MQTT");
      }
    });

    setMqttClient(client);
  }, []);

  const toggleLamp = () => {
    const newCmd = lampStatus === 'ON' ? 'OFF' : 'ON';
    if (mqttClient) {
      mqttClient.publish(`lamps/${APP_CONFIG.MOCK_DEVICE_ID}/cmd`, JSON.stringify({ cmd: newCmd, token: appToken }));
    }
    setLampStatus(newCmd); 
  };

  const renderScreen = () => {
    switch (currentPhase) {
      case PHASES.SETUP: return <SetupScreen onStart={() => setCurrentPhase(PHASES.PROVISIONING)} />;
      case PHASES.PROVISIONING: return <ProvisioningScreen onSendCredentials={handleProvisioning} errorMessage={errorMsg} />;
      case PHASES.SYNCING: return <SyncScreen countdown={countdown} />;
      case PHASES.CONTROL: return <ControlScreen isLampOn={lampStatus === 'ON'} onToggleLamp={toggleLamp} />;
      default: return null;
    }
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.appCard}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>SmartLamp IoT</Text>
          <Text style={styles.headerSubtitle}>
            {currentPhase === PHASES.SETUP && 'Fase 0: Preparación'}
            {currentPhase === PHASES.PROVISIONING && 'Fase 1: Credenciales'}
            {currentPhase === PHASES.SYNCING && 'Fase 2: Conectando...'}
            {currentPhase === PHASES.CONTROL && 'Fase 3: Operación Normal'}
          </Text>
        </View>
        <View style={styles.body}>{renderScreen()}</View>
      </View>
    </SafeAreaView>
  );
}
