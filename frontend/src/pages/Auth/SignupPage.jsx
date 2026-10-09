import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Mail, User, ShieldCheck } from 'lucide-react';
import Input from '../../components/common/Input';
import PasswordInput from '../../components/forms/PasswordInput';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import { useAuthDemo } from '../../hooks/useAuthDemo';

export default function SignupPage() {
  const navigate = useNavigate();
  const { loginDemo } = useAuthDemo();
  const [name, setName] = useState('Alex Chen');
  const [email, setEmail] = useState('alex.chen@calmsense.demo');
  const [password, setPassword] = useState('demo1234');
  const [agreed, setAgreed] = useState(true);
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const validate = () => {
    const errs = {};
    if (!name.trim()) errs.name = 'Full name is required';
    if (!email) {
      errs.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      errs.email = 'Please provide a valid email';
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);
    setTimeout(() => {
      loginDemo(email);
      setIsLoading(false);
      navigate('/dashboard');
    }, 400);
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-lg font-bold text-slate-900">Create Demo Profile</h2>
        <p className="text-xs text-slate-500 mt-1">
          Explore the CalmSense AI prototype workspace
        </p>
      </div>

      <Notification
        type="info"
        title="Prototype Registration"
        message="This form demonstrates client-side input validation and error feedback. No data is saved to a server."
      />

      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Full Name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Jane Doe"
          icon={User}
          error={errors.name}
          required
        />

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

        <PasswordInput
          label="Password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={errors.password}
          helperText="At least 6 characters for demo"
          required
        />

        {/* Non-Diagnostic Consent Checkbox */}
        <div className="pt-1">
          <label className="flex items-start gap-2.5 cursor-pointer">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-0.5 rounded border-slate-300 text-teal-600 focus:ring-teal-500"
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
          className="w-full"
        >
          Create Profile & Enter Demo
        </Button>
      </form>

      <div className="text-center text-xs text-slate-500 pt-2">
        Already have a demo account?{' '}
        <Link to="/login" className="font-semibold text-teal-700 hover:text-teal-800">
          Sign In
        </Link>
      </div>
    </div>
  );
}
