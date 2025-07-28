
'use server';

/**
 * @fileOverview A service for managing user profile data, simulating interactions with a Firestore database.
 * 
 * - UserProfile - The type definition for a user's profile.
 * - saveUserProfile - Simulates saving a user's profile to the database.
 * - getUserProfile - Simulates fetching a user's profile from the database.
 */

import type { Language } from "@/context/language-context";

// In a real application, you would import the firestore instance here:
// import { doc, setDoc, getDoc } from 'firebase/firestore'; 
// import { db } from '@/lib/firebase'; // Assuming you set up a 'db' export

export interface UserProfile {
    userId: string;
    email: string;
    name: string;
    age: number;
    annualIncome: number;
    profession: string;
    location: string;
    preferredLanguage: Language;
}

// In-memory store to simulate Firestore for this example
const userProfileStore: Record<string, UserProfile> = {};

/**
 * Simulates saving a user's profile data to a 'users' collection in Firestore.
 * The document ID is the user's UID.
 */
export async function saveUserProfile(profile: UserProfile): Promise<void> {
    //
    // REAL IMPLEMENTATION EXAMPLE:
    //
    // const userDocRef = doc(db, 'users', profile.userId);
    // await setDoc(userDocRef, profile, { merge: true }); // Use merge to avoid overwriting
    //
    
    console.log(`Simulating save to Firestore for user: ${profile.userId}`, profile);
    userProfileStore[profile.userId] = profile;
    return Promise.resolve();
}

/**
 * Simulates fetching a user's profile data from a 'users' collection in Firestore.
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
    //
    // REAL IMPLEMENTATION EXAMPLE:
    //
    // const userDocRef = doc(db, 'users', userId);
    // const userDocSnap = await getDoc(userDocRef);
    // if (userDocSnap.exists()) {
    //     return userDocSnap.data() as UserProfile;
    // } else {
    //     return null;
    // }
    //

    console.log(`Simulating fetch from Firestore for user: ${userId}`);
    const profile = userProfileStore[userId];
    if (profile) {
        return Promise.resolve(profile);
    }
    
    // Mock a default profile if not found for demonstration purposes
    if (userId === 'user-123') {
        return Promise.resolve({
            userId: 'user-123',
            email: 'mock@example.com',
            name: 'John Doe',
            age: 30,
            annualIncome: 500000,
            profession: 'salaried',
            location: 'Mumbai',
            preferredLanguage: 'en',
        });
    }

    return Promise.resolve(null);
}
