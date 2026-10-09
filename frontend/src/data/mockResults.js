export const mockResultsDatabase = {
  'res-101': {
    id: 'res-101',
    date: '2026-10-08T14:30:00Z',
    modality: 'Mindful Journal & Reflection',
    overallCalmScore: 78,
    statusLevel: 'Moderate Calm',
    isSampleData: true,
    summary: 'Your reflection shows noticeable mindfulness with localized work-related pressure. Pausing to acknowledge pacing is supporting your emotional equilibrium.',
    signals: [
      {
        name: 'Cognitive Pace',
        score: 82,
        interpretation: 'Steady thought progression with thoughtful phrasing',
        status: 'Healthy'
      },
      {
        name: 'Emotional Self-Compassion',
        score: 75,
        interpretation: 'Supportive self-talk observed with minimal self-criticism',
        status: 'Balanced'
      },
      {
        name: 'Somatic Ease Signal',
        score: 70,
        interpretation: 'Mild physical tension indicated around deadline discussions',
        status: 'Mild Alert'
      }
    ],
    recommendedInterventions: [
      {
        title: '5-Minute Box Breathing',
        path: '/exercises/breathing',
        category: 'Somatic Regulation',
        duration: '5 mins'
      },
      {
        title: 'Chat with CalmSense Guide',
        path: '/support',
        category: 'Guided Reflection',
        duration: 'Anytime'
      }
    ]
  },
  'res-102': {
    id: 'res-102',
    date: '2026-10-06T09:15:00Z',
    modality: 'Vocal Expression Exploration',
    overallCalmScore: 64,
    statusLevel: 'Mild Tension',
    isSampleData: true,
    summary: 'Prosodic cues reflected slightly rapid articulation with occasional breath holds. Taking a conscious 2-minute respiratory reset will restore vocal ease.',
    signals: [
      {
        name: 'Vocal Pace & Tempo',
        score: 60,
        interpretation: 'Slightly accelerated speech rate observed during start of prompt',
        status: 'Mild Alert'
      },
      {
        name: 'Pitch Stability',
        score: 68,
        interpretation: 'Balanced inflection with subtle micro-tremor cues',
        status: 'Moderate'
      },
      {
        name: 'Pause Rhythm',
        score: 65,
        interpretation: 'Slightly shorter respiratory breaks between sentences',
        status: 'Moderate'
      }
    ],
    recommendedInterventions: [
      {
        title: '4-7-8 Deep Relaxation Rhythm',
        path: '/exercises/breathing',
        category: 'Vagus Nerve Stimulus',
        duration: '4 mins'
      }
    ]
  }
};
