import React from 'react';
import { TouchableOpacity, Text, ViewStyle } from 'react-native';
import { styles } from '../styles/theme';

interface PrimaryButtonProps {
  title: string;
  onPress: () => void;
  color?: string;
  customStyle?: ViewStyle;
}

export const PrimaryButton: React.FC<PrimaryButtonProps> = ({ title, onPress, color = '#2563eb', customStyle }) => (
  <TouchableOpacity 
    style={[styles.button, { backgroundColor: color }, customStyle]} 
    onPress={onPress}
    activeOpacity={0.8}
  >
    <Text style={styles.buttonText}>{title}</Text>
  </TouchableOpacity>
);
