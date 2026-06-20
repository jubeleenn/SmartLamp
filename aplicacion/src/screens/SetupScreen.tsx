import React from 'react';
import { View, Text } from 'react-native';
import { styles } from '../styles/theme';
import { PrimaryButton } from '../components/PrimaryButton';

export const SetupScreen = ({ onStart }: { onStart: () => void }) => (
  <View style={styles.screenContainer}>
    <View style={styles.iconPlaceholder}>
      <Text style={styles.iconText}>📱 ⚡ 💡</Text>
    </View>
    <Text style={styles.instructionText}>
      Asegúrate de estar conectado a la red WiFi de la lámpara ("SmartLamp_Config").
    </Text>
    <PrimaryButton title="Iniciar Configuración" onPress={onStart} />
  </View>
);