import { useState } from "react";
import {
  TrendingUp,
  Award,
  Target,
  CalendarDays,
  Eye,
  Star,
} from "lucide-react";

function MyPerformance() {
  const [selectedEvaluation, setSelectedEvaluation] = useState(null);

  const evaluations = [
    {
      id: 1,
      period: "January – June 2026",
      date: "June 30, 2026",
      rating: 4.5,
      equivalent: "Very Satisfactory",
      status: "Completed",
      strengths: "Good teamwork, communication, and task completion.",
      improvements: "Continue improving time management and documentation.",
      remarks: "Consistently performs assigned duties effectively.",
    },
    {
      id: 2,
      period: "July – December 2025",
      date: "December 20, 2025",
      rating: 4.2,
      equivalent: "Very Satisfactory",
      status: "Completed",
      strengths: "Reliable, cooperative, and attentive to responsibilities.",
      improvements: "Improve initiative in handling challenging tasks.",
      remarks: "Demonstrates good work performance and professionalism.",
    },
    {
      id: 3,
      period: "January – June 2025",
      date: "June 28, 2025",
      rating: 3.8,
      equivalent: "Very Satisfactory",
      status: "Completed",
      strengths: "Completes assigned tasks and follows instructions.",
      improvements: "Improve consistency and work efficiency.",
      remarks: "Shows potential for continued professional development.",
    },
  ];

  const latest = evaluations[0];

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return "text-green-600";
    if (rating >= 3.5) return "text-blue-600";
    return "text-amber-600";
  };

  return (
    <div className="space-y-7">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Performance</h1>
        <p className="mt-1 text-sm text-slate-500">
          View your performance evaluations, ratings, and feedback.
        </p>
      </div>

      {/* Latest Performance */}
      <div className="rounded-xl bg-gradient-to-r from-blue-700 to-blue-500 p-6 text-white shadow-sm">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-medium text-blue-100">
              Latest Performance Evaluation
            </p>
            <h2 className="mt-2 text-2xl font-bold">{latest.period}</h2>
            <p className="mt-2 text-sm text-blue-100">
              Evaluated on {latest.date}
            </p>
            <span className="mt-4 inline-block rounded-full bg-white/20 px-3 py-1 text-xs font-semibold">
              {latest.equivalent}
            </span>
          </div>

          <div className="rounded-xl bg-white/15 p-5 text-center">
            <p className="text-sm text-blue-100">Overall Rating</p>
            <p className="mt-1 text-5xl font-bold">{latest.rating}</p>
            <div className="mt-2 flex justify-center gap-1">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  size={17}
                  fill={
                    star <= Math.round(latest.rating) ? "currentColor" : "none"
                  }
                  className="text-yellow-300"
                />
              ))}
            </div>
            <p className="mt-1 text-xs text-blue-100">Out of 5.00</p>
          </div>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Average Rating</p>
            <TrendingUp size={22} className="text-blue-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {(
              evaluations.reduce((sum, item) => sum + item.rating, 0) /
              evaluations.length
            ).toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-slate-500">Across all evaluations</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              Completed Evaluations
            </p>
            <Award size={22} className="text-green-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {evaluations.length}
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Available evaluation records
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">Latest Rating</p>
            <Target size={22} className="text-purple-600" />
          </div>
          <p className="mt-3 text-3xl font-bold text-slate-800">
            {latest.rating}/5
          </p>
          <p className="mt-1 text-xs text-slate-500">{latest.equivalent}</p>
        </div>
      </div>

      {/* Evaluation History */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 p-6">
          <h2 className="text-lg font-semibold text-slate-800">
            Performance History
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Your previous performance evaluation records.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500">
              <tr>
                <th className="px-6 py-4 font-semibold">Evaluation Period</th>
                <th className="px-6 py-4 font-semibold">Evaluation Date</th>
                <th className="px-6 py-4 font-semibold">Rating</th>
                <th className="px-6 py-4 font-semibold">Description</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 text-center font-semibold">Action</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100">
              {evaluations.map((evaluation) => (
                <tr key={evaluation.id} className="hover:bg-slate-50">
                  <td className="whitespace-nowrap px-6 py-4 font-medium text-slate-800">
                    {evaluation.period}
                  </td>
                  <td className="whitespace-nowrap px-6 py-4 text-slate-600">
                    {evaluation.date}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`font-bold ${getRatingColor(evaluation.rating)}`}
                    >
                      {evaluation.rating}/5.00
                    </span>
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    {evaluation.equivalent}
                  </td>
                  <td className="px-6 py-4">
                    <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                      {evaluation.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button
                      onClick={() => setSelectedEvaluation(evaluation)}
                      className="rounded-lg p-2 text-blue-600 transition hover:bg-blue-50"
                      title="View evaluation"
                    >
                      <Eye size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Evaluation Details Modal */}
      {selectedEvaluation && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4">
          <div className="w-full max-w-lg rounded-xl bg-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-200 p-6">
              <div>
                <h2 className="text-lg font-semibold text-slate-800">
                  Evaluation Details
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedEvaluation.period}
                </p>
              </div>
              <button
                onClick={() => setSelectedEvaluation(null)}
                className="text-2xl text-slate-400 hover:text-slate-700"
              >
                &times;
              </button>
            </div>

            <div className="space-y-5 p-6">
              <div className="rounded-lg bg-blue-50 p-4 text-center">
                <p className="text-sm text-slate-500">Overall Rating</p>
                <p
                  className={`mt-1 text-4xl font-bold ${getRatingColor(selectedEvaluation.rating)}`}
                >
                  {selectedEvaluation.rating}/5.00
                </p>
                <p className="mt-1 text-sm font-medium text-slate-700">
                  {selectedEvaluation.equivalent}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Strengths
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedEvaluation.strengths}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Areas for Improvement
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedEvaluation.improvements}
                </p>
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-700">
                  Evaluator's Remarks
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {selectedEvaluation.remarks}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <CalendarDays size={15} />
                Evaluated on {selectedEvaluation.date}
              </div>
            </div>

            <div className="flex justify-end border-t border-slate-200 p-6">
              <button
                onClick={() => setSelectedEvaluation(null)}
                className="rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default MyPerformance;
