import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/theme';
import { PrimaryButton } from '../components/PrimaryButton';

export const ControlScreen = ({ isLampOn, onToggleLamp }: any) => (
  <View style={styles.screenContainer}>
    <View style={[styles.lampStatus, isLampOn ? styles.lampOn : styles.lampOff]}>
      <Text style={styles.lampIconText}>{isLampOn ? '💡' : '🌑'}</Text>
    </View>
    
    <Text style={styles.statusLabel}>
      Estado: <Text style={styles.statusOnline}>Conectado a MQTT</Text>
    </Text>

    <PrimaryButton 
      title={isLampOn ? 'APAGAR LÁMPARA' : 'ENCENDER LÁMPARA'} 
      color={isLampOn ? '#ef4444' : '#22c55e'}
      onPress={onToggleLamp} 
      customStyle={{ borderRadius: 50, paddingVertical: 18 }}
    />
  </View>
);