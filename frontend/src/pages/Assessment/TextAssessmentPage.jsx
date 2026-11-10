import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { assessmentService } from '../../services/assessmentService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Notification from '../../components/common/Notification';
import { ArrowLeft, ArrowRight, Check } from 'lucide-react';

export default function TextAssessmentPage() {
  const navigate = useNavigate();
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState({
    q1: 'relaxed',
    q2: 'grounded',
    q3: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    assessmentService.getTextQuestions().then(setQuestions);
  }, []);

  const handleOptionChange = (questionId, value) => {
    setAnswers((prev) => ({ ...prev, [questionId]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!answers.q1 || !answers.q2) {
      setError('Please select an option for questions 1 and 2.');
      return;
    }
    setError('');
    setIsSubmitting(true);

    try {
      // Calculate a sample demo score based on answers
      const q1Score = answers.q1 === 'relaxed' ? 90 : answers.q1 === 'mild_shoulders' ? 70 : 45;
      const q2Score = answers.q2 === 'grounded' ? 90 : answers.q2 === 'brief_worry' ? 70 : 50;
      const calculatedScore = Math.round((q1Score + q2Score) / 2);

      const result = await assessmentService.submitAssessment({
        modality: 'text',
        calculatedScore,
        reflectionNotes: answers.q3?.trim() || null,
        summary: `Your self-reflection reflects an exploratory calmness index of ${calculatedScore}/100. Observations indicate conscious engagement with inward pacing.`
      });

      navigate(`/results/${result.id}`);
    } catch (err) {
      console.error('[TextAssessment] Error saving reflection:', err);
      setError(err.message || 'Unable to save reflection session. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Back button & Title */}
      <div className="flex items-center justify-between">
        <Link
          to="/assessment"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Assessment Choices</span>
        </Link>
        <Badge variant="brand" size="sm">Cloud Synced</Badge>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Mindful Journal & Text Reflection
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Tune inward and capture how your physical and mental energy feel right now.
        </p>
      </div>

      <Notification
        type="info"
        title="Non-Diagnostic Self-Reflection"
        message="This self-reflection is for personal contemplation only. Responses are processed locally in demo mode."
      />

      {error && (
        <Notification type="error" message={error} onClose={() => setError('')} />
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        {questions.map((q, idx) => (
          <Card key={q.id} className="space-y-4 p-6">
            <div className="flex items-start gap-3">
              <span className="w-6 h-6 rounded-full bg-teal-50 text-teal-800 text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5">
                {idx + 1}
              </span>
              <div className="flex-1">
                <h3 className="text-sm font-semibold text-slate-800 leading-snug">
                  {q.prompt}
                </h3>
              </div>
            </div>

            {q.type === 'textarea' ? (
              <textarea
                rows={4}
                value={answers[q.id] || ''}
                onChange={(e) => handleOptionChange(q.id, e.target.value)}
                placeholder={q.placeholder}
                className="w-full text-xs rounded-xl border border-slate-200 p-3 text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-600 bg-white"
              />
            ) : (
              <div className="space-y-2 pt-2">
                {q.options?.map((opt) => {
                  const isSelected = answers[q.id] === opt.value;
                  return (
                    <label
                      key={opt.value}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                        isSelected
                          ? 'border-teal-600 bg-teal-50/60 text-teal-950 font-medium shadow-2xs'
                          : 'border-slate-100 hover:border-slate-200 hover:bg-slate-50/70 text-slate-700'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name={q.id}
                          value={opt.value}
                          checked={isSelected}
                          onChange={() => handleOptionChange(q.id, opt.value)}
                          className="text-teal-600 focus:ring-teal-500"
                        />
                        <span>{opt.label}</span>
                      </div>
                      {isSelected && <Check className="w-4 h-4 text-teal-700 shrink-0" />}
                    </label>
                  );
                })}
              </div>
            )}
          </Card>
        ))}

        <div className="flex items-center justify-between pt-4">
          <Link to="/assessment">
            <Button variant="ghost" size="md">
              Cancel
            </Button>
          </Link>

          <Button
            type="submit"
            variant="primary"
            size="md"
            isLoading={isSubmitting}
            icon={ArrowRight}
            className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
          >
            Save & Generate Insights
          </Button>
        </div>
      </form>
    </div>
  );
}
