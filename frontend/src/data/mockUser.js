export const mockUser = {
  id: 'usr-demo-001',
  name: 'Alex Chen',
  email: 'alex.chen@calmsense.demo',
  role: 'Demo Member',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
  joinedDate: '2026-01-15',
  currentStreakDays: 9,
  baselineCalmIndex: 72,
  preferences: {
    dailyCheckinReminder: true,
    hapticFeedback: true,
    audioGuidanceVoice: 'Serene Wave (Gentle)',
    theme: 'Calm Light',
    enableOptionalSensors: false,
    shareAnonymousAggregates: false
  },
  emergencyContacts: [
    { name: 'Dr. Sarah Mitchell (Therapist)', phone: '+1 (555) 019-2834', relation: 'Care Provider' }
  ]
};
