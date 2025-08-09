import { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.lovable.b49b89cd347141e8894260fcbcda8de8',
  appName: 'stream-essentials-lite',
  webDir: 'dist',
  server: {
    url: 'https://b49b89cd-3471-41e8-8942-60fcbcda8de8.lovableproject.com?forceHideBadge=true',
    cleartext: true
  },
  plugins: {
    Camera: {
      permissions: ['camera', 'photos', 'microphone']
    }
  }
};

export default config;