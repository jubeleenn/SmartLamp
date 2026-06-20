import React, { useState } from 'react';
import { View, Text, TextInput, Switch, KeyboardAvoidingView, Platform } from 'react-native';
import { styles } from '../styles/theme';
import { PrimaryButton } from '../components/PrimaryButton';

export const ProvisioningScreen = ({ onSendCredentials, errorMessage }: any) => {
  const [ssid, setSsid] = useState('');
  const [password, setPassword] = useState('');
  const [isHidden, setIsHidden] = useState(false);

  const handleSubmit = () => onSendCredentials({ ssid, password, isHidden });

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} style={styles.screenContainer}>
      {errorMessage ? <Text style={styles.errorText}>{errorMessage}</Text> : null}
      
      <Text style={styles.label}>Nombre de la red WiFi (SSID):</Text>
      <TextInput 
        style={styles.input} 
        placeholder="Ej: MiWiFi_Casa" 
        value={ssid} 
        onChangeText={setSsid} 
        autoCapitalize="none" 
      />

      <View style={styles.switchContainer}>
        <Switch value={isHidden} onValueChange={setIsHidden} />
        <Text style={styles.switchLabel}>La red está oculta</Text>
      </View>

      <Text style={styles.label}>Contraseña:</Text>
      <TextInput 
        style={styles.input} 
        placeholder="••••••••" 
        secureTextEntry 
        value={password} 
        onChangeText={setPassword} 
      />

      <PrimaryButton title="Enviar a la Lámpara" onPress={handleSubmit} customStyle={{ marginTop: 10 }} />
    </KeyboardAvoidingView>
  );
};