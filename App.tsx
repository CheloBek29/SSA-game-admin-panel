import React, { useState, useEffect, useCallback } from 'react';
import { scenarios } from './game/scenarios';
import { ACHIEVEMENTS } from './game/achievements';
import type { Scenario, Step, Choice } from './game/types';
import Window from './components/Window';
import Icon from './components/Icon';
import Modal from './components/Modal';
import { PowerIcon, SecurityIcon, LogisticsIcon, ClimateIcon, InfoIcon, WarningIcon, SuccessIcon, ErrorIcon, AchievementIcon } from './components/icons';

const SAVE_KEY = 'homeNetSaveData';

const App: React.FC = () => {
  const [currentScenarioIndex, setCurrentScenarioIndex] = useState(0);
  const [currentStepId, setCurrentStepId] = useState<string | null>(null);
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    title: string;
    text: string;
    icon?: React.ReactNode;
    buttons: { text: string; onClick: () => void }[];
  } | null>(null);
  const [achievementsModalOpen, setAchievementsModalOpen] = useState(false);
  const [unlockedAchievements, setUnlockedAchievements] = useState<Set<string>>(new Set());
  const [completedScenarios, setCompletedScenarios] = useState<Set<number>>(new Set());

  // Load and Save progress
  useEffect(() => {
    const savedData = localStorage.getItem(SAVE_KEY);
    if (savedData) {
      try {
        const { unlockedAchievements: savedAchievements, completedScenarios: savedScenarios } = JSON.parse(savedData);
        setUnlockedAchievements(new Set(savedAchievements || []));
        setCompletedScenarios(new Set(savedScenarios || []));
      } catch (error) {
        console.error("Failed to parse save data:", error);
      }
    }
  }, []);

  useEffect(() => {
    const dataToSave = {
      unlockedAchievements: Array.from(unlockedAchievements),
      completedScenarios: Array.from(completedScenarios),
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(dataToSave));
  }, [unlockedAchievements, completedScenarios]);

  const scenario: Scenario = scenarios[currentScenarioIndex];
  const step: Step | undefined = currentStepId ? scenario.steps[currentStepId] : undefined;

  const startGame = useCallback((scenario: Scenario) => {
    setCurrentStepId(scenario.initialStepId);
    const initialStep = scenario.steps[scenario.initialStepId];
    setModalState({
      isOpen: true,
      title: initialStep.title,
      text: initialStep.text,
      icon: <InfoIcon />,
      buttons: [{ text: 'OK', onClick: () => setModalState(null) }],
    });
  }, []);

  useEffect(() => {
    startGame(scenarios[currentScenarioIndex]);
  }, [currentScenarioIndex, startGame]);
  
  const retryCurrentScenario = useCallback(() => {
    startGame(scenarios[currentScenarioIndex]);
  }, [currentScenarioIndex, startGame]);

  const unlockAchievement = (id: string) => {
    if (!unlockedAchievements.has(id)) {
      setUnlockedAchievements(prev => new Set(prev).add(id));
    }
  };

  const handleChoice = (choice: Choice) => {
    const nextStep = scenario.steps[choice.nextStepId];
    if (!nextStep) return;

    setCurrentStepId(choice.nextStepId);
    if (nextStep.achievementId) unlockAchievement(nextStep.achievementId);

    if (nextStep.type === 'success') {
      const newCompleted = new Set(completedScenarios).add(scenario.id);
      setCompletedScenarios(newCompleted);
      if (newCompleted.size === scenarios.length) {
        unlockAchievement('PROBLEM_SOLVER');
      }
    }

    let modalIcon: React.ReactNode;
    if (nextStep.type === 'success') modalIcon = <SuccessIcon />;
    else if (nextStep.type === 'failure') modalIcon = <ErrorIcon />;
    else modalIcon = <InfoIcon />;
    
    const isFailure = nextStep.type === 'failure';

    setModalState({
      isOpen: true,
      title: nextStep.title,
      text: nextStep.text,
      icon: modalIcon,
      buttons: nextStep.choices
        ? nextStep.choices.map((c) => ({ text: c.text, onClick: () => handleChoice(c) }))
        : [{ 
            text: isFailure ? 'Попробовать снова' : 'Далее', 
            onClick: isFailure ? retryCurrentScenario : nextScenario 
          }],
    });
  };

  const fullReset = () => {
    localStorage.removeItem(SAVE_KEY);
    setUnlockedAchievements(new Set());
    setCompletedScenarios(new Set());
    setModalState(null);
    if(currentScenarioIndex === 0) {
        startGame(scenarios[0]);
    } else {
        setCurrentScenarioIndex(0);
    }
  };

  const nextScenario = () => {
    setModalState(null);
    if (completedScenarios.size === scenarios.length) {
      setModalState({
        isOpen: true,
        title: "Поздравляем!",
        text: "Вы успешно завершили все сценарии! Хотите начать заново и сбросить весь прогресс?",
        icon: <SuccessIcon />,
        buttons: [
            { text: 'Да, сбросить', onClick: fullReset },
            { text: 'Нет', onClick: () => setModalState(null) }
        ],
      });
      return;
    }
    
    let nextIndex = currentScenarioIndex;
    do {
      nextIndex = (nextIndex + 1) % scenarios.length;
    } while (completedScenarios.has(scenarios[nextIndex].id) && completedScenarios.size < scenarios.length);
    
    setCurrentScenarioIndex(nextIndex);
  };

  const handleAppletClick = (appletId: string) => {
    if (!step || step.type !== 'applet_selection') return;

    if (appletId === step.correctApplet) {
      const nextStep = scenario.steps[step.nextStepId];
      setCurrentStepId(step.nextStepId);
      setModalState({
        isOpen: true,
        title: nextStep.title,
        text: nextStep.text,
        icon: <InfoIcon />,
        buttons: nextStep.choices!.map((c) => ({
          text: c.text,
          onClick: () => handleChoice(c),
        })),
      });
    } else {
      setModalState({
        isOpen: true,
        title: 'Неверный выбор',
        text: step.outcomes?.[appletId] ?? "Это не тот раздел. Попробуйте снова.",
        icon: <WarningIcon />,
        buttons: [{ text: 'OK', onClick: () => setModalState(null) }],
      });
    }
  };

  const handleIconClick = (appletId: string) => {
    if (appletId === 'achievements') {
      setAchievementsModalOpen(true);
      return;
    }
    handleAppletClick(appletId);
  };

  const APPLETS = [
    { id: 'power', label: 'Энергия', icon: <PowerIcon /> },
    { id: 'security', label: 'Безопасность', icon: <SecurityIcon /> },
    { id: 'logistics', label: 'Логистика', icon: <LogisticsIcon /> },
    { id: 'climate', label: 'Климат', icon: <ClimateIcon /> },
    { id: 'achievements', label: 'Достижения', icon: <AchievementIcon /> },
  ];

  return (
    <div className="w-full h-screen p-4 flex items-center justify-center">
      <Window title="Панель управления HomeNet">
        <div className="p-4 grid grid-cols-3 sm:grid-cols-5 gap-4">
          {APPLETS.map((applet) => (
            <Icon
              key={applet.id}
              label={applet.label}
              onClick={() => handleIconClick(applet.id)}
            >
              {applet.icon}
            </Icon>
          ))}
        </div>
      </Window>

      {modalState?.isOpen && (
        <Modal
          title={modalState.title}
          icon={modalState.icon}
          onClose={() => setModalState(null)}
        >
          <p className="text-xl leading-relaxed">{modalState.text}</p>
          <div className="mt-6 flex justify-center gap-4">
            {modalState.buttons.map((button, index) => (
              <button
                key={index}
                onClick={button.onClick}
                className="win95-button win95-border bg-[#c0c0c0] px-6 py-1 text-lg"
              >
                {button.text}
              </button>
            ))}
          </div>
        </Modal>
      )}

      {achievementsModalOpen && (
        <Modal title="Достижения" onClose={() => setAchievementsModalOpen(false)}>
            <div className='space-y-4 max-h-80 overflow-y-auto pr-2'>
                {Object.values(ACHIEVEMENTS).map(ach => (
                    <div key={ach.id} className={`flex items-start gap-4 ${unlockedAchievements.has(ach.id) ? '' : 'opacity-50'}`}>
                        <div className='w-16 h-16 flex-shrink-0'>
                            <AchievementIcon />
                        </div>
                        <div>
                            <h3 className='font-bold text-xl'>{unlockedAchievements.has(ach.id) ? ach.title : '???' }</h3>
                            <p className='text-lg'>{unlockedAchievements.has(ach.id) ? ach.description : 'Достижение заблокировано'}</p>
                        </div>
                    </div>
                ))}
            </div>
             <div className="mt-6 flex justify-center gap-4">
                <button
                    onClick={() => setAchievementsModalOpen(false)}
                    className="win95-button win95-border bg-[#c0c0c0] px-6 py-1 text-lg"
                >
                    Закрыть
                </button>
             </div>
        </Modal>
      )}
    </div>
  );
};

export default App;