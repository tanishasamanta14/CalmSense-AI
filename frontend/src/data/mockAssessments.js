export const assessmentModalities = [
  {
    id: 'text',
    title: 'Mindful Journal & Text Reflection',
    duration: '3–5 mins',
    description: 'Reflect through gentle guided journaling prompts. Our exploratory NLP extracts supportive themes and emotional tone indicators.',
    icon: 'PenTool',
    badge: 'Quick & Private',
    path: '/assessment/text',
    privacyNote: '100% private. Text is analyzed locally in demo mode.'
  },
  {
    id: 'voice',
    title: 'Guided Vocal Expression Check-in',
    duration: '2–3 mins',
    description: 'Speak naturally to a calming prompt. Explores prosodic cues like speech rate, pitch variability, and pause rhythm.',
    icon: 'Mic',
    badge: 'Optional Sensor',
    path: '/assessment/voice',
    privacyNote: 'Completely optional. No audio is recorded or stored.'
  },
  {
    id: 'multimodal',
    title: 'Comprehensive Wellness Check-in',
    duration: '5–7 mins',
    description: 'Combines journaling with optional acoustic reflection for a holistic self-awareness summary.',
    icon: 'Layers',
    badge: 'In-Depth',
    path: '/assessment/text',
    privacyNote: 'All inputs remain client-side only.'
  }
];

export const textAssessmentQuestions = [
  {
    id: 'q1',
    prompt: 'How would you describe your overall physical tension over the past 24 hours?',
    options: [
      { value: 'relaxed', label: 'Completely relaxed and easeful', score: 90 },
      { value: 'mild_shoulders', label: 'Occasional tightness in neck or shoulders', score: 70 },
      { value: 'restless', label: 'Noticeable restlessness or shallow breathing', score: 45 },
      { value: 'heavy_fatigue', label: 'Heavy muscular tension and racing thoughts', score: 25 }
    ]
  },
  {
    id: 'q2',
    prompt: 'When facing unexpected social or work tasks today, how calm did your mind feel?',
    options: [
      { value: 'grounded', label: 'Steady, grounded, and able to pace myself', score: 90 },
      { value: 'brief_worry', label: 'Brief flutter of concern, resolved quickly', score: 70 },
      { value: 'overthinking', label: 'Persistent overthinking and self-doubt', score: 50 },
      { value: 'overwhelmed', label: 'Felt overwhelmed and needed to withdraw', score: 30 }
    ]
  },
  {
    id: 'q3',
    prompt: 'Share a free-form reflection about what is present for you right now (thoughts, feelings, sensations):',
    type: 'textarea',
    placeholder: 'Take your time. There are no right or wrong words. For example: "I have been feeling rushed with upcoming project deadlines, but taking a breath helps..."'
  }
];

export const voicePrompts = [
  {
    id: 'vp1',
    title: 'Describe Your Safe Haven',
    prompt: 'Spend 45–60 seconds describing a physical or imagined place where you feel completely safe, undisturbed, and at ease.'
  },
  {
    id: 'vp2',
    title: 'Pacing the Breath',
    prompt: 'Count slowly from 1 to 10 out loud, taking a gentle inhale between each number.'
  }
];
