'use server';

import { aiHealthAssistant } from '@/ai/flows/ai-health-assistant';
import { medicalHistory } from '@/lib/data';

// In a real app, you would fetch this based on the logged-in user's ID.
const getPatientMedicalHistory = async (): Promise<string> => {
  const historyText = medicalHistory.prescriptions
    .map(
      (p) =>
        `On ${p.date}, saw ${p.doctorName} at ${p.hospital}. Details: ${p.details}`
    )
    .join('\n');
  return historyText || 'No medical history found.';
};

export async function getAIResponse(query: string) {
  try {
    const patientHistory = await getPatientMedicalHistory();
    const result = await aiHealthAssistant({
      medicalHistory: patientHistory,
      query: query,
    });
    return { success: true, response: result.response };
  } catch (error) {
    console.error('AI assistant error:', error);
    return {
      success: false,
      response: 'Sorry, I encountered an error. Please try again later.',
    };
  }
}
