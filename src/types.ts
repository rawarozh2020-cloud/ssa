export type TeamId = 'computer' | 'oil';

export interface Team {
  id: TeamId;
  name: string;
  nameKurdish: string;
  color: string;
  secondaryColor: string;
  icon: 'computer' | 'oil';
  score: number;
}

export type CategoryId = 'computer' | 'math' | 'physics' | 'arabic' | 'energy' | 'sport' | 'general';

export interface Question {
  id: string;
  categoryId: CategoryId;
  questionNumber: number; // 1 to 5
  questionText: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  correctOption: 'A' | 'B' | 'C' | 'D';
  explanation?: string;
  points: number;
}

export interface QuestionStatus {
  isAnswered: boolean;
  answeredByTeam?: TeamId;
  isCorrect?: boolean;
}

export interface SongItem {
  id: string;
  title: string;
  artist: string;
  lyrics: string[];
}

export interface JokeItem {
  id: string;
  title: string;
  content: string;
}

export type ScreenState = 
  | 'intro'         // Slide 1
  | 'matchup'       // Slide 2
  | 'board'         // Slide 3
  | 'question'      // Slides 4 - 35
  | 'penalty'       // Slide 36
  | 'songs'         // Slide 38
  | 'sing'          // Sing yourself mode
  | 'end';          // Slide 37
