export const API_CONFIG = {
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api',
  TIMEOUT: 30000,
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
};

export const AI_CONFIG = {
  OPENAI: {
    API_KEY: import.meta.env.VITE_OPENAI_API_KEY || '',
    MODELS: ['gpt-4', 'gpt-4-turbo', 'gpt-3.5-turbo'],
    DEFAULT_MODEL: 'gpt-4',
  },
  GEMINI: {
    API_KEY: import.meta.env.VITE_GEMINI_API_KEY || '',
    MODELS: ['gemini-pro', 'gemini-pro-vision'],
    DEFAULT_MODEL: 'gemini-pro',
  },
};

export const AWS_CONFIG = {
  REGION: import.meta.env.VITE_AWS_REGION || 'us-east-1',
  BUCKET: import.meta.env.VITE_AWS_BUCKET || '',
  ACCESS_KEY_ID: import.meta.env.VITE_AWS_ACCESS_KEY_ID || '',
  SECRET_ACCESS_KEY: import.meta.env.VITE_AWS_SECRET_ACCESS_KEY || '',
};

export const APP_CONFIG = {
  APP_NAME: 'AuroraDocs',
  VERSION: '1.0.0',
  DEFAULT_LANGUAGE: 'en',
  SUPPORTED_LANGUAGES: ['en', 'id', 'es', 'fr', 'de'],
  MAX_FILE_SIZE: 100 * 1024 * 1024, // 100MB
  ALLOWED_FILE_TYPES: [
    'application/pdf',
    'application/msword',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'image/jpeg',
    'image/png',
    'image/gif',
    'video/mp4',
  ],
  ITEMS_PER_PAGE: 20,
};
