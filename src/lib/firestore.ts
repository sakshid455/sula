import { db } from './firebase';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp
} from 'firebase/firestore';

// Collections
export const COLLECTIONS = {
  USERS: 'users',
  LOANS: 'loans',
  LOAN_APPLICATIONS: 'loanApplications',
  TRANSACTIONS: 'transactions',
  CREDIT_SCORES: 'creditScores',
};

// Example: Add a new loan
export async function addLoan(userId: string, loanData: any) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.LOANS), {
      userId,
      ...loanData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding loan:', error);
    return { success: false, error };
  }
}

// Example: Get user's loans
export async function getUserLoans(userId: string) {
  try {
    const q = query(
      collection(db, COLLECTIONS.LOANS),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const loans = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, loans };
  } catch (error) {
    console.error('Error getting loans:', error);
    return { success: false, error };
  }
}

// Example: Update loan
export async function updateLoan(loanId: string, updates: any) {
  try {
    const loanRef = doc(db, COLLECTIONS.LOANS, loanId);
    await updateDoc(loanRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating loan:', error);
    return { success: false, error };
  }
}

// Example: Delete loan
export async function deleteLoan(loanId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.LOANS, loanId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting loan:', error);
    return { success: false, error };
  }
}
// Add this function to your firestore.ts
export async function addLoanApplication(userId: string, applicationData: any) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.LOAN_APPLICATIONS), {
      userId,
      ...applicationData,
      createdAt: Timestamp.now(),
      updatedAt: Timestamp.now(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding loan application:', error);
    return { success: false, error };
  }
}

export async function getUserLoanApplications(userId: string) {
  try {
    const q = query(
      collection(db, COLLECTIONS.LOAN_APPLICATIONS),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const applications = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, applications };
  } catch (error) {
    console.error('Error getting loan applications:', error);
    return { success: false, error };
  }
}

export async function updateLoanApplication(applicationId: string, updates: any) {
  try {
    const appRef = doc(db, COLLECTIONS.LOAN_APPLICATIONS, applicationId);
    await updateDoc(appRef, {
      ...updates,
      updatedAt: Timestamp.now(),
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating loan application:', error);
    return { success: false, error };
  }
}
