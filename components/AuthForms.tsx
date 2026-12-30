'use client';
import Link from 'next/link';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Eye, EyeOff, ArrowRight, CheckCircle2 } from 'lucide-react';
import { classValidatorResolver, ForgotPasswordForm, LoginForm, RegisterForm } from '@/lib/validation';

type RegisterValues = { fullName: string; email: string; password: string; role: 'seeker' | 'owner' };
type LoginValues = { email: string; password: string };
type ForgotValues = { email: string };

function Field({ label, error, ...props }: React.InputHTMLAttributes<HTMLInputElement> & { label: string; error?: string }) {
  return <label className="field"><span>{label}</span><input {...props} className={error ? 'input input-error' : 'input'} />{error && <small className="field-error">{error}</small>}</label>;
}

function PasswordField({ label, error, register, placeholder = 'Enter your password' }: { label: string; error?: string; register: any; placeholder?: string }) {
  const [visible, setVisible] = useState(false);
  return <label className="field"><span>{label}</span><div className="password-wrap"><input {...register} type={visible ? 'text' : 'password'} placeholder={placeholder} className={error ? 'input input-error' : 'input'} /><button type="button" className="eye-button" onClick={() => setVisible(!visible)} aria-label="Toggle password visibility">{visible ? <EyeOff size={18}/> : <Eye size={18}/>}</button></div>{error && <small className="field-error">{error}</small>}</label>;
}

function SuccessMessage() { return <div className="success-message"><CheckCircle2 size={19}/><div><strong>Validation successful!</strong><span>Ready to send to backend.</span></div></div>; }

export function RegisterFormView() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<RegisterValues>({ resolver: classValidatorResolver(RegisterForm) as any, defaultValues: { role: 'seeker' } });
  const onSubmit = (data: RegisterValues) => { setSuccess(true); alert('Ready to send to backend'); console.log('GharKhoj registration:', data); };
  return <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
    <Field label="Full name" placeholder="e.g. Anish Singh" autoComplete="name" error={errors.fullName?.message} {...register('fullName')} />
    <Field label="Email address" placeholder="you@example.com" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
    <PasswordField label="Password" error={errors.password?.message} register={register('password')} placeholder="At least 8 characters" />
    <label className="field"><span>I want to</span><select className="input select-input" {...register('role')}><option value="seeker">Find a home (Seeker)</option><option value="owner">List my property (Owner)</option></select>{errors.role && <small className="field-error">{errors.role.message}</small>}</label>
    {success && <SuccessMessage/>}<button className="btn btn-submit" type="submit" disabled={isSubmitting}>Create account <ArrowRight size={18}/></button>
    <p className="form-switch">Already have an account? <Link href="/login">Log in</Link></p>
  </form>;
}

export function LoginFormView() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<LoginValues>({ resolver: classValidatorResolver(LoginForm) as any });
  const onSubmit = (data: LoginValues) => { setSuccess(true); alert('Ready to send to backend'); console.log('GharKhoj login:', data); };
  return <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
    <Field label="Email address" placeholder="you@example.com" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
    <PasswordField label="Password" error={errors.password?.message} register={register('password')} />
    <div className="forgot-row"><span></span><Link href="/forget-password">Forgot password?</Link></div>
    {success && <SuccessMessage/>}<button className="btn btn-submit" type="submit">Log in <ArrowRight size={18}/></button>
    <p className="form-switch">New to GharKhoj? <Link href="/register">Create an account</Link></p>
  </form>;
}

export function ForgotFormView() {
  const [success, setSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm<ForgotValues>({ resolver: classValidatorResolver(ForgotPasswordForm) as any });
  const onSubmit = (data: ForgotValues) => { setSuccess(true); alert('Ready to send to backend'); console.log('Password reset request:', data); };
  return <form className="form-stack" onSubmit={handleSubmit(onSubmit)} noValidate>
    <Field label="Email address" placeholder="you@example.com" type="email" autoComplete="email" error={errors.email?.message} {...register('email')} />
    {success && <SuccessMessage/>}<button className="btn btn-submit" type="submit">Continue <ArrowRight size={18}/></button>
    <p className="form-switch"><Link href="/login">← Back to log in</Link></p>
  </form>;
}
