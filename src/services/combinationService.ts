
import { API_BASE_URL } from '../config/api';
import type { AICombinationRequest, AICombinations } from '../types/aiCombinations'
import type { Combination } from '../types/combination'
import type { CreateCombinationRequest } from '../types/createCombinationRequest'

const combinationUrl=`${API_BASE_URL}/combinations`;
export const getCombinations = async (): Promise<Combination[]> => {
  const response = await fetch(`${combinationUrl}`)

  if (!response.ok) {
    throw new Error('Failed to fetch combinations.')
  }

  return response.json() as Promise<Combination[]>
}

export const getAISuggestions = async (data: AICombinationRequest): Promise<AICombinations> => {
  const response = await fetch(`${combinationUrl}/ai`,{
     method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    throw new Error('Failed to fetch AI suggestions.')
  }
  return response.json() as Promise<AICombinations>
}
export const createCombination = async (data: CreateCombinationRequest): Promise<Combination> => {
  const response = await fetch(`${combinationUrl}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    throw new Error(errorData?.message ?? 'Failed to save combination.')
  }

  return response.json() as Promise<Combination>
}

export const deleteCombination = async (id:string): Promise<Combination> => {
  const response = await fetch(`${combinationUrl}/${id}`, {
    method: 'DELETE',
    headers: {
      'Content-Type': 'application/json',
    },
  })

  if (!response.ok) {
    const errorData = await response.json().catch(() => null)
    throw new Error(errorData?.message ?? 'Failed to delete combination.')
  }

  return response.json() as Promise<Combination>
}


export const updateCombinationStatus = async (combinationId: string, status: 'natural' | 'needs-work'): Promise<Combination> => {
  const response = await fetch(`${combinationUrl}/${encodeURIComponent(combinationId)}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  })
  if(!response.ok) {
    const errorData = await response.json().catch(() => null)
    throw new Error(errorData?.message ?? 'Failed to update combination status.')
  }
  return response.json() as Promise<Combination>
}