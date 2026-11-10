import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { analyticsService } from '../../services/analyticsService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import LoadingState from '../../components/common/LoadingState';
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
import {
  BarChart3,
  Sparkles,
  TrendingUp,
  Activity,
  Wind,
  Plus
} from 'lucide-react';

export default function AnalyticsPage() {
  const [trends, setTrends] = useState([]);
  const [distribution, setDistribution] = useState([]);
  const [summary, setSummary] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    Promise.all([
      analyticsService.getWeeklyTrends(),
      analyticsService.getSignalDistribution(),
      analyticsService.getMonthlySummary(),
    ])
      .then(([trendData, distData, summaryData]) => {
        setTrends(trendData);
        setDistribution(distData);
        setSummary(summaryData);
      })
      .catch((err) => {
        console.error('[AnalyticsPage] Error fetching analytics:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  }, []);

  if (isLoading) {
    return <LoadingState message="Aggregating your real autonomic calm metrics..." />;
  }

  const hasRealData = summary?.hasData || trends.length > 0;

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <Badge variant="brand" size="sm">
              Longitudinal Metrics
            </Badge>
            <span className="text-xs text-slate-400">• Real Account Telemetry</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Personal Trends & Signal Analytics
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1 max-w-2xl">
            Visualizing your autonomic baseline, tension occurrences, and soothing exercise habits over time.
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

      {/* Aggregate KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-4 space-y-2">
          <span className="text-[11px] font-semibold uppercase text-slate-400">
            Avg Calm Index
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {summary?.averageCalmScore || '—'}
            </span>
            {summary?.averageCalmScore > 0 && <span className="text-xs text-slate-400">/100</span>}
          </div>
          <Badge variant={summary?.averageCalmScore >= 70 ? 'healthy' : 'warning'} size="sm">
            {summary?.averageCalmScore >= 70 ? 'Steady Balance' : summary?.averageCalmScore > 0 ? 'Reflective' : 'No Data Yet'}
          </Badge>
        </Card>

        <Card className="p-4 space-y-2">
          <span className="text-[11px] font-semibold uppercase text-slate-400">
            Check-In Sessions
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {summary?.sessionsCompleted ?? 0}
            </span>
            <span className="text-xs text-slate-400">sessions</span>
          </div>
          <Badge variant="default" size="sm">All Time</Badge>
        </Card>

        <Card className="p-4 space-y-2">
          <span className="text-[11px] font-semibold uppercase text-slate-400">
            Somatic Practice
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {summary?.breathingMinutes ?? 0}
            </span>
            <span className="text-xs text-slate-400">mins logged</span>
          </div>
          <Badge variant="mint" size="sm">Vagal Regulation</Badge>
        </Card>

        <Card className="p-4 space-y-2">
          <span className="text-[11px] font-semibold uppercase text-slate-400">
            Consistency Streak
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-bold text-slate-900">
              {summary?.consistencyStreak ?? 0}
            </span>
            <span className="text-xs text-slate-400">days</span>
          </div>
          <Badge variant="warning" size="sm">Daily Habit</Badge>
        </Card>
      </div>

      {!hasRealData ? (
        /* Empty State for New Users */
        <Card className="p-12 text-center space-y-4 border-dashed border-2 border-slate-200 bg-white">
          <div className="w-14 h-14 rounded-2xl bg-[#F0EBFF] text-[#7C5CFA] flex items-center justify-center mx-auto">
            <BarChart3 className="w-7 h-7" />
          </div>
          <div className="space-y-1">
            <h3 className="text-sm font-bold text-slate-900">
              No Analytics Telemetry Yet
            </h3>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              Complete your first self-reflection check-in or breathing exercise to begin charting your real autonomic calm trends.
            </p>
          </div>
          <div className="flex items-center justify-center gap-3 pt-2">
            <Link to="/assessment">
              <Button
                variant="primary"
                size="sm"
                className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
              >
                Start First Check-In
              </Button>
            </Link>
            <Link to="/exercises/breathing">
              <Button variant="outline" size="sm">
                Box Breathing
              </Button>
            </Link>
          </div>
        </Card>
      ) : (
        /* Real Data Charts */
        <>
          {/* Multi-Signal Trend Chart */}
          <Card className="p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  Recent Signal Stream Correlates
                </h3>
                <p className="text-xs text-slate-500">
                  Comparing Composite Calmness and Somatic Pacing over recorded check-ins
                </p>
              </div>
              <Badge variant="brand" size="sm">Real User Data</Badge>
            </div>

            {trends.length === 0 ? (
              <div className="py-10 text-center text-xs text-slate-400">
                Log multiple check-ins over consecutive days to visualize longitudinal trend curves.
              </div>
            ) : (
              <div className="h-64 w-full pt-4">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={trends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                    <defs>
                      <linearGradient id="calmGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#7C5CFA" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#7C5CFA" stopOpacity={0.0} />
                      </linearGradient>
                      <linearGradient id="somaticGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.25} />
                        <stop offset="95%" stopColor="#14b8a6" stopOpacity={0.0} />
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} tickLine={false} />
                    <YAxis domain={[40, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} />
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
                      stroke="#7C5CFA"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#calmGrad)"
                    />
                    <Area
                      type="monotone"
                      dataKey="somaticEase"
                      name="Somatic Ease"
                      stroke="#0d9488"
                      strokeWidth={2}
                      fillOpacity={1}
                      fill="url(#somaticGrad)"
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            )}
          </Card>

          {/* Signal State Breakdown */}
          {distribution.length > 0 && (
            <Card className="p-6 space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-slate-800">
                  State Distribution Breakdown
                </h3>
                <p className="text-xs text-slate-500">
                  Percentage share of check-ins by nervous system quadrant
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
          )}
        </>
      )}
    </div>
  );
}
