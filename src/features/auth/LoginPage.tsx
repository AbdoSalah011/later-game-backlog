import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { AuthShell } from '@/components/layout/AuthShell';
import { FormField } from '@/components/ui/FormField';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';
import { signInWithGoogle, signInWithPassword } from '@/services/supabase/auth.service';
import { useAuthStore } from '@/store';
import { loginSchema, type LoginFormValues } from './schemas';

export default function LoginPage() {
  const [serverError, setServerError] = useState<string | null>(null);
  const setUser = useAuthStore((s) => s.setUser);
  const navigate = useNavigate();
  const location = useLocation();
  const from = (location.state as { from?: Location })?.from?.pathname ?? ROUTES.home;

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) });

  async function onSubmit(values: LoginFormValues) {
    setServerError(null);
    try {
      const user = await signInWithPassword(values.email, values.password);
      setUser(user);
      navigate(from, { replace: true });
    } catch (err) {
      setServerError(err instanceof Error ? err.message : 'Login failed. Please try again.');
    }
  }

  return (
    <AuthShell variant="login">
      <h1 className="text-display-h2 font-display text-text-primary">Welcome back</h1>
      <p className="mt-2 text-body-md text-text-secondary">Log in to continue</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-8 flex flex-col gap-5">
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
          autoComplete="current-password"
          required
          error={errors.password?.message}
          {...register('password')}
        />

        <div className="-mt-2 text-right">
          <Link
            to="#"
            className="text-body-sm font-semibold text-text-secondary hover:text-text-primary hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {serverError && (
          <p role="alert" className="text-body-sm text-danger">
            {serverError}
          </p>
        )}

        <Button type="submit" isLoading={isSubmitting} className="w-full">
          Login
        </Button>

        <p className="text-center text-body-sm text-text-secondary">
          Don&apos;t have an account?{' '}
          <Link to={ROUTES.register} className="font-semibold text-text-primary underline">
            Sign up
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
          Continue with Google
        </Button>
      </form>
    </AuthShell>
  );
}
