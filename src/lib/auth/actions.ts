
'use server';

import { createUserWithEmailAndPassword, signInWithEmailAndPassword, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebase';
import { z } from 'zod';
import { redirect } from 'next/navigation';

const emailSchema = z.string().email();
const passwordSchema = z.string().min(6);

const SignUpSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

const SignInSchema = z.object({
  email: emailSchema,
  password: passwordSchema,
});

export async function signUpAction(values: z.infer<typeof SignUpSchema>) {
  try {
    const validatedValues = SignUpSchema.parse(values);
    const { email, password } = validatedValues;
    await createUserWithEmailAndPassword(auth, email, password);
    // Redirect will be handled by the client-side layout
  } catch (error: any) {
    return { error: error.message || 'Failed to sign up.' };
  }
}

export async function signInAction(values: z.infer<typeof SignInSchema>) {
  try {
    const validatedValues = SignInSchema.parse(values);
    const { email, password } = validatedValues;
    await signInWithEmailAndPassword(auth, email, password);
    // Redirect will be handled by the client-side layout
  } catch (error: any) {
    return { error: error.message || 'Failed to sign in.' };
  }
}

export async function signOutAction() {
  try {
    await signOut(auth);
  } catch (error: any) {
    return { error: error.message || 'Failed to sign out.' };
  }
  redirect('/login');
}
