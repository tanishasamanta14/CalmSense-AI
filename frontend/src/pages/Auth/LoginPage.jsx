import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Mail, Sparkles, Lock } from 'lucide-react';
import Input from '../../components/common/Input';
import PasswordInput from '../../components/forms/PasswordInput';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import { useAuthDemo } from '../../hooks/useAuthDemo';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { loginDemo } = useAuthDemo();
  const [email, setEmail] = useState('alex.chen@calmsense.demo');
  const [password, setPassword] = useState('demo1234');
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const redirectTarget = location.state?.from?.pathname || '/dashboard';
  const authMessage = location.state?.message;

  const validate = () => {
    const errs = {};
    if (!email) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please provide a valid email format';
    }
    if (!password) {
      errs.password = 'Password is required';
    } else if (password.length < 6) {
      errs.password = 'Password must be at least 6 characters in demo';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      loginDemo(email);
      setIsLoading(false);
      navigate(redirectTarget, { replace: true });
    }, 300);
  };

  const handleQuickDemoBypass = () => {
    loginDemo('alex.chen@calmsense.demo');
    navigate(redirectTarget, { replace: true });
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-900">Welcome Back</h2>
        <p className="text-xs text-slate-500 mt-1">
          Sign in to access your personal reflection space
        </p>
      </div>

      {authMessage ? (
        <Notification
          type="info"
          title="Sign-In Required"
          message={authMessage}
        />
      ) : (
        <Notification
          type="demo"
          title="Demo Access"
          message="Sign in below to unlock and explore the CalmSense AI dashboard and interactive tools."
        />
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email Address"
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your.email@example.com"
          icon={Mail}
          error={errors.email}
          required
        />

        <div>
          <PasswordInput
            label="Password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            error={errors.password}
            required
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
          className="w-full"
        >
          Sign In (Simulated)
        </Button>
      </form>

      <div className="relative my-4">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-slate-100" />
        </div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-white px-2 text-slate-400 text-[10px]">Or Instant Access</span>
        </div>
      </div>

      <Button
        variant="lavender"
        size="md"
        className="w-full"
        icon={Sparkles}
        onClick={handleQuickDemoBypass}
      >
        Enter Dashboard Directly (Demo)
      </Button>

      <div className="text-center text-xs text-slate-500 pt-2">
        Don't have an account?{' '}
        <Link to="/signup" className="font-semibold text-teal-700 hover:text-teal-800">
          Create demo account
        </Link>
      </div>
    </div>
  );
}
