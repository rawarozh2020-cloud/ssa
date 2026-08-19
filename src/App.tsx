/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ScreenState, Team, TeamId, Question, QuestionStatus } from './types';
import { INITIAL_QUESTIONS } from './data/questionsData';
import { CurtainIntro } from './components/CurtainIntro';
import { TeamMatchup } from './components/TeamMatchup';
import { GameBoard } from './components/GameBoard';
import { QuestionView } from './components/QuestionView';
import { PenaltyView } from './components/PenaltyView';
import { SongSelectionView } from './components/SongSelectionView';
import { SingYourselfView } from './components/SingYourselfView';
import { EndGameView } from './components/EndGameView';
import { AdminQuestionModal } from './components/AdminQuestionModal';
import { sounds } from './utils/audio';
import { Settings, Volume2, VolumeX } from 'lucide-react';

const STORAGE_KEY_QUESTIONS = 'alelm_comp_questions_v1';
const STORAGE_KEY_STATUSES = 'alelm_comp_statuses_v1';
const STORAGE_KEY_TEAMS = 'alelm_comp_teams_v1';

export default function App() {
  // Screen routing state
  const [screen, setScreen] = useState<ScreenState>('intro');
  const [activeQuestion, setActiveQuestion] = useState<Question | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [showAdminModal, setShowAdminModal] = useState(false);

  // Teams state (Slide 2: الكومبيوتر vs النفط)
  const [teams, setTeams] = useState<Record<TeamId, Team>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_TEAMS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {
      computer: {
        id: 'computer',
        name: 'الكومبيوتر',
        nameKurdish: 'بەشی کۆمپیوتەر',
        color: '#ef4444',
        secondaryColor: '#991b1b',
        icon: 'computer',
        score: 0,
      },
      oil: {
        id: 'oil',
        name: 'النفط',
        nameKurdish: 'بەشی نەوت',
        color: '#3b82f6',
        secondaryColor: '#1e40af',
        icon: 'oil',
        score: 0,
      },
    };
  });

  // Current answering turn
  const [currentTurn, setCurrentTurn] = useState<TeamId>('computer');

  // Questions state
  const [questions, setQuestions] = useState<Question[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_QUESTIONS);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return INITIAL_QUESTIONS;
  });

  // Question answered statuses (keyed by categoryId-questionNumber)
  const [questionStatuses, setQuestionStatuses] = useState<Record<string, QuestionStatus>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_STATUSES);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore
    }
    return {};
  });

  // Save to local storage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_TEAMS, JSON.stringify(teams));
    } catch {
      // ignore
    }
  }, [teams]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_QUESTIONS, JSON.stringify(questions));
    } catch {
      // ignore
    }
  }, [questions]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY_STATUSES, JSON.stringify(questionStatuses));
    } catch {
      // ignore
    }
  }, [questionStatuses]);

  // Turn switching
  const handleSwitchTurn = () => {
    setCurrentTurn((prev) => (prev === 'computer' ? 'oil' : 'computer'));
  };

  // Team score updater
  const handleUpdateScore = (teamId: TeamId, delta: number) => {
    setTeams((prev) => ({
      ...prev,
      [teamId]: {
        ...prev[teamId],
        score: Math.max(0, prev[teamId].score + delta),
      },
    }));
  };

  const handleUpdateTeam = (teamId: TeamId, updates: Partial<Team>) => {
    setTeams((prev) => ({
      ...prev,
      [teamId]: {
        ...prev[teamId],
        ...updates,
      },
    }));
  };

  // Handle Question Answering Result
  const handleAnswerResult = (isCorrect: boolean, teamId: TeamId, points: number) => {
    if (!activeQuestion) return;

    const statusKey = `${activeQuestion.categoryId}-${activeQuestion.questionNumber}`;

    setQuestionStatuses((prev) => ({
      ...prev,
      [statusKey]: {
        isAnswered: true,
        answeredByTeam: isCorrect ? teamId : undefined,
        isCorrect: isCorrect,
      },
    }));

    if (isCorrect && points > 0) {
      handleUpdateScore(teamId, points);
    }
  };

  // Reset entire game
  const handleResetGame = () => {
    sounds.playWhoosh();
    setQuestionStatuses({});
    setTeams({
      computer: {
        id: 'computer',
        name: 'الكومبيوتر',
        nameKurdish: 'بەشی کۆمپیوتەر',
        color: '#ef4444',
        secondaryColor: '#991b1b',
        icon: 'computer',
        score: 0,
      },
      oil: {
        id: 'oil',
        name: 'النفط',
        nameKurdish: 'بەشی نەوت',
        color: '#3b82f6',
        secondaryColor: '#1e40af',
        icon: 'oil',
        score: 0,
      },
    });
    setCurrentTurn('computer');
    setScreen('board');
  };

  const handleToggleMute = () => {
    sounds.isMuted = !sounds.isMuted;
    setIsMuted(sounds.isMuted);
    if (!sounds.isMuted) sounds.playClick();
  };

  const handleUpdateQuestion = (updatedQuestion: Question) => {
    setQuestions((prev) =>
      prev.map((q) => (q.id === updatedQuestion.id ? updatedQuestion : q))
    );
  };

  return (
    <div className="w-full h-screen min-h-[600px] overflow-hidden bg-slate-950 flex flex-col font-sans relative">
      {/* Top Floating Settings Button for Host */}
      <div className="absolute top-3 right-3 z-40 flex items-center gap-2">
        <button
          onClick={() => {
            sounds.playClick();
            setShowAdminModal(true);
          }}
          className="p-2 rounded-xl bg-slate-900/80 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-cyan-300 shadow-lg backdrop-blur-sm transition-colors cursor-pointer"
          title="دەستکاریکردنی پرسیارەکان (Host Controls)"
        >
          <Settings className="w-4 h-4" />
        </button>
      </div>

      {/* Screen Views with Motion Fade Transitions */}
      <AnimatePresence mode="wait">
        {screen === 'intro' && (
          <motion.div
            key="intro"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <CurtainIntro onStart={() => setScreen('matchup')} />
          </motion.div>
        )}

        {screen === 'matchup' && (
          <motion.div
            key="matchup"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <TeamMatchup
              teams={teams}
              onUpdateTeam={handleUpdateTeam}
              onStartMatch={() => setScreen('board')}
              onBackToIntro={() => setScreen('intro')}
            />
          </motion.div>
        )}

        {screen === 'board' && (
          <motion.div
            key="board"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <GameBoard
              teams={teams}
              currentTurn={currentTurn}
              questionStatuses={questionStatuses}
              questions={questions}
              onSelectQuestion={(q) => {
                setActiveQuestion(q);
                setScreen('question');
              }}
              onSwitchTurn={handleSwitchTurn}
              onUpdateScore={handleUpdateScore}
              onGoToEnd={() => setScreen('end')}
              onGoToPenalty={() => setScreen('penalty')}
              onGoToSongs={() => setScreen('songs')}
              onResetGame={handleResetGame}
              isMuted={isMuted}
              onToggleMute={handleToggleMute}
            />
          </motion.div>
        )}

        {screen === 'question' && activeQuestion && (
          <motion.div
            key={`question-${activeQuestion.id}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <QuestionView
              question={activeQuestion}
              teams={teams}
              currentTurn={currentTurn}
              onAnswerResult={handleAnswerResult}
              onGoHome={() => setScreen('board')}
              onGoToEnd={() => setScreen('end')}
              onGoToPenalty={() => setScreen('penalty')}
            />
          </motion.div>
        )}

        {screen === 'penalty' && (
          <motion.div
            key="penalty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <PenaltyView
              onGoHome={() => setScreen('board')}
              onGoToSongs={() => setScreen('songs')}
              onGoToSingYourself={() => setScreen('sing')}
            />
          </motion.div>
        )}

        {screen === 'songs' && (
          <motion.div
            key="songs"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <SongSelectionView onGoHome={() => setScreen('board')} />
          </motion.div>
        )}

        {screen === 'sing' && (
          <motion.div
            key="sing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <SingYourselfView onGoHome={() => setScreen('board')} />
          </motion.div>
        )}

        {screen === 'end' && (
          <motion.div
            key="end"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full"
          >
            <EndGameView
              teams={teams}
              onPlayAgain={() => {
                handleResetGame();
                setScreen('matchup');
              }}
              onGoHome={() => setScreen('board')}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Question Editor Modal */}
      <AnimatePresence>
        {showAdminModal && (
          <AdminQuestionModal
            questions={questions}
            onUpdateQuestion={handleUpdateQuestion}
            onClose={() => setShowAdminModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
