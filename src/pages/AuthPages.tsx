import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { BRAND } from '@/config/brand';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

const registerSchema = z
  .object({
    name: z.string().min(2, 'Full name is required'),
    email: z.string().email('Enter a valid email address'),
    phone: z.string().min(10, 'Enter a valid 10-digit phone number'),
    city: z.string().min(2, 'Enter your city'),
    role: z.enum(['Buyer / Tenant', 'Owner', 'Agent / Broker']),
    password: z.string().min(6, 'Password must be at least 6 characters'),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginForm>({ resolver: zodResolver(loginSchema) });

  const onSubmit = (data: LoginForm) => {
    login(data.email);
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-[440px] px-4 py-12">
      <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6 sm:p-8">
        <h1 className="font-serif-editorial text-[28px] font-medium text-[var(--pv-text)]">
          Sign in
        </h1>
        <p className="mt-1.5 text-[14px] text-[var(--pv-muted)]">
          Access your saved residences, site visits, and listings.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
            />
            {errors.email && (
              <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.email.message}</p>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Password</label>
            <div className="relative mt-1">
              <input
                type={showPw ? 'text' : 'password'}
                {...register('password')}
                placeholder="6+ characters"
                className="h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] pl-3 pr-10 text-[15px] text-[var(--pv-text)]"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center text-[var(--pv-muted)] cursor-pointer"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
          >
            Sign in
          </button>
        </form>

        <p className="mt-5 text-center text-[13px] text-[var(--pv-muted)]">
          New to {BRAND.name}?{' '}
          <Link to="/register" className="font-medium text-[var(--pv-accent)] hover:underline">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}

export function RegisterPage() {
  const { register: registerUser } = useAuth();
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
    defaultValues: { role: 'Buyer / Tenant' },
  });

  const onSubmit = (data: RegisterForm) => {
    registerUser({
      name: data.name,
      email: data.email,
      phone: data.phone,
      city: data.city,
      role: data.role,
    });
    navigate('/');
  };

  return (
    <div className="mx-auto max-w-[440px] px-4 py-12">
      <div className="rounded-[8px] border border-[var(--pv-border)] bg-[var(--pv-surface)] p-6 sm:p-8">
        <h1 className="font-serif-editorial text-[28px] font-medium text-[var(--pv-text)]">
          Create account
        </h1>
        <p className="mt-1.5 text-[14px] text-[var(--pv-muted)]">
          Join {BRAND.name} to shortlist homes and manage inquiries.
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3.5">
          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Full name</label>
            <input
              {...register('name')}
              placeholder="Aarav Sharma"
              className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
            />
            {errors.name && (
              <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.name.message}</p>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
            />
            {errors.email && (
              <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.email.message}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Phone</label>
              <input
                {...register('phone')}
                placeholder="+91 98..."
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
              {errors.phone && (
                <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.phone.message}</p>
              )}
            </div>
            <div>
              <label className="block text-[13px] font-medium text-[var(--pv-muted)]">City</label>
              <input
                {...register('city')}
                placeholder="Bengaluru"
                className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
              />
              {errors.city && (
                <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.city.message}</p>
              )}
            </div>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Role</label>
            <select
              {...register('role')}
              className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
            >
              <option value="Buyer / Tenant">Buyer / Tenant</option>
              <option value="Owner">Property Owner</option>
              <option value="Agent / Broker">Agent / Broker</option>
            </select>
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">Password</label>
            <div className="relative mt-1">
              <input
                type={showPw ? 'text' : 'password'}
                {...register('password')}
                className="h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] pl-3 pr-10 text-[15px] text-[var(--pv-text)]"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label="Toggle password visibility"
                className="absolute right-2 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center text-[var(--pv-muted)] cursor-pointer"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-[13px] text-[var(--pv-accent)]">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="block text-[13px] font-medium text-[var(--pv-muted)]">
              Confirm password
            </label>
            <input
              type={showPw ? 'text' : 'password'}
              {...register('confirmPassword')}
              className="mt-1 h-11 w-full rounded-[4px] border border-[var(--pv-border)] bg-[var(--pv-surface)] px-3 text-[15px] text-[var(--pv-text)]"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-[13px] text-[var(--pv-accent)]">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="h-11 w-full rounded-[4px] bg-[var(--pv-accent)] text-[15px] font-medium text-[var(--pv-accent-text)] hover:bg-[var(--pv-accent-hover)] cursor-pointer"
          >
            Create account
          </button>
        </form>

        <p className="mt-5 text-center text-[13px] text-[var(--pv-muted)]">
          Already registered?{' '}
          <Link to="/login" className="font-medium text-[var(--pv-accent)] hover:underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
