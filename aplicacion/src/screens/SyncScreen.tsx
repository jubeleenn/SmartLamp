import React from 'react';
import { View, Text, ActivityIndicator } from 'react-native';
import { styles } from '../styles/theme';

export const SyncScreen = ({ countdown }: { countdown: number }) => (
  <View style={styles.screenContainer}>
    <ActivityIndicator size="large" color="#2563eb" />
    <Text style={styles.loadingTitle}>Conectando a la nube...</Text>
    <Text style={styles.instructionText}>
      La lámpara se está reiniciando. El teléfono volverá a tener internet en breve.
    </Text>
    <Text style={styles.countdownText}>{countdown}s</Text>
  </View>
);