'use server';
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { z } from 'zod';
import { auth } from '../firebase';
import { redirect } from 'next/navigation';

const signUpSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(1),
});

const signInSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});

export async function signUpAction(values: z.infer<typeof signUpSchema>) {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      values.email,
      values.password
    );

    await updateProfile(userCredential.user, {
      displayName: values.name,
    });
    
    return {};
  } catch (e: any) {
    return { error: e.message };
  }
}

export async function signInAction(values: z.infer<typeof signInSchema>) {
  try {
    await signInWithEmailAndPassword(auth, values.email, values.password);
    return {};
  } catch (e: any) {
    return { error: e.message };
  }
}

export async function signOutAction() {
  await auth.signOut();
  redirect('/login');
}
