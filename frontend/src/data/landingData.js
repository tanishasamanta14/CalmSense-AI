/**
 * CalmSense AI - Landing Page Mock & Sample Data
 * Structured sample content for landing page sections:
 * - Video Story information
 * - Unique Features
 * - Sample Testimonials (Illustrative Demo Experiences)
 * - Community Feedback (Someone Says...)
 * - AI Companion Dialogue Preview
 * - Frequently Asked Questions (FAQ)
 */

export const storyData = {
  heading: 'Watch Our Story',
  description:
    'Discover how CalmSense AI helps people understand their emotional patterns and build healthier everyday habits.',
  videoDuration: '2:45 min',
  videoBadge: 'Mindful Overview',
  thumbnailUrl:
    'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=1200&q=80',
  // Configurable video URL placeholder (e.g. YouTube, Vimeo, or local asset)
  videoUrl: null, // When null or placeholder, renders a polished in-app preview modal
  pillars: [
    {
      title: 'Gentle Signal Awareness',
      description:
        'Learning to recognize physical and cognitive cues before tension turns into chronic overwhelm.',
    },
    {
      title: 'Immediate Somatic Interventions',
      description:
        'Interactive, evidence-inspired box breathing and 5-4-3-2-1 sensory anchoring to restore equilibrium.',
    },
    {
      title: 'Private & Autonomous',
      description:
        'Zero data monetization. Client-side prosody exploration that respects your personal boundaries.',
    },
  ],
};

export const uniqueFeatures = [
  {
    id: 'multimodal',
    title: 'Multimodal Analysis',
    description: 'Explore text, voice and optional behavioral signals with client-side privacy.',
    badge: 'Holistic Awareness',
    color: 'lavender',
  },
  {
    id: 'personalized',
    title: 'Personalized Guidance',
    description: 'Supportive suggestions based on your individual self-reflection and pacing.',
    badge: 'Tailored Support',
    color: 'teal',
  },
  {
    id: 'practical',
    title: 'Practical Wellness Tools',
    description: 'Mindfulness, box breathing, and somatic grounding routines built for immediate ease.',
    badge: 'Evidence-Inspired',
    color: 'blue',
  },
  {
    id: 'supportive',
    title: 'Safe & Supportive Space',
    description: 'A kind, non-judgmental environment to reflect openly without stigma or pressure.',
    badge: 'Compassionate',
    color: 'purple',
  },
  {
    id: 'privacy',
    title: 'Privacy First',
    description: 'Responsible handling of personal information with strictly local-first sensor analysis.',
    badge: '100% Confidential',
    color: 'emerald',
  },
  {
    id: 'reallife',
    title: 'Built for Real Life',
    description: 'Designed around everyday workplace transitions, social moments, and restful evenings.',
    badge: 'Daily Resilience',
    color: 'amber',
  },
];

export const sampleTestimonials = [
  {
    id: 't-1',
    name: 'Maya Lin',
    role: 'Product Designer',
    routine: 'Uses Morning Vocal Check-In',
    quote:
      'CalmSense AI gives me a gentle morning mirror. Seeing my speech cadence and taking 3 minutes for box breathing has made my pre-meeting jitter completely manageable.',
    rating: 5,
    tag: 'Daily Grounding',
    initials: 'ML',
    accentColor: 'from-[#8B5CF6] to-[#7C3AED]',
    bgLight: 'bg-[#F5EDFF]',
    textColor: 'text-[#8B5CF6]',
  },
  {
    id: 't-2',
    name: 'David Keller',
    role: 'Graduate Student & Researcher',
    routine: 'Uses Text Journaling & Somatic Anchors',
    quote:
      'I appreciate the complete absence of clinical clinical labels. It is not trying to diagnose me—it just helps me notice when my cognitive pacing is running too fast.',
    rating: 5,
    tag: 'Cognitive Ease',
    initials: 'DK',
    accentColor: 'from-[#0D9488] to-[#14B8A6]',
    bgLight: 'bg-[#E6FFFA]',
    textColor: 'text-[#0D9488]',
  },
  {
    id: 't-3',
    name: 'Elena Rostova',
    role: 'Healthcare Administrator',
    routine: 'Uses 4-7-8 Evening Relaxation',
    quote:
      'The privacy-first guarantee gave me confidence to use the vocal analysis. Knowing my raw voice never leaves my browser makes all the difference for true peace of mind.',
    rating: 5,
    tag: 'Privacy & Trust',
    initials: 'ER',
    accentColor: 'from-[#3B82F6] to-[#2563EB]',
    bgLight: 'bg-[#EFF6FF]',
    textColor: 'text-[#2563EB]',
  },
  {
    id: 't-4',
    name: 'Marcus Vance',
    role: 'Software Engineer',
    routine: 'Uses Midday Box Breathing',
    quote:
      'The visual pacing orb is by far the cleanest breathwork guide I have used. Having it right inside my browser tab when context-switching is an absolute game changer.',
    rating: 5,
    tag: 'Workplace Calming',
    initials: 'MV',
    accentColor: 'from-[#D97706] to-[#F59E0B]',
    bgLight: 'bg-[#FFFBEB]',
    textColor: 'text-[#D97706]',
  },
  {
    id: 't-5',
    name: 'Sophia Patel',
    role: 'Creative Director',
    routine: 'Uses AI Companion Reflection',
    quote:
      'Talking through mental clutter with the AI Companion feels natural and unforced. It asks the right questions without giving generic, robotic advice.',
    rating: 5,
    tag: 'Reflective Space',
    initials: 'SP',
    accentColor: 'from-[#EC4899] to-[#DB2777]',
    bgLight: 'bg-[#FDF2F8]',
    textColor: 'text-[#DB2777]',
  },
];

