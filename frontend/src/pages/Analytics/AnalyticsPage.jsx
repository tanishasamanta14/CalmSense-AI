import React, { useState, useEffect } from 'react';
import { analyticsService } from '../../services/analyticsService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Notification from '../../components/common/Notification';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Cell,
  Legend
} from 'recharts';

export default function AnalyticsPage() {
  const [trends, setTrends] = useState([]);
  const [distribution, setDistribution] = useState([]);
  const [summary, setSummary] = useState(null);

  useEffect(() => {
    analyticsService.getWeeklyTrends().then(setTrends);
    analyticsService.getSignalDistribution().then(setDistribution);
    analyticsService.getMonthlySummary().then(setSummary);
  }, []);

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <Badge variant="sample" size="sm">
            Longitudinal Exploration
          </Badge>
          <span className="text-xs text-slate-400">• Sample Metrics</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Personal Trends & Signal Analytics
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
          Visualizing your autonomic baseline, tension occurrences, and soothing exercise habits over time.
        </p>
      </div>

      <Notification
        type="demo"
        title="Demonstration Analytics"
        message="All charts and indicators below are populated with mock data to showcase the Phase 1 visual telemetry architecture."
      />

      {/* Aggregate KPI Cards */}
      {summary && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="p-4 space-y-2">
            <span className="text-[11px] font-semibold uppercase text-slate-400">
              Avg Calm Index
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{summary.averageCalmScore}</span>
              <span className="text-xs text-slate-400">/100</span>
            </div>
            <Badge variant="healthy" size="sm">Stable Trend</Badge>
          </Card>

          <Card className="p-4 space-y-2">
            <span className="text-[11px] font-semibold uppercase text-slate-400">
              Check-In Sessions
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{summary.sessionsCompleted}</span>
              <span className="text-xs text-slate-400">sessions</span>
            </div>
            <Badge variant="default" size="sm">This Month</Badge>
          </Card>

          <Card className="p-4 space-y-2">
            <span className="text-[11px] font-semibold uppercase text-slate-400">
              Somatic Breathing
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{summary.breathingMinutes}</span>
              <span className="text-xs text-slate-400">mins total</span>
            </div>
            <Badge variant="mint" size="sm">High Efficacy</Badge>
          </Card>

          <Card className="p-4 space-y-2">
            <span className="text-[11px] font-semibold uppercase text-slate-400">
              Consistency Streak
            </span>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-slate-900">{summary.consistencyStreak}</span>
              <span className="text-xs text-slate-400">days</span>
            </div>
            <Badge variant="warning" size="sm">Daily Habit</Badge>
          </Card>
        </div>
      )}

      {/* Multi-Signal Trend Chart */}
      <Card className="p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h3 className="text-sm font-semibold text-slate-800">
              7-Day Signal Stream Correlates
            </h3>
            <p className="text-xs text-slate-500">
              Comparing Composite Calmness, Somatic Ease, and Cognitive Clarity
            </p>
          </div>
          <Badge variant="sample" size="sm">Sample Telemetry</Badge>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={trends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
              <defs>
                <linearGradient id="calmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="somaticGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#8457dc" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#8457dc" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis domain={[50, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#ffffff',
                  borderColor: '#e2e8f0',
                  borderRadius: '0.75rem',
                  fontSize: '12px'
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '10px' }} />
              <Area
                type="monotone"
                dataKey="calmScore"
                name="Overall Calm Index"
                stroke="#0d9488"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#calmGrad)"
              />
              <Area
                type="monotone"
                dataKey="somaticEase"
                name="Somatic Ease"
                stroke="#7c3aed"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#somaticGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </Card>

      {/* Signal State Breakdown */}
      <Card className="p-6 space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-800">
            State Distribution Breakdown
          </h3>
          <p className="text-xs text-slate-500">
            Percentage share of daily check-ins by nervous system quadrant
          </p>
        </div>

        <div className="h-56 w-full pt-2">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={distribution} layout="vertical" margin={{ top: 5, right: 20, left: 40, bottom: 5 }}>
              <XAxis type="number" stroke="#94a3b8" fontSize={11} tickLine={false} unit="%" />
              <YAxis type="category" dataKey="name" stroke="#475569" fontSize={11} tickLine={false} width={130} />
              <Tooltip
                formatter={(val) => [`${val}%`, 'Share']}
                contentStyle={{ borderRadius: '0.75rem', fontSize: '12px' }}
              />
              <Bar dataKey="value" radius={[0, 8, 8, 0]}>
                {distribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </Card>
    </div>
  );
}
