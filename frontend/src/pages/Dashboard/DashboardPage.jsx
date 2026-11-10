import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Flame,
  CheckCircle,
  ArrowRight,
  Smile
} from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { assessmentService } from '../../services/assessmentService';
import { analyticsService } from '../../services/analyticsService';
import WellnessScoreCard from '../../components/dashboard/WellnessScoreCard';
import SignalSummaryCard from '../../components/dashboard/SignalSummaryCard';
import QuickActionCard from '../../components/dashboard/QuickActionCard';
import RecentAssessmentsCard from '../../components/dashboard/RecentAssessmentsCard';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Modal from '../../components/common/Modal';
import Slider from '../../components/forms/Slider';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function DashboardPage() {
  const { currentUser } = useAuth();
  const [assessments, setAssessments] = useState([]);
  const [trends, setTrends] = useState([]);
  const [checkInModalOpen, setCheckInModalOpen] = useState(false);
  const [checkInScore, setCheckInScore] = useState(75);
  const [checkInLogged, setCheckInLogged] = useState(false);

  const loadDashboardData = () => {
    assessmentService.getHistory().then(setAssessments).catch(() => {});
    analyticsService.getWeeklyTrends().then(setTrends).catch(() => {});
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  const handleLogCheckIn = async () => {
    try {
      await assessmentService.submitAssessment({
        modality: 'text',
        calculatedScore: checkInScore,
        summary: `Quick autonomic baseline rating: ${checkInScore}/100 recorded via dashboard.`
      });
      setCheckInLogged(true);
      loadDashboardData();
      setTimeout(() => {
        setCheckInModalOpen(false);
        setCheckInLogged(false);
      }, 800);
    } catch (err) {
      console.error('[Dashboard] Error logging quick check-in:', err);
      setCheckInModalOpen(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Welcome Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-3xl border border-slate-100 shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              Welcome back, {currentUser.name}
            </h1>
            <Badge variant="healthy" size="sm">
              Calm Baseline
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-slate-500">
            Today is a good day to practice mindful pacing and listen to your body.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 text-xs font-semibold">
            <Flame className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{currentUser.currentStreakDays}-Day Streak</span>
          </div>

          <Button
            variant="primary"
            size="sm"
            icon={Smile}
            onClick={() => setCheckInModalOpen(true)}
          >
            Quick Check-In
          </Button>
        </div>
      </div>

      {/* Main Grid: Score & Streams */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <WellnessScoreCard score={currentUser.baselineCalmIndex} isSample={true} />
        <div className="lg:col-span-2">
          <SignalSummaryCard />
        </div>
      </div>

      {/* Mid Grid: Weekly Trend Chart & Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Trend Area Chart */}
        <Card className="lg:col-span-2 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-800">Weekly Serenity Curve</h3>
                <Badge variant="brand" size="sm">Real Trends</Badge>
              </div>
              <p className="text-xs text-slate-500 mt-0.5">
                Fluctuation of composite calm markers over 7 days
              </p>
            </div>
            <Link
              to="/analytics"
              className="text-xs font-semibold text-teal-700 hover:text-teal-800 flex items-center gap-1"
            >
              <span>Full Analytics</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="h-56 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trends} margin={{ top: 10, right: 10, left: -25, bottom: 0 }}>
                <defs>
                  <linearGradient id="calmGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#14b8a6" stopOpacity={0.3} />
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
                    fontSize: '12px',
                    boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)'
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="calmScore"
                  name="Calm Index"
                  stroke="#0d9488"
                  strokeWidth={2.5}
                  fillOpacity={1}
                  fill="url(#calmGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Quick Actions */}
        <QuickActionCard />
      </div>

      {/* Bottom Grid: Recent Assessments */}
      <RecentAssessmentsCard assessments={assessments} />

      {/* Daily Check-In Modal */}
      <Modal
        isOpen={checkInModalOpen}
        onClose={() => setCheckInModalOpen(false)}
        title="Momentary Calmness Check-In"
        subtitle="Notice where your autonomic tension sits right now"
      >
        {checkInLogged ? (
          <div className="py-6 text-center space-y-2">
            <CheckCircle className="w-10 h-10 text-emerald-600 mx-auto animate-bounce" />
            <h4 className="text-sm font-semibold text-slate-800">Check-In Noted</h4>
            <p className="text-xs text-slate-500">
              Your sample daily baseline was updated to {checkInScore}/100.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            <p className="text-xs text-slate-600 leading-relaxed">
              Without judging, slide to capture how settled or tense your nervous system feels right in this present instant.
            </p>

            <Slider
              label="Subjective Calm Score"
              value={checkInScore}
              onChange={(e) => setCheckInScore(Number(e.target.value))}
              min={20}
              max={100}
              leftLabel="Heavy Tension"
              rightLabel="Deep Serenity"
            />

            <div className="pt-2 flex justify-end gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCheckInModalOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleLogCheckIn}
              >
                Save Check-In (Demo)
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
