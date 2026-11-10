import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import Badge from '../common/Badge';
import Button from '../common/Button';
import { formatDate, getScoreLabel } from '../../utils/formatters';
import { ChevronRight, ArrowUpRight, Sparkles, Plus } from 'lucide-react';

export default function RecentAssessmentsCard({ assessments = [] }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Recent Reflections</h3>
          <p className="text-xs text-slate-500">Your personal check-in history</p>
        </div>
        <Link
          to="/history"
          className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
        >
          <span>View All</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      {assessments.length === 0 ? (
        <div className="py-6 text-center space-y-3">
          <div className="w-10 h-10 rounded-full bg-teal-50 text-teal-600 flex items-center justify-center mx-auto">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <p className="text-xs font-semibold text-slate-700">No reflections recorded yet</p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Take a quiet moment to rate your autonomic calmness today.
            </p>
          </div>
          <Link to="/assessment" className="inline-block pt-1">
            <Button variant="outline" size="sm" icon={Plus}>
              Start Check-In
            </Button>
          </Link>
        </div>
      ) : (
        <div className="divide-y divide-slate-100">
          {assessments.slice(0, 3).map((item) => {
            const status = getScoreLabel(item.overallCalmScore);
            return (
              <div
                key={item.id}
                className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-xs font-semibold text-slate-800">{item.modality}</h4>
                    <Badge variant="mint" size="sm">
                      {item.statusLevel}
                    </Badge>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-0.5">{formatDate(item.date)}</p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full font-medium border ${status.color}`}
                  >
                    Score: {item.overallCalmScore}
                  </span>
                  <Link
                    to={`/results/${item.id}`}
                    className="p-1 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
