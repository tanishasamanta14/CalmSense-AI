import React from 'react';
import { Link } from 'react-router-dom';
import Card from '../common/Card';
import Badge from '../common/Badge';
import { formatDate, getScoreLabel } from '../../utils/formatters';
import { ChevronRight, ArrowUpRight } from 'lucide-react';

export default function RecentAssessmentsCard({ assessments = [] }) {
  return (
    <Card className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">Recent Reflections</h3>
          <p className="text-xs text-slate-500">Historical check-in records</p>
        </div>
        <Link
          to="/history"
          className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
        >
          <span>View All</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="divide-y divide-slate-100">
        {assessments.slice(0, 3).map((item) => {
          const status = getScoreLabel(item.overallCalmScore);
          return (
            <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-semibold text-slate-800">{item.modality}</h4>
                  <Badge variant="sample" size="sm">Sample</Badge>
                </div>
                <p className="text-[11px] text-slate-400 mt-0.5">{formatDate(item.date)}</p>
              </div>

              <div className="flex items-center gap-3">
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium border ${status.color}`}>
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
    </Card>
  );
}
