import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { assessmentService } from '../../services/assessmentService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import {
  PenTool,
  Mic,
  Layers,
  ShieldCheck,
  Lock,
  ArrowRight,
  Clock,
  Sparkles
} from 'lucide-react';

export default function AssessmentIntroPage() {
  const [modalities, setModalities] = useState([]);

  useEffect(() => {
    assessmentService.getModalities().then(setModalities);
  }, []);

  const getIcon = (iconName) => {
    switch (iconName) {
      case 'Mic': return Mic;
      case 'Layers': return Layers;
      default: return PenTool;
    }
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <Badge variant="sample" size="sm">
            Self-Awareness Protocols
          </Badge>
          <span className="text-xs text-slate-400">• Non-Diagnostic</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Behavioral Signal Exploration
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl leading-relaxed">
          Select a reflection modality to explore your emotional pace and physiological tension markers.
          All sessions are private, client-side, and exploratory.
        </p>
      </div>

      {/* Safety & Ethics Card */}
      <Notification
        type="info"
        title="Privacy & Non-Clinical Standard"
        message="CalmSense AI does not diagnose social anxiety disorder or medical ailments. Sensor inputs (such as voice) are completely voluntary, processed client-side in demo mode, and never saved or transmitted."
      />

      {/* Modality Options Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {modalities.map((item) => {
          const IconComponent = getIcon(item.icon);
          return (
            <Card
              key={item.id}
              hoverEffect
              className="flex flex-col justify-between p-6 border-slate-100 space-y-4"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 rounded-2xl bg-teal-50 text-teal-700 border border-teal-100">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <Badge variant="sample" size="sm">{item.badge}</Badge>
                </div>

                <h3 className="text-base font-semibold text-slate-900 mb-1">
                  {item.title}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{item.duration}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100 space-y-3">
                <p className="text-[11px] text-slate-400 leading-tight">
                  {item.privacyNote}
                </p>

                <Link to={item.path} className="block">
                  <Button variant="primary" size="sm" className="w-full" icon={ArrowRight}>
                    Begin Check-In
                  </Button>
                </Link>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
