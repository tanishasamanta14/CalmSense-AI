import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { assessmentService } from '../../services/assessmentService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import { formatDate, getScoreLabel } from '../../utils/formatters';
import {
  PenTool,
  Mic,
  ArrowRight,
  Filter,
  Plus
} from 'lucide-react';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [filterModality, setFilterModality] = useState('all');

  useEffect(() => {
    assessmentService.getHistory().then(setHistory);
  }, []);

  const filteredItems = history.filter((item) => {
    if (filterModality === 'all') return true;
    return item.modality.toLowerCase().includes(filterModality.toLowerCase());
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              Assessment & Reflection History
            </h1>
            <Badge variant="sample" size="sm">Sample Records</Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            A chronological timeline of your behavioral check-ins and calming reflections.
          </p>
        </div>

        <Link to="/assessment">
          <Button variant="primary" size="sm" icon={Plus}>
            New Check-In
          </Button>
        </Link>
      </div>

      <Notification
        type="info"
        title="Sample Session Data"
        message="Historical sessions below demonstrate Phase 1 prototype storage and presentation. No records are sent to external databases."
      />

      {/* Filter Chips */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-slate-400" />
        <button
          onClick={() => setFilterModality('all')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            filterModality === 'all'
              ? 'bg-teal-700 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Modalities
        </button>
        <button
          onClick={() => setFilterModality('journal')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            filterModality === 'journal'
              ? 'bg-teal-700 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Journal & Text
        </button>
        <button
          onClick={() => setFilterModality('vocal')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
            filterModality === 'vocal'
              ? 'bg-teal-700 text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Voice Dynamics
        </button>
      </div>

      {/* History Items List */}
      <div className="space-y-3">
        {filteredItems.map((item) => {
          const scoreInfo = getScoreLabel(item.overallCalmScore);
          const isVoice = item.modality.toLowerCase().includes('vocal');

          return (
            <Card
              key={item.id}
              hoverEffect
              className="p-5 border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-teal-50 text-teal-700 border border-teal-100 shrink-0">
                  {isVoice ? <Mic className="w-5 h-5" /> : <PenTool className="w-5 h-5" />}
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {item.modality}
                    </h3>
                    <Badge variant="sample" size="sm">Demo ID: {item.id}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {formatDate(item.date)}
                  </p>
                  <p className="text-xs text-slate-600 mt-2 line-clamp-1 max-w-xl">
                    "{item.summary}"
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0 pt-3 sm:pt-0 border-t sm:border-0 border-slate-100">
                <div className="text-left sm:text-right">
                  <div className="text-xs font-bold text-slate-900">
                    Score: {item.overallCalmScore}/100
                  </div>
                  <span className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-medium border mt-0.5 ${scoreInfo.color}`}>
                    {scoreInfo.label}
                  </span>
                </div>

                <Link to={`/results/${item.id}`}>
                  <Button variant="outline" size="sm" icon={ArrowRight}>
                    View Summary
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
