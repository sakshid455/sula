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
  limit,
  startAfter,
  DocumentSnapshot,
} from 'firebase/firestore';

// ===== COLLECTIONS =====
export const COLLECTIONS = {
  USERS: 'users',
  LOANS: 'loans',
  LOAN_APPLICATIONS: 'loanApplications',
  TRANSACTIONS: 'transactions',
  CREDIT_SCORES: 'creditScores',
  NOTIFICATIONS: 'notifications',
};

// ===== TYPES =====
export interface LoanApplicationData {
  userId: string;
  loanType: string;
  provider: string;
  status: 'eligible' | 'ineligible' | 'pending' | 'applied' | 'approved' | 'rejected';
  interestRate: string;
  maxAmount: string;
  tenure: string;
  applicationData: {
    fullName: string;
    email: string;
    phone: string;
    dob: Date;
    employmentType: 'salaried' | 'self_employed';
    monthlyIncome: number;
  };
  createdAt?: any;
  updatedAt?: any;
}

export interface LoanData {
  userId: string;
  amount: number;
  interestRate: number;
  term: number;
  status: 'active' | 'paid' | 'defaulted' | 'pending';
  provider: string;
  loanType: string;
  monthlyPayment?: number;
  remainingBalance?: number;
  nextPaymentDate?: Date;
  createdAt?: any;
  updatedAt?: any;
}

export interface UserData {
  uid: string;
  email: string;
  displayName?: string;
  phoneNumber?: string;
  creditScore?: number;
  kycVerified: boolean;
  createdAt?: any;
  updatedAt?: any;
}

// ===== LOAN APPLICATIONS =====

/**
 * Add a new loan application
 */
export async function addLoanApplication(
  userId: string,
  applicationData: Omit<LoanApplicationData, 'userId' | 'createdAt' | 'updatedAt'>
) {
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

/**
 * Get all loan applications for a user
 */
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
    return { success: false, error, applications: [] };
  }
}

/**
 * Get a specific loan application by ID
 */
export async function getLoanApplication(applicationId: string) {
  try {
    const docRef = doc(db, COLLECTIONS.LOAN_APPLICATIONS, applicationId);
    const docSnap = await getDoc(docRef);
    
    if (docSnap.exists()) {
      return { 
        success: true, 
        application: { id: docSnap.id, ...docSnap.data() } 
      };
    } else {
      return { success: false, error: 'Application not found' };
    }
  } catch (error) {
    console.error('Error getting loan application:', error);
    return { success: false, error };
  }
}

/**
 * Update loan application
 */
export async function updateLoanApplication(
  applicationId: string, 
  updates: Partial<LoanApplicationData>
) {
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

/**
 * Delete loan application
 */
export async function deleteLoanApplication(applicationId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.LOAN_APPLICATIONS, applicationId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting loan application:', error);
    return { success: false, error };
  }
}

/**
 * Get loan applications by status
 */
export async function getLoanApplicationsByStatus(
  userId: string, 
  status: LoanApplicationData['status']
) {
  try {
    const q = query(
      collection(db, COLLECTIONS.LOAN_APPLICATIONS),
      where('userId', '==', userId),
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const applications = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, applications };
  } catch (error) {
    console.error('Error getting applications by status:', error);
    return { success: false, error, applications: [] };
  }
}

// ===== LOANS =====

/**
 * Add a new loan
 */
export async function addLoan(userId: string, loanData: Omit<LoanData, 'userId' | 'createdAt' | 'updatedAt'>) {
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

/**
 * Get user's loans
 */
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
    return { success: false, error, loans: [] };
  }
}

/**
 * Get active loans
 */
