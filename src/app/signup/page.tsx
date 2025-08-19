import SignupForm from '@/components/auth/SignupForm';
import AuthLayout from '@/components/layouts/AuthLayout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Sign Up - SkyWise',
    description: 'Create a new SkyWise account.',
};

export default function SignupPage() {
  return (
    <AuthLayout>
      <SignupForm />
    </AuthLayout>
  );
}
