import React, { useState } from 'react';
import { useAuthDemo } from '../../hooks/useAuthDemo';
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
  Phone
} from 'lucide-react';

export default function ProfilePage() {
  const { currentUser } = useAuthDemo();
  const [name, setName] = useState(currentUser.name);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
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
          title="Demo Profile Updated"
          message="Your changes have been saved to local memory for this session."
          onClose={() => setSavedSuccess(false)}
        />
      )}

      {/* Profile Overview Card */}
      <Card className="p-6 border-slate-100 flex flex-col sm:flex-row items-center sm:items-start gap-6 text-center sm:text-left">
        <img
          src={currentUser.avatarUrl}
          alt={currentUser.name}
          className="w-20 h-20 rounded-2xl object-cover ring-4 ring-purple-100 shrink-0"
        />

        <div className="flex-1 space-y-1">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <h2 className="text-lg font-bold text-slate-900">{currentUser.name}</h2>
            <Badge variant="healthy" size="sm">Active Member</Badge>
            <Badge variant="sample" size="sm">Phase 1 Demo</Badge>
          </div>
          <p className="text-xs text-slate-500">{currentUser.email}</p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 pt-3 text-xs text-slate-600">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-slate-400" />
              <span>Joined Jan 2026</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>{currentUser.currentStreakDays}-Day Check-In Streak</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Edit Form */}
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Personal Details (Demo Form)
        </h3>

        <form onSubmit={handleSave} className="space-y-4 max-w-xl">
          <Input
            label="Full Display Name"
            id="profile-name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            icon={User}
          />

          <Input
            label="Email Address"
            id="profile-email"
            value={currentUser.email}
            disabled
            icon={Mail}
            helperText="Account email is fixed in Phase 1 demo mode."
          />

          <Button type="submit" variant="primary" size="md">
            Save Profile (Demo)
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
          {currentUser.emergencyContacts.map((contact, idx) => (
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
          ))}
        </div>
      </Card>
    </div>
  );
}