export async function getActiveLoans(userId: string) {
  try {
    const q = query(
      collection(db, COLLECTIONS.LOANS),
      where('userId', '==', userId),
      where('status', '==', 'active'),
      orderBy('createdAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    const loans = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, loans };
  } catch (error) {
    console.error('Error getting active loans:', error);
    return { success: false, error, loans: [] };
  }
}

/**
 * Update loan
 */
export async function updateLoan(loanId: string, updates: Partial<LoanData>) {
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

/**
 * Delete loan
 */
export async function deleteLoan(loanId: string) {
  try {
    await deleteDoc(doc(db, COLLECTIONS.LOANS, loanId));
    return { success: true };
  } catch (error) {
    console.error('Error deleting loan:', error);
    return { success: false, error };
  }
}

// ===== USERS =====

/**
 * Create or update user profile
 */
export async function upsertUserProfile(userId: string, userData: Partial<UserData>) {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      // Update existing user
      await updateDoc(userRef, {
        ...userData,
        updatedAt: Timestamp.now(),
      });
    } else {
      // Create new user
      await updateDoc(userRef, {
        uid: userId,
        ...userData,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      });
    }
    return { success: true };
  } catch (error) {
    console.error('Error upserting user profile:', error);
    return { success: false, error };
  }
}

/**
 * Get user profile
 */
export async function getUserProfile(userId: string) {
  try {
    const userRef = doc(db, COLLECTIONS.USERS, userId);
    const userSnap = await getDoc(userRef);
    
    if (userSnap.exists()) {
      return { 
        success: true, 
        user: { id: userSnap.id, ...userSnap.data() } 
      };
    } else {
      return { success: false, error: 'User not found' };
    }
  } catch (error) {
    console.error('Error getting user profile:', error);
    return { success: false, error };
  }
}

// ===== CREDIT SCORES =====

/**
 * Update user credit score
 */
export async function updateCreditScore(userId: string, score: number) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.CREDIT_SCORES), {
      userId,
      score,
      timestamp: Timestamp.now(),
    });
    
    // Also update user profile
    await upsertUserProfile(userId, { creditScore: score });
    
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error updating credit score:', error);
    return { success: false, error };
  }
}

/**
 * Get credit score history
 */
export async function getCreditScoreHistory(userId: string, limitCount: number = 10) {
  try {
    const q = query(
      collection(db, COLLECTIONS.CREDIT_SCORES),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    const scores = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, scores };
  } catch (error) {
    console.error('Error getting credit score history:', error);
    return { success: false, error, scores: [] };
  }
}

// ===== TRANSACTIONS =====

/**
 * Add a transaction
 */
export async function addTransaction(
  userId: string, 
  transactionData: {
    type: 'payment' | 'disbursement' | 'fee';
    amount: number;
    loanId?: string;
    description: string;
    status: 'pending' | 'completed' | 'failed';
  }
) {
  try {
    const docRef = await addDoc(collection(db, COLLECTIONS.TRANSACTIONS), {
      userId,
      ...transactionData,
      timestamp: Timestamp.now(),
    });
    return { success: true, id: docRef.id };
  } catch (error) {
    console.error('Error adding transaction:', error);
    return { success: false, error };
  }
}

/**
 * Get user transactions
 */
export async function getUserTransactions(userId: string, limitCount: number = 50) {
  try {
    const q = query(
      collection(db, COLLECTIONS.TRANSACTIONS),
      where('userId', '==', userId),
      orderBy('timestamp', 'desc'),
      limit(limitCount)
    );
    const querySnapshot = await getDocs(q);
    const transactions = querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }));
    return { success: true, transactions };
  } catch (error) {
    console.error('Error getting transactions:', error);
    return { success: false, error, transactions: [] };
  }
}

// ===== STATISTICS & ANALYTICS =====

/**
 * Get user loan statistics
 */
export async function getUserLoanStats(userId: string) {
  try {
    const [loansResult, applicationsResult] = await Promise.all([
      getUserLoans(userId),
      getUserLoanApplications(userId),
    ]);
    
    if (!loansResult.success || !applicationsResult.success) {
      return { success: false, error: 'Failed to fetch statistics' };
    }
    
    const activeLoans = loansResult.loans?.filter((l: any) => l.status === 'active') || [];
    const totalBorrowed = loansResult.loans?.reduce((sum: number, loan: any) => sum + (loan.amount || 0), 0) || 0;
    const totalRemaining = activeLoans.reduce((sum: number, loan: any) => sum + (loan.remainingBalance || 0), 0);
    
    const stats = {
      totalLoans: loansResult.loans?.length || 0,
      activeLoans: activeLoans.length,
      totalApplications: applicationsResult.applications?.length || 0,
      pendingApplications: applicationsResult.applications?.filter((a: any) => a.status === 'pending').length || 0,
      totalBorrowed,
      totalRemaining,
    };
    
    return { success: true, stats };
  } catch (error) {
    console.error('Error getting loan stats:', error);
    return { success: false, error };
  }
}