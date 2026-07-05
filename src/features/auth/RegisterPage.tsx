import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthShell } from '@/components/layout/AuthShell';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { signInWithGoogle, signUpWithPassword } from '@/services/supabase/auth.service';
import { useAuthStore } from '@/store';
import { registerSchema, type RegisterFormValues } from './schemas';

export default function RegisterPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormValues>({ resolver: zodResolver(registerSchema) });

  async function onSubmit(values: RegisterFormValues) {
    setServerError(null);
    try {
      const user = await signUpWithPassword(values.name, values.email, values.password);
      setUser(user);
      navigate(ROUTES.home, { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Sign up failed. Please try again.');
    }
  }

  return (
    <AuthShell variant="register">
      <h1 className="text-display-h2 font-display text-text-primary">Create your account</h1>
      <p className="mt-2 text-body-md text-text-secondary">Join LATER and start your backlog</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 flex flex-col gap-5">
        <FormField
          label="Name"
          autoComplete="name"
          required
          error={errors.name?.message}
          {...register('name')}
        />
        <FormField
          label="Email"
          type="email"
          autoComplete="email"
          required
          error={errors.email?.message}
          {...register('email')}
        />
        <FormField
          label="Password"
          type="password"
          autoComplete="new-password"
          required
          error={errors.password?.message}
          {...register('password')}
        />
        <FormField
          label="Confirm Password"
          type="password"
          autoComplete="new-password"
          required
          error={errors.confirmPassword?.message}
          {...register('confirmPassword')}
        />

        {serverError && (
          <p role="alert" className="text-body-sm text-danger">
            {serverError}
          </p>
        )}

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Sign Up
        </Button>

        <p className="text-center text-body-sm text-text-secondary">
          Already have an account?{' '}
          <Link to={ROUTES.login} className="font-semibold text-text-primary underline">
            Login
          </Link>
        </p>

        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-border-subtle" />
          <span className="text-label-sm text-text-secondary">OR</span>
          <div className="h-px flex-1 bg-border-subtle" />
        </div>

        <Button
          type="button"
          variant="secondary"
          onClick={() => signInWithGoogle()}
          className="w-full"
        >
          Sign Up with Google
        </Button>
      </form>
    </AuthShell>
  );
}
