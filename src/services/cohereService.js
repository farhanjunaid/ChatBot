import axios from 'axios';

const COHERE_API_URL = 'https://api.cohere.ai/v1/chat';
const COHERE_API_KEY = import.meta.env.VITE_COHERE_API_KEY;
const COHERE_MODEL = import.meta.env.VITE_COHERE_MODEL || 'command-r';

/**
 * Sends a prompt to the Cohere chat API and returns the generated text.
 * @param {string} prompt - The prompt/message to send to the model.
 * @returns {Promise<string>} The generated response text.
 */
export async function generateChatResponse(prompt) {
  if (!COHERE_API_KEY) {
    throw new Error(
      'Missing Cohere API key. Add VITE_COHERE_API_KEY to your .env file.'
    );
  }

  const response = await axios.post(
    COHERE_API_URL,
    {
      model: COHERE_MODEL,
      message: prompt,
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${COHERE_API_KEY}`,
        'Content-Type': 'application/json',
      },
    }
  );

  return response.data.text;
}

/**
 * Maps an API/network error to a user-friendly message.
 * @param {unknown} error - The error thrown by the request.
 * @returns {string} A human-readable error message.
 */
export function getCohereErrorMessage(error) {
  const status = error?.response?.status;
  const details = error?.response?.data;

  if (!status) {
    return error?.message || 'Network error. Please check your connection.';
  }

  switch (status) {
    case 401:
      return 'Error 401: The API key is invalid or has been revoked.';
    case 404:
      return 'Error 404: The Cohere endpoint or model is unavailable.';
    case 429:
      return 'Error 429: Rate limit or quota exceeded on the API key.';
    default:
      return `Error ${status}: ${details?.message || 'Request failed.'}`;
  }
}
