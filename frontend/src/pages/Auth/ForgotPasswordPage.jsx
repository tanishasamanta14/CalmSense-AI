import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, CheckCircle2 } from 'lucide-react';
import Input from '../../components/common/Input';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email) {
      setError('Please enter your email');
      return;
    }
    setError('');
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setSubmitted(true);
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-900">Reset Password</h2>
        <p className="text-xs text-slate-500 mt-1">
          Receive a simulation link to reset your demo access
        </p>
      </div>

      {submitted ? (
        <div className="space-y-4 text-center">
          <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-semibold text-slate-800">Demo Reset Triggered</h4>
          <p className="text-xs text-slate-600 leading-relaxed">
            In a production environment, an email would be delivered to <strong>{email}</strong>. For this Phase 1 prototype, you can proceed directly to the dashboard.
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
          <Notification
            type="info"
            title="Demo Password Recovery"
            message="Demonstration interface. Enter any valid email to see client feedback."
          />

          <Input
            label="Account Email"
            id="reset-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your.email@example.com"
            icon={Mail}
            error={error}
            required
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isLoading}
            className="w-full"
          >
            Send Reset Instructions (Demo)
          </Button>

          <div className="text-center text-xs text-slate-500 pt-2">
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
