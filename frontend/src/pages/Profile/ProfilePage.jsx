import React, { useState, useEffect } from 'react';
import { useAuth } from '../../hooks/useAuth';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Input from '../../components/common/Input';
import Notification from '../../components/common/Notification';
import {
  User,
  Mail,
  Calendar,
  Flame,
  ShieldAlert,
  Phone,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, updateProfile } = useAuth();
  const [name, setName] = useState(currentUser?.name || '');
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (currentUser?.name) {
      setName(currentUser.name);
    }
  }, [currentUser?.name]);

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');
    setIsSaving(true);

    try {
      await updateProfile({ full_name: name.trim() });
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error('[CalmSense Profile] Update error:', err);
      setError(err.message || 'Failed to update profile. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Member Profile
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Manage your personal details and emergency wellness contacts.
        </p>
      </div>

      {savedSuccess && (
        <Notification
          type="success"
          title="Profile Saved"
          message="Your personal details have been updated in your secure profile."
          onClose={() => setSavedSuccess(false)}
        />
      )}

      {error && (
        <div className="p-3.5 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5 animate-in fade-in duration-200">
          <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
          <div className="flex-1 leading-relaxed">
            <span className="font-semibold block">Update Error</span>
            <span>{error}</span>
          </div>
        </div>
      )}

      {/* Profile Overview Card */}
      <Card className="p-6 border-slate-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <img
          src={currentUser?.avatarUrl}
          alt={currentUser?.name}
          className="w-20 h-20 rounded-2xl object-cover ring-4 ring-purple-100 shrink-0"
        />

        <div className="flex-1 space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{currentUser?.name}</h2>
            <Badge variant="healthy" size="sm">Active Member</Badge>
            <Badge variant="brand" size="sm">Cloud Secured</Badge>
          </div>
          <p className="text-xs text-slate-500">{currentUser?.email}</p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-3 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Joined {currentUser?.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : 'Recently'}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>{currentUser?.currentStreakDays ?? 0}-Day Check-In Streak</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Edit Form */}
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Personal Details
        </h3>

        <form onSubmit={handleSave} className="space-y-4 max-w-xl">
          <Input
            label="Full Display Name"
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={User}
            required
          />

          <Input
            label="Email Address"
            id="profile-email"
            value={currentUser?.email || ''}
            disabled
            icon={Mail}
            helperText="Managed via Supabase Auth credentials."
          />

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSaving}
            className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
          >
            {isSaving ? 'Saving Changes...' : 'Save Profile'}
          </Button>
        </form>
      </Card>

      {/* Emergency Contacts / Care Team */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Designated Wellness Contact
            </h3>
            <p className="text-xs text-slate-500">
              Optional trusted person or professional contact for quick reach
            </p>
          </div>
          <ShieldAlert className="w-4 h-4 text-rose-500" />
        </div>

        <div className="divide-y divide-slate-100">
          {currentUser?.emergencyContacts && currentUser.emergencyContacts.length > 0 ? (
            currentUser.emergencyContacts.map((contact, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between text-xs">
                <div>
                  <h4 className="font-semibold text-slate-900">{contact.name}</h4>
                  <p className="text-slate-500">{contact.relation}</p>
                </div>

                <div className="flex items-center gap-2 text-teal-700 font-semibold bg-teal-50 px-3 py-1.5 rounded-xl border border-teal-200">
                  <Phone className="w-3.5 h-3.5" />
                  <span>{contact.phone}</span>
                </div>
              </div>
            ))
          ) : (
            <div className="py-4 text-xs text-slate-400 text-center sm:text-left">
              No emergency contacts designated yet. (Optional)
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}
