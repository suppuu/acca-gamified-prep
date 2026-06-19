import { useState } from 'react';

export default function OnboardingDashboard({ onComplete }) {
  const [paper, setPaper] = useState('FA');
  const [files, setFiles] = useState({});
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e, docType) => {
    setFiles({ ...files, [docType]: e.target.files[0] });
  };

  const handleStart = async () => {
    setLoading(true);
    // Simulate API calls to upload documents and register user paper
    setTimeout(() => {
      setLoading(false);
      onComplete({ paperCode: paper, type: getPaperType(paper) });
    }, 1500);
  };

  const getPaperType = (code) => {
    if (['BT', 'MA', 'FA'].includes(code)) return 'KNOWLEDGE';
    if (['LW', 'PM', 'TX', 'FR', 'AA', 'FM'].includes(code)) return 'SKILLS';
    return 'PROFESSIONAL';
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 text-white p-4">
      <div className="max-w-2xl w-full bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-700">
        <h1 className="text-3xl font-bold mb-2 text-blue-400">ACCA Gamified Prep</h1>
        <p className="text-gray-400 mb-8">Select your target paper and upload official materials.</p>
        
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-300 mb-2">Target Paper</label>
          <select 
            value={paper} 
            onChange={(e) => setPaper(e.target.value)}
            className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <optgroup label="Applied Knowledge">
              <option value="BT">Business and Technology (BT)</option>
              <option value="MA">Management Accounting (MA)</option>
              <option value="FA">Financial Accounting (FA)</option>
            </optgroup>
            <optgroup label="Applied Skills">
              <option value="LW">Corporate and Business Law (LW)</option>
              <option value="PM">Performance Management (PM)</option>
              <option value="TX">Taxation (TX)</option>
              <option value="FR">Financial Reporting (FR)</option>
              <option value="AA">Audit and Assurance (AA)</option>
              <option value="FM">Financial Management (FM)</option>
            </optgroup>
            <optgroup label="Strategic Professional">
              <option value="SBL">Strategic Business Leader (SBL)</option>
              <option value="SBR">Strategic Business Reporting (SBR)</option>
            </optgroup>
          </select>
        </div>

        <div className="space-y-4 mb-8">
          <h3 className="text-lg font-semibold text-gray-200 border-b border-gray-700 pb-2">Document Upload</h3>
          {['Syllabus', 'Study Text', 'Revision Kit', "Examiner's Reports"].map((docType) => (
            <div key={docType} className="flex items-center justify-between bg-gray-750 p-3 rounded-lg border border-gray-700">
              <span className="text-sm font-medium">{docType}</span>
              <input 
                type="file" 
                accept=".pdf,.docx,.txt"
                onChange={(e) => handleFileChange(e, docType)}
                className="text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500 file:text-white hover:file:bg-blue-600 transition"
              />
            </div>
          ))}
        </div>

        <button 
          onClick={handleStart}
          disabled={loading}
          className={`w-full py-4 rounded-lg font-bold text-lg transition-all ${
            loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 hover:shadow-lg shadow-blue-500/30'
          }`}
        >
          {loading ? 'Initializing Exam Engine...' : 'Start Learning Workspace'}
        </button>
      </div>
    </div>
  );
}
