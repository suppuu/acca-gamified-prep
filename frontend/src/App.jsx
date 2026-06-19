import { useState } from 'react';
import OnboardingDashboard from './components/OnboardingDashboard';
import ExamWorkspace from './components/ExamWorkspace';

function App() {
  const [sessionData, setSessionData] = useState(null);

  const handleOnboardingComplete = (data) => {
    setSessionData(data);
  };

  const handleExit = () => {
    setSessionData(null);
  };

  return (
    <>
      {!sessionData ? (
        <OnboardingDashboard onComplete={handleOnboardingComplete} />
      ) : (
        <ExamWorkspace sessionData={sessionData} onExit={handleExit} />
      )}
    </>
  );
}

export default App;
