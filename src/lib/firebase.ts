/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// This file is monolithically managed by the Studio server.
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';

const firebaseConfig = {
  projectId: 'artha-sahayak-l33tx',
  appId: '1:771634313976:web:26002a6ac7429d2970590d',
  storageBucket: 'artha-sahayak-l33tx.firebasestorage.app',
  apiKey: 'AIzaSyBw8KNtRXLryAsu7PFObIDzUK2gTeaRzQ8',
  authDomain: 'artha-sahayak-l33tx.firebaseapp.com',
  messagingSenderId: '771634313976',
};

// NOTE: If you see the error "auth/configuration-not-found", you need to
// enable Firebase Authentication in your Firebase project console.
// Go to your project -> Build -> Authentication -> Get started
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

export { app, auth };
