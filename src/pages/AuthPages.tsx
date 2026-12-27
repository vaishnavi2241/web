import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { Eye, EyeOff, Info } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { BRAND } from '@/config/brand';

const loginSchema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  rememberMe: z.boolean().optional(),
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
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <div className="rounded-3xl border border-[#142B35]/10 bg-white p-8 shadow-sm">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
          {BRAND.name} Account
        </span>
        <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
          Welcome Back
        </h1>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F7F6F2] p-3 text-xs text-[#263B43]/80">
          <Info className="h-4 w-4 text-[#77968B] shrink-0 mt-0.5" />
          <span>
            <strong>Demo Authentication:</strong> Frontend simulation only. Enter any valid email and 6+ character password to sign in locally.
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
          <div>
            <label className="text-xs font-semibold text-[#142B35]">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="mt-1 h-11 w-full rounded-xl border border-[#142B35]/15 px-3.5 text-sm"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#142B35]">Password</label>
            <div className="relative mt-1">
              <input
                type={showPw ? 'text' : 'password'}
                {...register('password')}
                placeholder="••••••••"
                className="h-11 w-full rounded-xl border border-[#142B35]/15 pl-3.5 pr-10 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label={showPw ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#263B43]/60 cursor-pointer"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          <label className="flex items-center gap-2 text-xs text-[#263B43] cursor-pointer">
            <input type="checkbox" {...register('rememberMe')} className="h-4 w-4 accent-[#142B35]" />
            Remember me on this browser
          </label>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#142B35] py-3 text-sm font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
          >
            Sign In (Demo)
          </button>
        </form>

        <p className="mt-6 text-center text-xs text-[#263B43]/75">
          New to {BRAND.name}?{' '}
          <Link to="/register" className="font-semibold text-[#142B35] underline">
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
    navigate('/dashboard');
  };

  return (
    <div className="mx-auto max-w-md px-4 py-12">
      <div className="rounded-3xl border border-[#142B35]/10 bg-white p-8 shadow-sm">
        <span className="text-xs font-semibold uppercase tracking-widest text-[#77968B]">
          Join {BRAND.name}
        </span>
        <h1 className="mt-1.5 font-display text-3xl font-semibold text-[#142B35]">
          Create Account
        </h1>

        <div className="mt-4 flex items-start gap-2.5 rounded-xl bg-[#F7F6F2] p-3 text-xs text-[#263B43]/80">
          <Info className="h-4 w-4 text-[#77968B] shrink-0 mt-0.5" />
          <span>
            <strong>Simulated Registration:</strong> Profile is saved locally in your browser without external OTP or email delivery.
          </span>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-3.5">
          <div>
            <label className="text-xs font-semibold text-[#142B35]">Full Name</label>
            <input
              {...register('name')}
              placeholder="Aarav Sharma"
              className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
            />
            {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name.message}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#142B35]">Email</label>
            <input
              type="email"
              {...register('email')}
              placeholder="you@example.com"
              className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-[#142B35]">Phone</label>
              <input
                {...register('phone')}
                placeholder="+91 98..."
                className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
              />
              {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone.message}</p>}
            </div>
            <div>
              <label className="text-xs font-semibold text-[#142B35]">City</label>
              <input
                {...register('city')}
                placeholder="Bengaluru"
                className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
              />
              {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city.message}</p>}
            </div>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#142B35]">Account Role</label>
            <select
              {...register('role')}
              className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
            >
              <option value="Buyer / Tenant">Buyer / Tenant</option>
              <option value="Owner">Property Owner</option>
              <option value="Agent / Broker">Agent / Broker</option>
            </select>
          </div>

          <div>
            <label className="text-xs font-semibold text-[#142B35]">Password</label>
            <div className="relative mt-1">
              <input
                type={showPw ? 'text' : 'password'}
                {...register('password')}
                className="h-10 w-full rounded-xl border border-[#142B35]/15 pl-3 pr-10 text-sm"
              />
              <button
                type="button"
                onClick={() => setShowPw((s) => !s)}
                aria-label="Toggle password visibility"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#263B43]/60 cursor-pointer"
              >
                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {errors.password && (
              <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
            )}
          </div>

          <div>
            <label className="text-xs font-semibold text-[#142B35]">Confirm Password</label>
            <input
              type={showPw ? 'text' : 'password'}
              {...register('confirmPassword')}
              className="mt-1 h-10 w-full rounded-xl border border-[#142B35]/15 px-3 text-sm"
            />
            {errors.confirmPassword && (
              <p className="mt-1 text-xs text-red-600">{errors.confirmPassword.message}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full rounded-xl bg-[#142B35] py-3 text-sm font-semibold text-white hover:bg-[#1e3d4b] cursor-pointer"
          >
            Create Account (Demo)
          </button>
        </form>

        <p className="mt-5 text-center text-xs text-[#263B43]/75">
          Already registered?{' '}
          <Link to="/login" className="font-semibold text-[#142B35] underline">
            Sign in
          </Link>
        </p>
      </div>
    </div>
  );
}
