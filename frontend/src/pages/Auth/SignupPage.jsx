import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import PasswordInput from '../../components/forms/PasswordInput';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';

export default function SignupPage() {
  const navigate = useNavigate();
  const { signUp } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [signupSuccess, setSignupSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email.trim())) {
      errs.email = 'Please provide a valid email format';
    }
    if (!password || password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
    }
    if (!agreed) {
      errs.agreed = 'Please confirm acknowledgment of the non-diagnostic wellness notice';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!validate()) return;

    setIsLoading(true);
    try {
      const data = await signUp(email, password, name);
      // If Supabase provides immediate session (auto-confirm enabled):
      if (data?.session) {
        navigate('/dashboard', { replace: true });
      } else {
        // Email verification required
        setSignupSuccess(true);
      }
    } catch (err) {
      console.error('[CalmSense Auth] Signup error:', err);
      const msg = err.message || '';
      if (msg.toLowerCase().includes('already registered')) {
        setApiError('An account with this email already exists. Try signing in instead.');
      } else {
        setApiError(msg || 'Unable to create account. Please verify your details.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  if (signupSuccess) {
    return (
      <div className="space-y-5 text-center animate-in fade-in duration-300">
        <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100 shadow-sm">
          <CheckCircle2 className="w-7 h-7" />
        </div>

        <div>
          <h3 className="text-lg font-bold text-slate-900">Account Created</h3>
          <p className="text-xs text-slate-600 mt-2 leading-relaxed">
            We have sent a verification email to <strong>{email}</strong>. Please check your inbox and click the confirmation link to activate your CalmSense AI space.
          </p>
        </div>

        <div className="pt-3">
          <Link to="/login">
            <Button
              variant="primary"
              size="md"
              className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
            >
              Proceed to Sign In
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-900">Create Account</h2>
        <p className="text-xs text-slate-500 mt-1">
          Begin your personalized, private wellness journey
        </p>
      </div>

      {apiError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-in fade-in duration-200">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1 leading-relaxed">
            <span className="font-semibold block">Registration Issue</span>
            <span>{apiError}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          id="name"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((prev) => ({ ...prev, name: '' }));
          }}
          placeholder="Jane Doe"
          icon={User}
          error={errors.name}
          required
          autoComplete="name"
        />

        <Input
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (errors.email) setErrors((prev) => ({ ...prev, email: '' }));
          }}
          placeholder="your.email@example.com"
          icon={Mail}
          error={errors.email}
          required
          autoComplete="email"
        />

        <PasswordInput
          label="Password"
          id="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
          }}
          error={errors.password}
          helperText="At least 6 characters"
          required
          autoComplete="new-password"
        />

        {/* Non-Diagnostic Consent Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => {
                setAgreed(e.target.checked);
                if (errors.agreed) setErrors((prev) => ({ ...prev, agreed: '' }));
              }}
              className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500 cursor-pointer"
            />
            <span className="text-xs text-slate-600 leading-relaxed">
              I understand that CalmSense AI is a wellness self-reflection tool, <strong>not a medical diagnostic system</strong>.
            </span>
          </label>
          {errors.agreed && <p className="text-xs text-rose-600 mt-1">{errors.agreed}</p>}
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5558EE] hover:to-[#7C4EF4]"
        >
          {isLoading ? 'Creating Account...' : 'Create Account'}
        </Button>
      </form>

      <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-teal-700 hover:text-teal-800">
          Sign In
        </Link>
      </div>
    </div>
  );
}
