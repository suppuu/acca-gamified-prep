export default function ReviewPanel({ feedback, onClose }) {
  if (!feedback) return null;

  return (
    <div className="absolute inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-800 rounded-xl shadow-2xl max-w-3xl w-full border border-gray-700 overflow-hidden flex flex-col">
        {/* Header */}
        <div className={`p-6 border-b border-gray-700 flex justify-between items-center ${feedback.isCorrect ? 'bg-green-900/30' : 'bg-red-900/30'}`}>
          <div className="flex items-center gap-4">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-2xl ${feedback.isCorrect ? 'bg-green-500 text-green-900' : 'bg-red-500 text-red-900'}`}>
              {feedback.isCorrect ? '✓' : '✗'}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white">{feedback.isCorrect ? 'Excellent Answer' : 'Needs Improvement'}</h2>
              <p className="text-sm font-medium text-yellow-400">+{feedback.xpAwarded} XP Awarded</p>
            </div>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition">
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="p-8 space-y-8 overflow-y-auto max-h-[70vh]">
          {/* Technical Breakdown */}
          <div className="bg-gray-900 rounded-lg border border-gray-700 p-6">
            <h3 className="text-lg font-bold text-blue-400 flex items-center gap-2 mb-4">
              <span>📘</span> Technical Answer Breakdown
            </h3>
            <p className="text-gray-300 leading-relaxed text-sm">
              {feedback.technicalBreakdown}
            </p>
          </div>

          {/* Examiner's Warning */}
          <div className="bg-red-900/20 rounded-lg border border-red-900/50 p-6">
            <h3 className="text-lg font-bold text-red-400 flex items-center gap-2 mb-4">
              <span>⚠️</span> Examiner&apos;s Warning
            </h3>
            <p className="text-red-200 leading-relaxed text-sm">
              {feedback.examinersWarning}
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-700 bg-gray-900/50 flex justify-end">
          <button 
            onClick={onClose}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg transition"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
}
