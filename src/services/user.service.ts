
'use server';

/**
 * @fileOverview A service for managing user profile data, simulating interactions with a Firestore database.
 * 
 * - UserProfile - The type definition for a user's profile.
 * - saveUserProfile - Simulates saving a user's profile to the database.
 * - getUserProfile - Simulates fetching a user's profile from the database.
 */

import type { Language } from "@/context/language-context";

// This file is kept for demonstration purposes, but is no longer used
// since Firebase Authentication has been removed.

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
    console.log(`Simulating save to Firestore for user: ${profile.userId}`, profile);
    userProfileStore[profile.userId] = profile;
    return Promise.resolve();
}

/**
 * Simulates fetching a user's profile data from a 'users' collection in Firestore.
 */
export async function getUserProfile(userId: string): Promise<UserProfile | null> {
    console.log(`Simulating fetch from Firestore for user: ${userId}`);
    const profile = userProfileStore[userId];
    if (profile) {
        return Promise.resolve(profile);
    }
    return Promise.resolve(null);
}