export const sampleFeedback = [
  {
    id: 'fb-1',
    category: 'Ease of Use',
    categoryColor: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    quote:
      'The onboarding was wonderfully gentle. I love how CalmSense AI invites you to check in without demanding a 30-minute psychological survey.',
    author: 'Early Community Tester',
    focusArea: 'Onboarding Flow',
    status: 'Implemented in Phase 1',
  },
  {
    id: 'fb-2',
    category: 'Breathwork UX',
    categoryColor: 'bg-[#CCFBF1] text-[#0D9488] border-[#99F6E4]',
    quote:
      'The synchronized inhale and exhale prompts during Box Breathing are genuinely calming. The subtle haptic and audio cues feel premium and restrained.',
    author: 'Wellness Beta Member',
    focusArea: 'Interactive Exercise',
    status: 'User Verified',
  },
  {
    id: 'fb-3',
    category: 'Privacy Confidence',
    categoryColor: 'bg-[#F3E8FF] text-[#9333EA] border-[#E9D5FF]',
    quote:
      'Seeing the explicit non-diagnostic notice and learning that audio processing is 100% on-device made me feel safe recommending this to colleagues.',
    author: 'Privacy Advocate & User',
    focusArea: 'Data Ethics',
    status: 'Core Guarantee',
  },
  {
    id: 'fb-4',
    category: 'AI Companion',
    categoryColor: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
    quote:
      'The AI support companion feels empathetic rather than prescriptive. It is refreshing to have a self-reflection tool that does not try to play doctor.',
    author: 'Mindful Journaler',
    focusArea: 'Conversational Tone',
    status: 'Active Reflection',
  },
];

export const aiCompanionMessages = [
  {
    id: 'msg-1',
    sender: 'user',
    text: "I've been feeling quite overwhelmed with work deadlines this afternoon and my chest feels tight.",
    time: '2:14 PM',
  },
  {
    id: 'msg-2',
    sender: 'companion',
    text: "I hear you, and it's completely understandable to feel that somatic tension when responsibilities pile up. Would you like to pause for a gentle 2-minute box breathing session, or would it feel better to talk through what feels heaviest right now?",
    time: '2:14 PM',
  },
  {
    id: 'msg-3',
    sender: 'user',
    text: 'A quick breath reset would be great. Can you guide me through it?',
    time: '2:15 PM',
  },
  {
    id: 'msg-4',
    sender: 'companion',
    text: 'Gladly. Let your shoulders soften and rest both feet flat on the floor. Inhale gently through your nose for 4 seconds...',
    time: '2:15 PM',
  },
];

export const faqItems = [
  {
    id: 'faq-1',
    question: 'What is CalmSense AI?',
    answer:
      'CalmSense AI is an exploratory behavioral self-awareness and emotional wellness platform. It helps you notice subtle changes in your cognitive pace, vocal cadence, and daily tension patterns, providing personalized grounding tools and an empathetic AI companion to support your well-being.',
  },
  {
    id: 'faq-2',
    question: 'Can CalmSense AI diagnose anxiety or other conditions?',
    answer:
      'No. CalmSense AI is strictly not a medical diagnostic device and does not diagnose, treat, or offer clinical therapy for Generalized Anxiety Disorder (GAD), panic disorder, depression, or any other psychiatric or medical condition. All metrics and indices provide exploratory self-awareness cues for personal pacing only.',
  },
  {
    id: 'faq-3',
    question: 'How does the AI analysis work?',
    answer:
      'CalmSense AI explores non-invasive behavioral signals, including prosodic vocal rhythms (such as pitch stability and speech cadence), textual sentiment in mindful journal reflections, and optional facial ease cues. In this Phase 1 frontend prototype, calculations are simulated client-side to demonstrate the user experience.',
  },
  {
    id: 'faq-4',
    question: 'Is my data safe and private?',
    answer:
      'Yes, absolutely. CalmSense AI is built with an uncompromising privacy-first architecture. Any audio prosody and facial ease analysis is performed locally on your device. We never record, upload, or sell raw audio or video files. Your journal reflections remain private to your account.',
  },
  {
    id: 'faq-5',
    question: 'What kind of support and tools are included?',
    answer:
      'CalmSense AI provides evidence-inspired grounding exercises including Box Breathing (4-4-4-4), 4-7-8 Deep Relaxation, and 5-4-3-2-1 Sensory Grounding. It also includes an interactive Calm Index trend tracker, mindful journaling, and an empathetic AI chat companion for compassionate reframing.',
  },
  {
    id: 'faq-6',
    question: 'Do I need to enable my camera or microphone?',
    answer:
      'No. Microphone and camera access are 100% voluntary and optional. You can use every core feature of CalmSense AI—including textual assessments, guided breathwork, and AI companion conversations—without ever activating a microphone or camera.',
  },
  {
    id: 'faq-7',
    question: 'Can I use CalmSense AI without completing every assessment?',
    answer:
      'Yes. You have total autonomy over your wellness journey. You can use any exercise, journal whenever you feel like it, or explore your analytics at your own pace without being forced into rigid assessment sequences.',
  },
];
