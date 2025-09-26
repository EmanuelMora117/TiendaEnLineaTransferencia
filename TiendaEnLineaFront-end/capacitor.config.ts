import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'io.ionic.starter',
  appName: 'GaleriaFotosTransferencia',
  webDir: 'www',
  android: {
    allowMixedContent: true
  },
  server: {
    cleartext: true,
    androidScheme: 'http'
  }
};

export default config;
