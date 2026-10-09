import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import { PenTool, Wind, MessageSquareHeart, ChevronRight } from 'lucide-react';

export default function QuickActionCard() {
  const actions = [
    {
      title: 'Mindful Journal Check-In',
      subtitle: '3-min reflection questionnaire',
      path: '/assessment/text',
      icon: PenTool,
      color: 'bg-teal-50 text-teal-700 border-teal-200 hover:bg-teal-100/70',
    },
    {
      title: 'Box Breathing Exercise',
      subtitle: '4-second somatic parasympathetic reset',
      path: '/exercises/breathing',
      icon: Wind,
      color: 'bg-purple-50 text-purple-700 border-purple-200 hover:bg-purple-100/70',
    },
    {
      title: 'Talk to AI Companion',
      subtitle: 'Empathetic listening & grounding steps',
      path: '/support',
      icon: MessageSquareHeart,
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100/70',
    },
  ];

  return (
    <Card className="space-y-4">
      <div>
        <h3 className="text-sm font-semibold text-slate-800">Supportive Interventions</h3>
        <p className="text-xs text-slate-500">Fast access to calming protocols</p>
      </div>

      <div className="space-y-2.5">
        {actions.map((act, idx) => (
          <Link
            key={idx}
            to={act.path}
            className="flex items-center justify-between p-3 rounded-xl border border-slate-100 bg-white hover:bg-slate-50/80 transition-all duration-150 group"
          >
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-xl border ${act.color} transition-colors`}>
                <act.icon className="w-4 h-4" />
              </div>
              <div>
                <h4 className="text-xs font-semibold text-slate-800 group-hover:text-teal-700 transition-colors">
                  {act.title}
                </h4>
                <p className="text-[11px] text-slate-500">{act.subtitle}</p>
              </div>
            </div>

            <ChevronRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors" />
          </Link>
        ))}
      </div>
    </Card>
  );
}
