export const BOT_NAME = 'soft AI';

export const BOT_RESPONSES = {
  NAME_PATTERNS: [
    'what is your name',
    'who are you',
    'what should i call you',
    'introduce yourself',
    "what's your name",
    'tell me your name',
  ],
  GREETING: `Hello! I'm ${BOT_NAME}, your intelligent assistant. I'm here to help you with jokes, scientific explanations, and general information. How can I assist you today?`,
  NAME_RESPONSE: `I'm ${BOT_NAME}, your professional AI assistant. I specialize in providing jokes, scientific analysis, and helpful information. Is there something specific you'd like to know?`,
};

export const MODULES = [
  { id: 'joke', label: 'Jokes' },
  { id: 'scientific', label: 'Scientific Analysis' },
  { id: 'information', label: 'Information Center' },
];

export const isNameQuestion = (message) =>
  BOT_RESPONSES.NAME_PATTERNS.some((pattern) =>
    message.toLowerCase().includes(pattern.toLowerCase())
  );

export const buildModulePrompt = (module, message) => {
  if (isNameQuestion(message)) {
    return BOT_RESPONSES.NAME_RESPONSE;
  }

  switch (module) {
    case 'joke':
      return `You are ${BOT_NAME}. Tell a joke about: ${message}`;
    case 'scientific':
      return `You are ${BOT_NAME}. Explain scientifically about: ${message}`;
    case 'information':
      return `You are ${BOT_NAME}. Provide information about: ${message}`;
    default:
      return message;
  }
};
