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
  Check
} from 'lucide-react';

export default function ExercisesListPage() {
  const [exercises, setExercises] = useState([]);
  const [filter, setFilter] = useState('all');
  const [activeModalExercise, setActiveModalExercise] = useState(null);

  useEffect(() => {
    exerciseService.getExercises(filter).then(setExercises);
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

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Header */}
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

      {/* Filter Tabs */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
              filter === cat.id
                ? 'bg-teal-700 text-white shadow-2xs'
                : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Exercises Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {exercises.map((ex) => {
          const IconComponent = getExerciseIcon(ex.icon);
          const isBreathing = ex.id === 'box-breathing';

          return (
            <Card
              key={ex.id}
              hoverEffect
              className="p-6 border-slate-100 flex flex-col justify-between space-y-4"
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="p-3 rounded-2xl bg-teal-50 text-teal-700 border border-teal-100">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="sample" size="sm">{ex.intensity}</Badge>
                    <Badge variant="healthy" size="sm">{ex.tag}</Badge>
                  </div>
                </div>

                <h3 className="text-base font-semibold text-slate-900 mb-1">
                  {ex.title}
                </h3>

                <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-3">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{ex.duration}</span>
                  <span>•</span>
                  <span>{ex.category}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed">
                  {ex.description}
                </p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                {isBreathing ? (
                  <Link to="/exercises/breathing" className="block">
                    <Button variant="primary" size="sm" className="w-full" icon={ArrowRight}>
                      Start Interactive Box Breathing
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
            <div className="flex justify-end pt-2">
              <Button
                variant="primary"
                size="sm"
                onClick={() => setActiveModalExercise(null)}
              >
                Mark Completed (Demo)
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
