import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2, AlertCircle } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [apiError, setApiError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    if (!email.trim()) {
      setError('Please enter your email');
      return;
    }
    if (!/\S+@\S+\.\S+/.test(email.trim())) {
      setError('Please provide a valid email format');
      return;
    }
    setError('');
    setIsLoading(true);

    try {
      await resetPassword(email);
      setSubmitted(true);
    } catch (err) {
      console.error('[CalmSense Auth] Password reset error:', err);
      setApiError(err.message || 'Unable to send reset instructions. Please verify the email.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-900">Reset Password</h2>
        <p className="text-xs text-slate-500 mt-1">
          Receive a secure link to reset your account password
        </p>
      </div>

      {apiError && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-in fade-in duration-200">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1 leading-relaxed">
            <span className="font-semibold block">Password Reset Error</span>
            <span>{apiError}</span>
          </div>
        </div>
      )}

      {submitted ? (
        <div className="space-y-4 text-center animate-in fade-in duration-300">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-100">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-semibold text-slate-800">Check Your Email</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            If an account is associated with <strong>{email}</strong>, password reset instructions have been dispatched.
          </p>
          <div className="pt-2">
            <Link to="/login">
              <Button variant="outline" size="sm" className="w-full">
                Back to Sign In
              </Button>
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <Input
            label="Account Email"
            id="reset-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError('');
            }}
            placeholder="your.email@example.com"
            icon={Mail}
            error={error}
            required
            autoComplete="email"
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isLoading}
            className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5558EE] hover:to-[#7C4EF4]"
          >
            {isLoading ? 'Sending Instructions...' : 'Send Reset Link'}
          </Button>

          <div className="text-center text-xs text-slate-500 pt-2 border-t border-slate-100">
            Remembered your credentials?{' '}
            <Link to="/login" className="font-semibold text-teal-700 hover:text-teal-800">
              Back to Sign In
            </Link>
          </div>
        </form>
      )}
    </div>
  );
}
