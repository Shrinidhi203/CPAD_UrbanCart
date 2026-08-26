import { registerRootComponent } from 'expo';
import App from './App';

registerRootComponent(App);

// Note: For Expo SDK 52+, the app entry is handled via expo-router/entry in package.json
// but registerRootComponent still works as a fallback.
