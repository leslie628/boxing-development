import { API_BASE_URL } from '../config/api';
import type { ApiTrainingSession, Training } from '../types/Training';
import type { CreateTrainingSessionRequest } from '../types/Training';

const trainingUrl=`${API_BASE_URL}/training`;

export const getTrainingSessions = async (): Promise<Training[]> => {
  const response = await fetch(`${trainingUrl}`)

  if (!response.ok) {
    throw new Error('Failed to fetch training sessions')
  }

  const sessions: ApiTrainingSession[] = await response.json()

  return sessions.map((session) => ({
    id: session.id,
    date: session.date,
    duration: session.durationMinutes,
    skills: session.skillIds,
    combinations:session.combinations,
    notes: session.notes,
    createdAt: session.createdAt,
  }))
}

export const createTrainingSession = async (
  data: CreateTrainingSessionRequest,
): Promise<Training> => {
  const response = await fetch(`${trainingUrl}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to save training session')
  }

  const session: ApiTrainingSession = await response.json()

  return {
    id: session.id,
    date: session.date,
    duration: session.durationMinutes,
    skills: session.skillIds,
    combinations: session.combinations,
    notes: session.notes,
    createdAt: session.createdAt,
  }
}