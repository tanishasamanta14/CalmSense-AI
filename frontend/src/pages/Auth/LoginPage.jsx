import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import PasswordInput from '../../components/forms/PasswordInput';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import { useAuth } from '../../hooks/useAuth';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const redirectTarget = location.state?.from?.pathname || '/dashboard';
  const authMessage = location.state?.message;

  const validate = () => {
    const errs = {};
    if (!email.trim()) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email.trim())) {
      errs.email = 'Please provide a valid email format';
    }
    if (!password) {
      errs.password = 'Password is required';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters';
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
      await login(email, password);
      navigate(redirectTarget, { replace: true });
    } catch (err) {
      console.error('[CalmSense Auth] Login error:', err);
      const msg = err.message || '';
      if (msg.toLowerCase().includes('invalid login credentials')) {
        setApiError('Incorrect email or password. Please try again.');
      } else if (msg.toLowerCase().includes('email not confirmed')) {
        setApiError('Please confirm your email address before logging in. Check your inbox.');
      } else if (msg.toLowerCase().includes('failed to fetch') || msg.toLowerCase().includes('networkerror')) {
        setApiError('Unable to reach the authentication service right now. Please check your internet connection or wait a moment if the server is waking up.');
      } else {
        setApiError(msg || 'Unable to sign in. Please verify your connection and credentials.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-900">Welcome Back</h2>
        <p className="text-xs text-slate-500 mt-1">
          Sign in to your personal CalmSense AI space
        </p>
      </div>

      {authMessage && (
        <Notification
          type="info"
          title="Sign-In Required"
          message={authMessage}
        />
      )}

      {apiError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-in fade-in duration-200">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1 leading-relaxed">
            <span className="font-semibold block">Authentication Failed</span>
            <span>{apiError}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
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

        <div>
          <PasswordInput
            label="Password"
            id="password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errors.password) setErrors((prev) => ({ ...prev, password: '' }));
            }}
            error={errors.password}
            required
            autoComplete="current-password"
          />
          <div className="flex justify-end mt-1.5">
            <Link
              to="/forgot-password"
              className="text-[11px] font-medium text-teal-700 hover:text-teal-800"
            >
              Forgot password?
            </Link>
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="md"
          isLoading={isLoading}
          className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5558EE] hover:to-[#7C4EF4]"
        >
          {isLoading ? 'Signing In...' : 'Sign In'}
        </Button>
      </form>

      <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
        Don't have an account?{' '}
        <Link to="/signup" className="font-semibold text-teal-700 hover:text-teal-800">
          Create account
        </Link>
      </div>
    </div>
  );
}
