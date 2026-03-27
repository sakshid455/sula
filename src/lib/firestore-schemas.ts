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
  Timestamp,
  serverTimestamp
} from 'firebase/firestore';

// ============ COLLECTIONS ============
export const COLLECTIONS = {
  USERS: 'users',
  LOANS: 'loans',
  TRANSACTIONS: 'transactions',
  CREDIT_SCORES: 'creditScores',
  EMI_SCHEDULES: 'emiSchedules',
  GOVERNMENT_SCHEMES: 'governmentSchemes'
};

// ============ TYPE DEFINITIONS ============

export interface User {
  id: string;
  email: string;
  displayName?: string;
  phone?: string;
  photoURL?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Loan {
  id: string;
  userId: string;
  loanName: string;
  loanType: 'home' | 'car' | 'personal' | 'education' | 'business' | 'other';
  principal: number;
  interestRate: number;
  tenure: number; // in months
  emi: number;
  startDate: Date;
  endDate: Date;
  remainingPrincipal: number;
  status: 'active' | 'closed' | 'defaulted';
  bankName?: string;
  accountNumber?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Transaction {
  id: string;
  userId: string;
  loanId: string;
  amount: number;
  type: 'emi_payment' | 'prepayment' | 'penalty' | 'other';
  date: Date;
  description?: string;
  paymentMethod?: string;
  createdAt: Date;
}

export interface CreditScore {
  id: string;
  userId: string;
  score: number;
  provider: string; // CIBIL, Experian, etc.
  checkedDate: Date;
  factors?: {
    paymentHistory: number;
    creditUtilization: number;
    creditAge: number;
    creditMix: number;
    recentInquiries: number;
  };
  createdAt: Date;
}

export interface EMISchedule {
  id: string;
  loanId: string;
  userId: string;
  emiNumber: number;
  dueDate: Date;
  amount: number;
  principal: number;
  interest: number;
  remainingBalance: number;
  status: 'pending' | 'paid' | 'overdue';
  paidDate?: Date;
  createdAt: Date;
}

// ============ USER OPERATIONS ============

export async function createUserProfile(userId: string, data: Partial<User>) {
  try {
    await updateDoc(doc(db, COLLECTIONS.USERS, userId), {
      ...data,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error creating user profile:', error);
    return { success: false, error };
  }
}

export async function getUserProfile(userId: string) {
  try {
    const userDoc = await getDoc(doc(db, COLLECTIONS.USERS, userId));
    if (userDoc.exists()) {
      return { success: true, data: { id: userDoc.id, ...userDoc.data() } };
    }
    return { success: false, error: 'User not found' };
  } catch (error) {
    console.error('Error getting user profile:', error);
    return { success: false, error };
  }
}

// ============ LOAN OPERATIONS ============

export async function addLoan(userId: string, loanData: Omit<Loan, 'id' | 'createdAt' | 'updatedAt'>) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.LOANS), {
      ...loanData,
      userId,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding loan:', error);
    return { success: false, error };
  }
}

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

export async function updateLoan(loanId: string, updates: Partial<Loan>) {
  try {
    await updateDoc(doc(db, COLLECTIONS.LOANS, loanId), {
      ...updates,
      updatedAt: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error updating loan:', error);
    return { success: false, error };
  }
}

export async function deleteLoan(loanId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.LOANS, loanId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting loan:', error);
    return { success: false, error };
  }
}

// ============ TRANSACTION OPERATIONS ============

export async function addTransaction(userId: string, transactionData: Omit<Transaction, 'id' | 'createdAt'>) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.TRANSACTIONS), {
      ...transactionData,
      userId,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding transaction:', error);
    return { success: false, error };
  }
}

export async function getLoanTransactions(loanId: string) {
  try {
    const q = query(
      collection(db, COLLECTIONS.TRANSACTIONS),
      where('loanId', '==', loanId),
      orderBy('date', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const transactions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, transactions };
  } catch (error) {
    console.error('Error getting transactions:', error);
    return { success: false, error };
  }
}

// ============ CREDIT SCORE OPERATIONS ============

export async function addCreditScore(userId: string, scoreData: Omit<CreditScore, 'id' | 'createdAt'>) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.CREDIT_SCORES), {
      ...scoreData,
      userId,
      createdAt: serverTimestamp()
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding credit score:', error);
    return { success: false, error };
  }
}

export async function getLatestCreditScore(userId: string) {
  try {
    const q = query(
      collection(db, COLLECTIONS.CREDIT_SCORES),
      where('userId', '==', userId),
      orderBy('checkedDate', 'desc')
    );
    const querySnapshot = await getDocs(q);
    if (!querySnapshot.empty) {
      const latestScore = querySnapshot.docs[0];
      return { success: true, score: { id: latestScore.id, ...latestScore.data() } };
    }
    return { success: false, error: 'No credit score found' };
  } catch (error) {
    console.error('Error getting credit score:', error);
    return { success: false, error };
  }
}

// ============ EMI SCHEDULE OPERATIONS ============

export async function generateEMISchedule(loanId: string, userId: string, loanDetails: {
  principal: number;
  interestRate: number;
  tenure: number;
  startDate: Date;
  emi: number;
}) {
  try {
    const { principal, interestRate, tenure, startDate, emi } = loanDetails;
    const monthlyRate = interestRate / 12 / 100;
    let balance = principal;

    for (let i = 1; i <= tenure; i++) {
      const interest = balance * monthlyRate;
      const principalPart = emi - interest;
      balance -= principalPart;

      const dueDate = new Date(startDate);
      dueDate.setMonth(dueDate.getMonth() + i);

      await addDoc(collection(db, COLLECTIONS.EMI_SCHEDULES), {
        loanId,
        userId,
        emiNumber: i,
        dueDate: Timestamp.fromDate(dueDate),
        amount: emi,
        principal: principalPart,
        interest,
        remainingBalance: Math.max(0, balance),
        status: 'pending',
        createdAt: serverTimestamp()
      });
    }

    return { success: true };
  } catch (error) {
    console.error('Error generating EMI schedule:', error);
    return { success: false, error };
  }
}

export async function getLoanEMISchedule(loanId: string) {
  try {
    const q = query(
      collection(db, COLLECTIONS.EMI_SCHEDULES),
      where('loanId', '==', loanId),
      orderBy('emiNumber', 'asc')
    );
    const querySnapshot = await getDocs(q);
    const schedule = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, schedule };
  } catch (error) {
    console.error('Error getting EMI schedule:', error);
    return { success: false, error };
  }
}

export async function markEMIAsPaid(emiId: string) {
  try {
    await updateDoc(doc(db, COLLECTIONS.EMI_SCHEDULES, emiId), {
      status: 'paid',
      paidDate: serverTimestamp()
    });
    return { success: true };
  } catch (error) {
    console.error('Error marking EMI as paid:', error);
    return { success: false, error };
  }
}
