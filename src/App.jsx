import { useState, useEffect, useCallback } from 'react';
import HomeScreen from './screens/HomeScreen';
import QuizScreen from './screens/QuizScreen';
import ResultsScreen from './screens/ResultsScreen';
import HowToPlay from './components/quiz/HowToPlay';
import { getDailyMission } from './utils/mission';
import { todayKey, yesterdayKey } from './utils/dates';
import { getLevel } from './utils/levels';
import {
  loadStreak, saveStreak,
  loadPlayed, savePlayed,
  loadAgentName, saveAgentName,
  loadHistory, saveHistory,
} from './utils/storage';
import {
  trackMissionStarted, trackDetect, trackFix,
  trackMissionCompleted, trackHowToOpened,
} from './utils/analytics';

export default function App() {
  // Navigation
  const [screen, setScreen] = useState('home'); // 'home' | 'quiz' | 'results'
  const [showHowTo, setShowHowTo] = useState(false);

  // Mission data
  const [questions, setQuestions] = useState([]);

  // Quiz state
  const [questionIndex, setQuestionIndex] = useState(0);
  const [phase, setPhase] = useState(1);
  const [detectSelection, setDetectSelection] = useState(null);
  const [fixSelection, setFixSelection] = useState(null);
  const [score, setScore] = useState({ detect: 0, fix: 0 });
  const [answers, setAnswers] = useState([]);

  // Persistent state
  const [streak, setStreak] = useState(0);
  const [agentName, setAgentName] = useState('Agent X');
  const [playedData, setPlayedData] = useState(null);
  const [history, setHistory] = useState({});

  // Load persisted data on mount
  useEffect(() => {
    const streakData = loadStreak();
    setStreak(streakData.count);
    setPlayedData(loadPlayed());
    setAgentName(loadAgentName());
    setHistory(loadHistory());
  }, []);

  // Current question
  const currentQuestion = questions[questionIndex];

  // Start a new mission
  const startMission = useCallback(() => {
    // Show how-to on first ever mission
    if (playedData && !playedData.shownHowTo) {
      setShowHowTo(true);
      const updated = { ...playedData, shownHowTo: true };
      savePlayed(updated);
      setPlayedData(updated);
    }

    // Load today's mission
    const mission = getDailyMission();
    setQuestions(mission);

    // Reset quiz state
    setQuestionIndex(0);
    setPhase(1);
    setDetectSelection(null);
    setFixSelection(null);
    setScore({ detect: 0, fix: 0 });
    setAnswers([]);
    trackMissionStarted();
    setScreen('quiz');
  }, [playedData]);

  // Phase 1: player selects a detect choice
  const handleDetect = useCallback((choice) => {
    if (detectSelection) return; // already answered
    setDetectSelection(choice.id);
    if (choice.correct) {
      setScore(s => ({ ...s, detect: s.detect + 1 }));
    }
    trackDetect(choice.correct, questions[questionIndex]?.category);
  }, [detectSelection, questions, questionIndex]);

  // Phase 2: player selects a fix choice
  const handleFix = useCallback((choice) => {
    if (fixSelection) return; // already answered
    setFixSelection(choice.id);
    if (choice.correct) {
      setScore(s => ({ ...s, fix: s.fix + 1 }));
    }
    setPhase(3);
    trackFix(choice.correct, questions[questionIndex]?.category);
  }, [fixSelection, questions, questionIndex]);

  // Move to next question or finish
  const handleNext = useCallback(() => {
    const q = questions[questionIndex];
    const detectChoice = q.detectChoices.find(c => c.id === detectSelection);
    const fixChoice = q.fixChoices.find(c => c.id === fixSelection);

    const answer = {
      num: q.num,
      category: q.category,
      categoryLabel: q.categoryLabel,
      color: q.color,
      icon: q.icon,
      detectOk: !!detectChoice?.correct,
      fixOk: !!fixChoice?.correct,
    };

    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);

    if (questionIndex + 1 >= questions.length) {
      // Mission complete — update streak & history
      const updatedStreak = saveStreak(todayKey(), yesterdayKey());
      setStreak(updatedStreak.count);
      const updatedHistory = saveHistory(newAnswers);
      setHistory(updatedHistory);
      const finalPct = Math.round(((score.detect + score.fix) / (questions.length * 2)) * 100);
      const neutralized = newAnswers.filter(a => a.detectOk && a.fixOk).length;
      trackMissionCompleted(finalPct, getLevel(finalPct).label, neutralized, questions.length);
      setScreen('results');
    } else {
      // Next question
      setQuestionIndex(i => i + 1);
      setPhase(1);
      setDetectSelection(null);
      setFixSelection(null);
    }
  }, [questions, questionIndex, detectSelection, fixSelection, answers]);

  // Agent name change
  const handleAgentNameChange = useCallback((name) => {
    setAgentName(name);
    saveAgentName(name);
  }, []);

  // Compute results
  const total = questions.length || 5;
  const pct = screen === 'results'
    ? Math.round(((score.detect + score.fix) / (total * 2)) * 100) || 0
    : 0;
  const level = getLevel(pct);

  return (
    <div>
      {/* How to play popup */}
      {showHowTo && <HowToPlay onClose={() => setShowHowTo(false)} />}


      {/* Screens */}
      {screen === 'home' && (
        <HomeScreen onStart={startMission} streak={streak} />
      )}

      {screen === 'quiz' && currentQuestion && (
        <QuizScreen
          question={currentQuestion}
          questionIndex={questionIndex}
          total={questions.length}
          score={score}
          phase={phase}
          detectSelection={detectSelection}
          fixSelection={fixSelection}
          onDetect={handleDetect}
          onGoToPhase2={() => setPhase(2)}
          onFix={handleFix}
          onNext={handleNext}
          onHowTo={() => { setShowHowTo(true); trackHowToOpened(); }}
        />
      )}

      {screen === 'results' && (
        <ResultsScreen
          pct={pct}
          level={level}
          score={score}
          answers={answers}
          streak={streak}
          agentName={agentName}
          onAgentNameChange={handleAgentNameChange}
          history={history}
          onRestart={() => setScreen('home')}
        />
      )}
    </div>
  );
}
