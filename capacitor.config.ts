import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chemlab.xr',
  appName: 'ChemLab XR',
  webDir: 'www',
  android: {
    backgroundColor: '#ffffff',
    allowMixedContent: false
  }
};

export default config;
