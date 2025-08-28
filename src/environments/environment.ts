export const environment = {
  production: false,
  firebase: {
    apiKey: import.meta.env['NG_APP_FIREBASE_API_KEY'] || 'AIzaSyDAt16uoSmmoaHMp06GkCukDEPRSfMdpRo',
    authDomain: import.meta.env['NG_APP_FIREBASE_AUTH_DOMAIN'] || 'sport-1e322.firebaseapp.com',
    projectId: import.meta.env['NG_APP_FIREBASE_PROJECT_ID'] || 'sport-1e322',
    storageBucket: import.meta.env['NG_APP_FIREBASE_STORAGE_BUCKET'] || 'sport-1e322.firebasestorage.app',
    messagingSenderId: import.meta.env['NG_APP_FIREBASE_MESSAGING_SENDER_ID'] || '1088068154242',
    appId: import.meta.env['NG_APP_FIREBASE_APP_ID'] || '1:1088068154242:web:5da12014c54caffcef559b',
    measurementId: import.meta.env['NG_APP_FIREBASE_MEASUREMENT_ID'] || 'G-V1JMC26XSV',
  },
};
