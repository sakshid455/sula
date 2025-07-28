
'use server';

import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { z } from 'zod';

const emailSchema = z.string().email();
const passwordSchema = z.string().min(6);

const loginSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

const signupSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export async function signInAction(values: z.infer<typeof loginSchema>) {
  try {
    const validatedValues = loginSchema.parse(values);
    await signInWithEmailAndPassword(auth, validatedValues.email, validatedValues.password);
    return {};
  } catch (error: any) {
    if (error.code) {
      switch (error.code) {
        case 'auth/user-not-found':
        case 'auth/wrong-password':
        case 'auth/invalid-credential':
          return { error: 'Invalid email or password.' };
        default:
          return { error: 'An unexpected error occurred. Please try again.' };
      }
    }
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}

export async function signUpAction(values: z.infer<typeof signupSchema>) {
  try {
    const validatedValues = signupSchema.parse(values);
    await createUserWithEmailAndPassword(auth, validatedValues.email, validatedValues.password);
    return {};
  } catch (error: any) {
    if (error.code === 'auth/email-already-in-use') {
      return { error: 'This email is already in use.' };
    }
    return { error: 'An unexpected error occurred. Please try again.' };
  }
}
