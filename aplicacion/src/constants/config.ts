export const APP_CONFIG = {
  MOCK_DEVICE_ID: 'A1B2C3D4E5F6',
  ESP32_IP: '[http://192.168.4.1](http://192.168.4.1)',
  MQTT_BROKER: 'wss://[broker.hivemq.com:8443/mqtt](https://broker.hivemq.com:8443/mqtt)',
  TIMEOUT_SECONDS: 45,
};

export const PHASES = {
  SETUP: 0,
  PROVISIONING: 1,
  SYNCING: 2,
  CONTROL: 3,
};