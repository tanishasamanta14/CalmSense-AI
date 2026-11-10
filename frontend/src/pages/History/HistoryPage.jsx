import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { assessmentService } from '../../services/assessmentService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingState from '../../components/common/LoadingState';
import { formatDate, getScoreLabel } from '../../utils/formatters';
import {
  PenTool,
  Mic,
  ArrowRight,
  Filter,
  Plus,
  Sparkles,
  Layers
} from 'lucide-react';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filterModality, setFilterModality] = useState('all');

  useEffect(() => {
    setIsLoading(true);
    assessmentService
      .getHistory()
      .then((data) => {
        setHistory(data);
      })
      .catch((err) => {
        console.error('[HistoryPage] Error loading history:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  const filteredItems = history.filter((item) => {
    if (filterModality === 'all') return true;
    if (filterModality === 'journal') {
      return (
        item.rawModality === 'text' ||
        item.modality.toLowerCase().includes('journal') ||
        item.modality.toLowerCase().includes('text')
      );
    }
    if (filterModality === 'vocal') {
      return (
        item.rawModality === 'voice' ||
        item.modality.toLowerCase().includes('vocal') ||
        item.modality.toLowerCase().includes('voice')
      );
    }
    return true;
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
            <Badge variant="brand" size="sm">
              {history.length} {history.length === 1 ? 'Record' : 'Records'}
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            A chronological timeline of your behavioral check-ins and self-reflection records.
          </p>
        </div>

        <Link to="/assessment">
          <Button
            variant="primary"
            size="sm"
            icon={Plus}
            className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
          >
            New Check-In
          </Button>
        </Link>
      </div>

      {/* Filter Chips */}
      <div className="flex items-center gap-2">
        <Filter className="w-4 h-4 text-slate-400" />
        <button
          onClick={() => setFilterModality('all')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
            filterModality === 'all'
              ? 'bg-[#7C5CFA] text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          All Modalities ({history.length})
        </button>
        <button
          onClick={() => setFilterModality('journal')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
            filterModality === 'journal'
              ? 'bg-[#7C5CFA] text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Journal & Text
        </button>
        <button
          onClick={() => setFilterModality('vocal')}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
            filterModality === 'vocal'
              ? 'bg-[#7C5CFA] text-white'
              : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
          }`}
        >
          Voice Dynamics
        </button>
      </div>

      {/* Loading State */}
      {isLoading ? (
        <LoadingState message="Loading your personal reflection records..." />
      ) : filteredItems.length === 0 ? (
        /* Empty State */
        <Card className="p-12 text-center space-y-4 border-dashed border-2 border-slate-200 bg-white">
          <div className="w-14 h-14 rounded-2xl bg-[#F0EBFF] text-[#7C5CFA] flex items-center justify-center mx-auto">
            <Sparkles className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              No Reflection Sessions Recorded Yet
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Your completed mindful journal entries and voice reflections will be safely stored and isolated under your account.
            </p>
          </div>
          <div className="pt-2">
            <Link to="/assessment">
              <Button
                variant="primary"
                size="sm"
                className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
              >
                Begin Your First Check-In
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        /* History Items List */
        <div className="space-y-3">
          {filteredItems.map((item) => {
            const scoreInfo = getScoreLabel(item.overallCalmScore);
            const isVoice = item.rawModality === 'voice';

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
                      <Badge variant="mint" size="sm">
                        {item.statusLevel}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400 mt-0.5">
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
                    <span
                      className={`inline-block text-[10px] px-2 py-0.5 rounded-full font-medium border mt-0.5 ${scoreInfo.color}`}
                    >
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
      )}
    </div>
  );
}
