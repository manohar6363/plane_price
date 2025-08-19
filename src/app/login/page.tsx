import LoginForm from '@/components/auth/LoginForm';
import AuthLayout from '@/components/layouts/AuthLayout';
import type { Metadata } from 'next';

export const metadata: Metadata = {
    title: 'Login - SkyWise',
    description: 'Login to your SkyWise account.',
};

export default function LoginPage() {
  return (
    <AuthLayout>
      <LoginForm />
    </AuthLayout>
  );
}
