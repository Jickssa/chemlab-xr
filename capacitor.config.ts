import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.chemlab.xr',
  appName: 'ChemLab XR',
  webDir: 'www',
  bundledWebRuntime: false,
  android: {
    backgroundColor: '#ffffff',
    allowMixedContent: true
  }
};

export default config;
