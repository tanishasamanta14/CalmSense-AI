import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { PenTool, Mic, HeartHandshake, Eye } from 'lucide-react';

export default function SignalSummaryCard() {
  const signalStreams = [
    {
      name: 'Journal & Text Tone',
      icon: PenTool,
      state: 'Reflective & Grounded',
      score: '82%',
      badgeVariant: 'healthy',
      note: 'Mindful phrasing with balanced emotional nuance'
    },
    {
      name: 'Voice Dynamics (Prosody)',
      icon: Mic,
      state: 'Mild Pitch Flutter',
      score: '68%',
      badgeVariant: 'warning',
      note: 'Speech rate steady, minor respiratory pauses noted'
    },
    {
      name: 'Facial Expressive Cues',
      icon: Eye,
      state: 'Optional Sensor (Off)',
      score: 'Disabled',
      badgeVariant: 'outline',
      note: 'Camera is off by default for complete privacy'
    }
  ];

  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Behavioral Signal Streams</h3>
          <p className="text-xs text-slate-500">Multimodal exploration (Demo overview)</p>
        </div>
        <Badge variant="sample" size="sm">Demo Signals</Badge>
      </div>

      <div className="space-y-3">
        {signalStreams.map((stream, idx) => (
          <div
            key={idx}
            className="p-3 rounded-xl bg-slate-50/70 border border-slate-100 flex items-start justify-between gap-3"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-white border border-slate-200 text-teal-700 shadow-2xs mt-0.5">
                <stream.icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-800">{stream.name}</h4>
                <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{stream.note}</p>
              </div>
            </div>

            <div className="text-right shrink-0">
              <Badge variant={stream.badgeVariant} size="sm">
                {stream.state}
              </Badge>
              {stream.score !== 'Disabled' && (
                <span className="block text-[11px] font-semibold text-slate-700 mt-1">
                  {stream.score}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
}
