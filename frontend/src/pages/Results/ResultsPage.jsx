import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { assessmentService } from '../../services/assessmentService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import LoadingState from '../../components/common/LoadingState';
import { formatDate, getScoreLabel } from '../../utils/formatters';
import {
  Sparkles,
  ArrowLeft,
  Wind,
  MessageSquareHeart,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function ResultsPage() {
  const { id } = useParams();
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    assessmentService.getResultById(id).then((res) => {
      setResult(res);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return <LoadingState message="Synthesizing exploratory reflection signals..." />;
  }

  if (!result) {
    return (
      <div className="text-center py-12">
        <p className="text-sm text-slate-500">Result session not found.</p>
        <Link to="/dashboard" className="text-xs text-teal-700 underline mt-2 block">
          Return to Dashboard
        </Link>
      </div>
    );
  }

  const scoreInfo = getScoreLabel(result.overallCalmScore);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <Link
              to="/dashboard"
              className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </Link>
            <span className="text-slate-300">/</span>
            <Badge variant="brand" size="sm">Cloud Saved</Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Behavioral Reflection Summary
          </h1>
          <p className="text-xs text-slate-500 mt-0.5">
            Conducted on {formatDate(result.date)} • Modality: {result.modality}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/assessment">
            <Button variant="outline" size="sm">
              New Check-In
            </Button>
          </Link>
        </div>
      </div>

      {/* Primary Non-Diagnostic Banner */}
      <Notification
        type="info"
        title="Exploratory Wellness Insight • Not a Medical Diagnosis"
        message="These metrics represent exploratory self-awareness cues for personal reflection. They do not constitute a medical diagnosis or psychological assessment."
      />

      {/* Score Overview Card */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-1 bg-gradient-to-br from-white via-teal-50/20 to-purple-50/30 border-teal-100 flex flex-col justify-between p-6">
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Calmness Index
              </span>
              <Sparkles className="w-4 h-4 text-teal-600" />
            </div>

            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-5xl font-extrabold text-slate-900">
                {result.overallCalmScore}
              </span>
              <span className="text-sm text-slate-400">/ 100</span>
            </div>

            <span className={`inline-block text-xs px-2.5 py-1 rounded-full font-medium border ${scoreInfo.color}`}>
              {scoreInfo.label}
            </span>
          </div>

          <p className="text-[11px] text-slate-400 mt-6 leading-relaxed">
            Composite index calculated from self-reported reflection metrics and pacing markers.
          </p>
        </Card>

        {/* Narrative Summary */}
        <Card className="md:col-span-2 p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-800 mb-2">
              Qualitative Observations
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed bg-slate-50/70 p-4 rounded-xl border border-slate-100">
              "{result.summary}"
            </p>
          </div>

          <div className="pt-2 text-xs text-slate-500 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
            <span>Reflective practice completed with mindful pacing and awareness.</span>
          </div>
        </Card>
      </div>

      {/* User Journal Reflection (if provided) */}
      {result.reflectionNotes && (
        <Card className="p-6 space-y-2 border-slate-100 bg-white">
          <div className="flex items-center justify-between mb-1">
            <h3 className="text-sm font-semibold text-slate-800">
              Your Written Journal Entry
            </h3>
            <Badge variant="brand" size="sm">Private</Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic bg-slate-50/60 p-4 rounded-xl border border-slate-100">
            "{result.reflectionNotes}"
          </p>
        </Card>
      )}

      {/* Signal Stream Breakdown */}
      <Card className="space-y-4 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              Signal Stream Indicators
            </h3>
            <p className="text-xs text-slate-500">
              Exploratory dimensions parsed during this reflection session
            </p>
          </div>
          <Badge variant="sample" size="sm">Sample Metrics</Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {result.signals.map((sig, idx) => (
            <div
              key={idx}
              className="p-4 rounded-xl bg-slate-50/60 border border-slate-100 space-y-2"
            >
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-semibold text-slate-800">{sig.name}</h4>
                {sig.score !== undefined && (
                  <Badge variant={sig.status === 'Healthy' ? 'healthy' : 'warning'} size="sm">
                    {sig.score}%
                  </Badge>
                )}
              </div>
              <p className="text-[11px] text-slate-500 leading-snug">
                {sig.interpretation}
              </p>
            </div>
          ))}
        </div>
      </Card>

      {/* Recommended Grounding Actions */}
      <Card className="space-y-4 p-6 bg-gradient-to-br from-purple-50/40 via-white to-teal-50/40 border-purple-100/60">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            Recommended Supportive Interventions
          </h3>
          <p className="text-xs text-slate-500">
            Immediate somatic grounding tools tailored to this session's cues
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
          {result.recommendedInterventions && result.recommendedInterventions.length > 0 ? (
            result.recommendedInterventions.map((item, idx) => (
              <Link key={idx} to={item.path || '/exercises'} className="group">
                <div className="p-4 rounded-2xl bg-white border border-slate-100 hover:border-teal-200 hover:shadow-xs transition-all flex items-center justify-between h-full">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-100 shrink-0">
                      <Wind className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-slate-800 group-hover:text-teal-700 transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-[11px] text-slate-400">
                        {item.duration || '3–5 mins'} • {item.category || 'Mindfulness'}
                      </p>
                      {item.rationale && (
                        <p className="text-[10.5px] text-slate-500 mt-1 line-clamp-2">
                          {item.rationale}
                        </p>
                      )}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors shrink-0 ml-2" />
                </div>
              </Link>
            ))
          ) : (
            <Link to="/exercises/breathing" className="group">
              <div className="p-4 rounded-2xl bg-white border border-slate-100 hover:border-teal-200 hover:shadow-xs transition-all flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-xl bg-purple-50 text-purple-700 border border-purple-100">
                    <Wind className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-slate-800 group-hover:text-teal-700 transition-colors">
                      Box Breathing Protocol
                    </h4>
                    <p className="text-[11px] text-slate-400">4–5 min vagal reset</p>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-300 group-hover:text-slate-600 transition-colors" />
              </div>
            </Link>
          )}
        </div>
      </Card>
    </div>
  );
}
