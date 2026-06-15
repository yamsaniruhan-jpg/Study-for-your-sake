/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum AppStage {
  AUTHENTICATION = 'AUTHENTICATION',
  MOOD_INTAKE = 'MOOD_INTAKE',
  WARM_UP = 'WARM_UP',
  CURRICULUM_HUBS = 'CURRICULUM_HUBS',
  SOCRATIC_LEARNING = 'SOCRATIC_LEARNING',
  COMPLETED_STAGE = 'COMPLETED_STAGE'
}

export enum UserMood {
  TIRED = 'TIRED',
  STRESSED = 'STRESSED',
  ENERGETIC = 'ENERGETIC',
  LASER_FOCUSED = 'LASER_FOCUSED'
}

export interface UserSession {
  email: string | null;
  name: string | null;
  isAuthenticated: boolean;
  avatarUrl: string | null;
}

export interface GameState {
  score: number;
  multiplier: number;
  timeLeft: number;
  isActive: boolean;
  isCompleted: boolean;
  attempts: number;
}

export enum CourseDomain {
  COMPUTER_SCIENCE = 'COMPUTER_SCIENCE',
  STEM_MATH = 'STEM_MATH',
  CHESS_TACK = 'CHESS_TACK'
}

export interface CurriculumBlock {
  id: string;
  title: string;
  subtitle: string;
  domain: CourseDomain;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  xpReward: number;
}
