import { CapacitorConfig } from '@capacitor/cli';

export default {
  appId: 'com.example.app',
  appName: 'angular-app',
  webDir: 'dist/browser',
  server: {
    androidScheme: 'https',
  },
  plugins: {
    CapacitorHttp: {
      enabled: true,
    },
  },
} satisfies CapacitorConfig;
