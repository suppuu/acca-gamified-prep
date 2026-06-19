import { useState } from 'react';
import ReviewPanel from './ReviewPanel';

export default function ExamWorkspace({ sessionData, onExit }) {
  const [level, setLevel] = useState(1);
  const [xp, setXp] = useState(0);
  const [activeTab, setActiveTab] = useState('editor'); // 'editor' or 'spreadsheet'
  const [answer, setAnswer] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Mock Question based on Level
  const question = sessionData.type === 'KNOWLEDGE' ? {
    text: "Which of the following is a qualitative characteristic of financial information?",
    options: ["Relevance", "Timeliness", "Understandability", "Comparability"],
    type: 'MCQ'
  } : {
    text: "Exhibit 1: The company has recently faced liquidity issues...\n\nRequirement: Evaluate the ethical implications for the auditor. (10 marks)",
    type: 'ConstructedResponse'
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    // Simulate AI grading
    setTimeout(() => {
      setIsSubmitting(false);
      setFeedback({
        isCorrect: true,
        xpAwarded: 50,
        technicalBreakdown: "You correctly identified ISA 200 requirements.",
        examinersWarning: "Many students fail to apply the ethical threat to the specific scenario. Always link back to the exhibit."
      });
      setXp(xp + 50);
      setLevel(level + 1);
    }, 2000);
  };

  return (
    <div className="h-screen flex flex-col bg-gray-900 text-white font-sans overflow-hidden">
      {/* Header */}
      <header className="flex justify-between items-center p-4 bg-gray-800 border-b border-gray-700 shadow-md z-10">
        <div className="flex items-center gap-4">
          <span className="font-bold text-xl text-blue-400">ACCA Gamified Prep</span>
          <span className="px-3 py-1 bg-gray-700 rounded-full text-sm">{sessionData.paperCode} - Level {level}</span>
          <span className="text-yellow-400 font-bold text-sm bg-yellow-400/10 px-3 py-1 rounded-full">XP: {xp}</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-red-400 font-mono text-xl tabular-nums bg-gray-900 px-4 py-2 rounded-lg border border-gray-700">
            02:15:00
          </div>
          <button onClick={onExit} className="text-gray-400 hover:text-white px-3 py-1 bg-gray-700 rounded">Exit</button>
        </div>
      </header>

      {/* Main Workspace */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left Pane - Question / Exhibit */}
        <div className="w-1/2 p-6 overflow-y-auto border-r border-gray-700 bg-gray-800/50">
          <h2 className="text-2xl font-bold mb-6 text-gray-100">Question Exhibit</h2>
          <div className="prose prose-invert max-w-none">
            <p className="whitespace-pre-wrap leading-relaxed text-gray-300 text-lg">
              {question.text}
            </p>
          </div>
          
          {question.type === 'MCQ' && (
            <div className="mt-8 space-y-3">
              {question.options.map((opt, i) => (
                <button 
                  key={i}
                  className="w-full text-left p-4 rounded-lg border border-gray-600 hover:border-blue-500 hover:bg-blue-500/10 transition-colors"
                >
                  {opt}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Pane - Tools */}
        <div className="w-1/2 flex flex-col bg-gray-900">
          <div className="flex border-b border-gray-700">
            <button 
              className={`flex-1 py-3 font-semibold text-sm tracking-wider uppercase transition-colors ${activeTab === 'editor' ? 'bg-gray-800 text-blue-400 border-t-2 border-blue-500' : 'text-gray-500 hover:text-gray-300'}`}
              onClick={() => setActiveTab('editor')}
            >
              Rich Text Editor
            </button>
            <button 
              className={`flex-1 py-3 font-semibold text-sm tracking-wider uppercase transition-colors ${activeTab === 'spreadsheet' ? 'bg-gray-800 text-green-400 border-t-2 border-green-500' : 'text-gray-500 hover:text-gray-300'}`}
              onClick={() => setActiveTab('spreadsheet')}
            >
              Spreadsheet Grid
            </button>
          </div>
          
          <div className="flex-1 overflow-hidden relative p-4">
            {activeTab === 'editor' ? (
              <textarea 
                value={answer}
                onChange={(e) => setAnswer(e.target.value)}
                className="w-full h-full bg-gray-800 text-gray-100 border border-gray-700 rounded-lg p-4 resize-none outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm leading-relaxed"
                placeholder="Type your narrative answer here (Markdown supported)..."
              />
            ) : (
              <div className="w-full h-full bg-gray-800 border border-gray-700 rounded-lg flex items-center justify-center text-gray-500">
                <p>Interactive Spreadsheet Grid (Coming Soon)</p>
              </div>
            )}
            
            {/* Action Bar */}
            <div className="absolute bottom-6 right-6 flex gap-4">
              <button 
                className="w-12 h-12 bg-gray-700 rounded-full flex items-center justify-center shadow-lg hover:bg-gray-600 transition"
                title="Calculator"
              >
                🧮
              </button>
              <button 
                onClick={handleSubmit}
                disabled={isSubmitting}
                className={`px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all ${
                  isSubmitting ? 'bg-gray-600 text-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-blue-500/30'
                }`}
              >
                {isSubmitting ? 'AI Evaluating...' : 'Submit Answer'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {feedback && (
        <ReviewPanel feedback={feedback} onClose={() => setFeedback(null)} />
      )}
    </div>
  );
}
