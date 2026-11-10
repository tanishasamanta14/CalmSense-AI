import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { exerciseService } from '../../services/exerciseService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import Modal from '../../components/common/Modal';
import {
  Wind,
  Compass,
  ShieldCheck,
  Feather,
  Clock,
  ArrowRight,
  Sparkles,
  Check,
  Flame,
  CheckCircle2
} from 'lucide-react';

export default function ExercisesListPage() {
  const [exercises, setExercises] = useState([]);
  const [filter, setFilter] = useState('all');
  const [activeModalExercise, setActiveModalExercise] = useState(null);
  const [userStats, setUserStats] = useState(null);
  const [logSuccess, setLogSuccess] = useState('');
  const [isLogging, setIsLogging] = useState(false);

  const loadStats = () => {
    exerciseService.getUserExerciseStats().then(setUserStats).catch(() => {});
  };

  useEffect(() => {
    exerciseService.getExercises(filter).then(setExercises);
    loadStats();
  }, [filter]);

  const categories = [
    { id: 'all', label: 'All Protocols' },
    { id: 'breathing', label: 'Breathing' },
    { id: 'mindfulness', label: 'Mindfulness' },
    { id: 'somatic', label: 'Somatic Release' },
    { id: 'cognitive', label: 'Cognitive Defusion' },
  ];

  const getExerciseIcon = (iconName) => {
    switch (iconName) {
      case 'Compass': return Compass;
      case 'ShieldCheck': return ShieldCheck;
      case 'Feather': return Feather;
      default: return Wind;
    }
  };

  const handleLogModalExercise = async (ex) => {
    setIsLogging(true);
    try {
      const durationMins = parseInt(ex.duration) || 3;
      await exerciseService.logCompletedExercise({
        exerciseId: ex.id,
        exerciseTitle: ex.title,
        category: ex.category,
        durationSeconds: durationMins * 60,
        cyclesCompleted: 1,
      });
      loadStats();
      setLogSuccess(`Logged "${ex.title}" to your personal wellness history.`);
      setActiveModalExercise(null);
      setTimeout(() => setLogSuccess(''), 3500);
    } catch (err) {
      console.error('[ExercisesListPage] Log error:', err);
    } finally {
      setIsLogging(false);
    }
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="mint" size="sm">
              Self-Regulation Library
            </Badge>
            <span className="text-xs text-slate-400">• Non-Clinical Wellness</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Grounding & Somatic Interventions
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Gentle, evidence-informed protocols designed to soothe elevated tension signals and restore autonomic balance.
          </p>
        </div>

        {/* User Practice Stats Summary */}
        {userStats && userStats.totalSessions > 0 && (
          <div className="flex items-center gap-3 bg-white p-3 rounded-2xl border border-slate-100 shadow-xs">
            <div className="text-right">
              <span className="block text-xs font-bold text-slate-900">
                {userStats.totalSessions} {userStats.totalSessions === 1 ? 'Session' : 'Sessions'} Logged
              </span>
              <span className="block text-[11px] text-teal-700 font-medium">
                {userStats.totalMinutes} total minutes
              </span>
            </div>
            <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4" />
            </div>
          </div>
        )}
      </div>

      {logSuccess && (
        <Notification
          type="success"
          title="Session Recorded"
          message={logSuccess}
          onClose={() => setLogSuccess('')}
        />
      )}

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
              filter === cat.id
                ? 'bg-[#7C5CFA] text-white shadow-xs'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Exercise Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {exercises.map((ex) => {
          const Icon = getExerciseIcon(ex.icon);
          const isInteractive = ex.id === 'box-breathing';

          return (
            <Card
              key={ex.id}
              hoverEffect
              className="p-6 flex flex-col justify-between border-slate-100 space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="p-3 rounded-2xl bg-teal-50 text-teal-700 border border-teal-100/60">
                    <Icon className="w-5 h-5" />
                  </div>
                  <Badge variant="default" size="sm">
                    {ex.category}
                  </Badge>
                </div>

                <div>
                  <h3 className="text-base font-bold text-slate-900 leading-snug">
                    {ex.title}
                  </h3>
                  <p className="text-xs text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                    {ex.description}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="flex items-center gap-4 text-xs text-slate-400">
                  <div className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{ex.duration}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-teal-600" />
                    <span>{ex.intensity}</span>
                  </div>
                </div>

                {isInteractive ? (
                  <Link to="/exercises/breathing" className="block w-full">
                    <Button
                      variant="primary"
                      size="sm"
                      icon={ArrowRight}
                      className="w-full bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
                    >
                      Start Interactive Session
                    </Button>
                  </Link>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => setActiveModalExercise(ex)}
                  >
                    View Protocol Guide
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>

      {/* Exercise Detail Modal */}
      {activeModalExercise && (
        <Modal
          isOpen={!!activeModalExercise}
          onClose={() => setActiveModalExercise(null)}
          title={activeModalExercise.title}
          subtitle={`${activeModalExercise.duration} • ${activeModalExercise.category} protocol`}
        >
          <div className="space-y-4 text-xs text-slate-600 leading-relaxed">
            <p>{activeModalExercise.description}</p>
            <div className="p-4 rounded-xl bg-purple-50/60 border border-purple-100 space-y-2">
              <h5 className="font-semibold text-purple-950 uppercase tracking-wider text-[11px]">
                Protocol Steps (Self-Paced)
              </h5>
              <ol className="list-decimal list-inside space-y-1.5 text-slate-700">
                <li>Find a stable posture with feet flat on the floor.</li>
                <li>Notice 5 physical things you can see right now.</li>
                <li>Acknowledge 4 things you can touch or feel.</li>
                <li>Tune in to 3 gentle sounds in your space.</li>
                <li>Take a slow, easeful breath through the abdomen.</li>
              </ol>
            </div>
            <div className="flex justify-between items-center pt-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setActiveModalExercise(null)}
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                isLoading={isLogging}
                onClick={() => handleLogModalExercise(activeModalExercise)}
                className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
              >
                Log Completed Practice
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
