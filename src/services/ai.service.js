import OpenAI from 'openai';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { AI_CONFIG } from '../config/api.config';

export class AIService {
  constructor() {
    this.openai = new OpenAI({
      apiKey: AI_CONFIG.OPENAI.API_KEY,
      dangerouslyAllowBrowser: true,
    });
    
    this.genAI = new GoogleGenerativeAI(AI_CONFIG.GEMINI.API_KEY);
  }

  async generateWithOpenAI({ prompt, model = 'gpt-4', temperature = 0.7, maxTokens = 2000 }) {
    try {
      const response = await this.openai.chat.completions.create({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature,
        max_tokens: maxTokens,
      });
      return response.choices[0].message.content;
    } catch (error) {
      console.error('OpenAI Error:', error);
      throw error;
    }
  }

  async streamWithOpenAI({ prompt, model = 'gpt-4', temperature = 0.7, onChunk }) {
    try {
      const stream = await this.openai.chat.completions.create({
        model,
        messages: [{ role: 'user', content: prompt }],
        temperature,
        stream: true,
      });

      let fullText = '';
      for await (const chunk of stream) {
        const content = chunk.choices[0]?.delta?.content || '';
        fullText += content;
        if (onChunk) onChunk(content, fullText);
      }
      
      return fullText;
    } catch (error) {
      console.error('OpenAI Stream Error:', error);
      throw error;
    }
  }

  async generateWithGemini({ prompt, model = 'gemini-pro' }) {
    try {
      const geminiModel = this.genAI.getGenerativeModel({ model });
      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      return response.text();
    } catch (error) {
      console.error('Gemini Error:', error);
      throw error;
    }
  }

  async streamWithGemini({ prompt, model = 'gemini-pro', onChunk }) {
    try {
      const geminiModel = this.genAI.getGenerativeModel({ model });
      const result = await geminiModel.generateContentStream(prompt);

      let fullText = '';
      for await (const chunk of result.stream) {
        const chunkText = chunk.text();
        fullText += chunkText;
        if (onChunk) onChunk(chunkText, fullText);
      }
      
      return fullText;
    } catch (error) {
      console.error('Gemini Stream Error:', error);
      throw error;
    }
  }

  async summarizeDocument(text, maxLength = 500) {
    const prompt = `Please summarize the following document in approximately ${maxLength} characters:\n\n${text}`;
    return this.generateWithOpenAI({ prompt, model: 'gpt-3.5-turbo' });
  }

  async generateDocument({ type, topic, tone, language, length }) {
    const prompt = `Generate a ${type} about "${topic}" in ${language} language with a ${tone} tone. The document should be approximately ${length} words long.`;
    return this.generateWithOpenAI({ 
      prompt, 
      model: 'gpt-4',
      maxTokens: Math.min(length * 2, 4000),
    });
  }
}

export const aiService = new AIService();
