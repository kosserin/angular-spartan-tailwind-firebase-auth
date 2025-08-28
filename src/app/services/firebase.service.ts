import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { initializeApp, FirebaseApp, getApps, getApp } from 'firebase/app';
import { getAnalytics, Analytics } from 'firebase/analytics';
import { getAuth, Auth } from 'firebase/auth';
import { getFirestore, Firestore } from 'firebase/firestore';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class FirebaseService {
  private app: FirebaseApp;
  private analytics?: Analytics;
  private auth: Auth;
  private firestore: Firestore;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    // Initialize Firebase App (works on both server and client)
    // Check if Firebase app already exists to avoid duplicate initialization
    console.log('getApps()', getApps());
    
    if (getApps().length === 0) {
      this.app = initializeApp(environment.firebase);
    } else {
      this.app = getApp();
    }

    // Initialize Auth and Firestore (work on both server and client)
    this.auth = getAuth(this.app);
    this.firestore = getFirestore(this.app);

    // Initialize Analytics only in browser environment
    if (isPlatformBrowser(this.platformId)) {
      this.analytics = getAnalytics(this.app);
    }
  }

  getApp(): FirebaseApp {
    return this.app;
  }

  getAuth(): Auth {
    return this.auth;
  }

  getFirestore(): Firestore {
    return this.firestore;
  }

  getAnalytics(): Analytics | undefined {
    return this.analytics;
  }

  // Helper method to check if analytics is available
  isAnalyticsAvailable(): boolean {
    return !!this.analytics;
  }
}
