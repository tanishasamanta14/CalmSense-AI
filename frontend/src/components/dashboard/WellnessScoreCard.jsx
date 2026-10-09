import React from 'react';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { Sparkles, Info } from 'lucide-react';
import { getScoreLabel } from '../../utils/formatters';

export default function WellnessScoreCard({ score = 78, isSample = true }) {
  const statusInfo = getScoreLabel(score);

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-white via-teal-50/20 to-purple-50/30 border-teal-100/80">
      <div className="flex items-start justify-between mb-4">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-sm font-semibold text-slate-800">Overall Calm Index</h3>
            {isSample && (
              <Badge variant="sample" size="sm">
                Sample Data
              </Badge>
            )}
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Composite exploratory wellness marker
          </p>
        </div>

        <div className="p-2 rounded-xl bg-teal-50 text-teal-700 border border-teal-100">
          <Sparkles className="w-4 h-4" />
        </div>
      </div>

      <div className="flex items-baseline gap-3 my-3">
        <span className="text-4xl sm:text-5xl font-extrabold tracking-tight text-slate-900">
          {score}
        </span>
        <span className="text-sm text-slate-400 font-medium">/ 100</span>
        <span className={`text-xs px-2.5 py-1 rounded-full font-medium border ${statusInfo.color}`}>
          {statusInfo.label}
        </span>
      </div>

      {/* Visual progress bar */}
      <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-3">
        <div
          className="bg-gradient-to-r from-teal-500 to-purple-500 h-full rounded-full transition-all duration-700 ease-out"
          style={{ width: `${score}%` }}
        />
      </div>

      <div className="flex items-center gap-1.5 text-[11px] text-slate-400">
        <Info className="w-3.5 h-3.5 shrink-0" />
        <span>Exploratory indicator for self-reflection, not a psychiatric diagnosis.</span>
      </div>
    </Card>
  );
}
