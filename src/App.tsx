import React, { useEffect, useState } from 'react';
import { EndScreen } from './components/EndScreen';
import { GameStage } from './components/GameStage';
import { HandbookBookModal } from './components/HandbookBookModal';
import { NotebookModal } from './components/NotebookModal';
import { TitleScreen } from './components/TitleScreen';
import { SCENARIOS } from './data/scenarios';
import { ChoiceOption, SavedProgress } from './types/game';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  loadProgress,
  saveProgress,
} from './utils/scoring';
import { soundEngine } from './utils/sound';

type ScreenMode = 'title' | 'play' | 'end';

export const App: React.FC = () => {
  const [progress, setProgress] = useState<SavedProgress>(() => loadProgress());
  const [screen, setScreen] = useState<ScreenMode>('title');
  const [notebookOpen, setNotebookOpen] = useState(false);
  const [handbookOpen, setHandbookOpen] = useState(false);

  useEffect(() => {
    soundEngine.setEnabled(progress.soundEnabled);
    saveProgress(progress);
  }, [progress]);

  const handleStartNew = () => {
    soundEngine.playTap();
    clearProgress();
    setProgress({
      ...DEFAULT_PROGRESS,
      soundEnabled: progress.soundEnabled,
    });
    setScreen('play');
  };

  const handleContinue = () => {
    soundEngine.playTap();
    if (
      progress.completedScenarioIds.length >= SCENARIOS.length &&
      progress.currentScenarioIndex >= SCENARIOS.length - 1
    ) {
      setScreen('end');
    } else {
      setScreen('play');
    }
  };

  const handleJumpToScenario = (scenarioIndex: number) => {
    soundEngine.playTap();
    setProgress((prev) => ({
      ...prev,
      currentScenarioIndex: scenarioIndex,
    }));
    setScreen('play');
  };

  const handleRecordFirstAttempt = (scenarioId: string, choice: ChoiceOption) => {
    setProgress((prev) => {
      if (typeof prev.firstAttemptPoints[scenarioId] === 'number') {
        return prev; // Lock first-attempt score per FINAL PITCH rule
      }
      return {
        ...prev,
        firstAttemptPoints: {
          ...prev.firstAttemptPoints,
          [scenarioId]: choice.points,
        },
        firstAttemptChoices: {
          ...prev.firstAttemptChoices,
          [scenarioId]: choice.id,
        },
      };
    });
  };

  const handleCompleteScenario = (scenarioId: string) => {
    setProgress((prev) => ({
      ...prev,
      completedScenarioIds: prev.completedScenarioIds.includes(scenarioId)
        ? prev.completedScenarioIds
        : [...prev.completedScenarioIds, scenarioId],
      unlockedKnowledgeIds: prev.unlockedKnowledgeIds.includes(scenarioId)
        ? prev.unlockedKnowledgeIds
        : [...prev.unlockedKnowledgeIds, scenarioId],
    }));
  };

  const handleAdvanceScenario = (nextIndex: number) => {
    setProgress((prev) => ({
      ...prev,
      currentScenarioIndex: nextIndex,
    }));
  };

  const handleToggleSound = () => {
    setProgress((prev) => {
      const next = !prev.soundEnabled;
      soundEngine.setEnabled(next);
      if (next) soundEngine.playTap();
      return { ...prev, soundEnabled: next };
    });
  };

  return (
    <>
      {screen === 'title' && (
        <TitleScreen
          progress={progress}
          onStartNew={handleStartNew}
          onContinue={handleContinue}
          onJumpToScenario={handleJumpToScenario}
          onOpenNotebook={() => setNotebookOpen(true)}
          onOpenHandbook={() => setHandbookOpen(true)}
          onToggleSound={handleToggleSound}
        />
      )}

      {screen === 'play' && (
        <GameStage
          scenarioIndex={progress.currentScenarioIndex}
          progress={progress}
          onRecordFirstAttempt={handleRecordFirstAttempt}
          onCompleteScenario={handleCompleteScenario}
          onAdvanceScenario={handleAdvanceScenario}
          onFinishGame={() => setScreen('end')}
          onBackHome={() => setScreen('title')}
          onOpenNotebook={() => setNotebookOpen(true)}
          onToggleSound={handleToggleSound}
        />
      )}

      {screen === 'end' && (
        <EndScreen
          progress={progress}
          onReplay={handleStartNew}
          onBackHome={() => setScreen('title')}
          onOpenNotebook={() => setNotebookOpen(true)}
        />
      )}

      <NotebookModal
        isOpen={notebookOpen}
        unlockedIds={progress.unlockedKnowledgeIds}
        onClose={() => setNotebookOpen(false)}
      />

      <HandbookBookModal
        isOpen={handbookOpen}
        onClose={() => setHandbookOpen(false)}
      />
    </>
  );
};

export default App;
