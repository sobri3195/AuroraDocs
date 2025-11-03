import { useState } from 'react';
import { Button, Input, Card } from '../common';
import { aiService } from '../../services/ai.service';
import { useTranslation } from 'react-i18next';

export const AIGenerator = ({ onGenerated }) => {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    model: 'openai',
    aiModel: 'gpt-4',
    topic: '',
    type: 'article',
    tone: 'professional',
    language: 'English',
    length: 500,
    creativity: 0.7,
  });
  const [generating, setGenerating] = useState(false);
  const [generatedText, setGeneratedText] = useState('');
  const [streamingText, setStreamingText] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleGenerate = async () => {
    if (!formData.topic) return;
    
    setGenerating(true);
    setGeneratedText('');
    setStreamingText('');

    try {
      const prompt = `Generate a ${formData.type} about "${formData.topic}" in ${formData.language} language with a ${formData.tone} tone. The document should be approximately ${formData.length} words long.`;
      
      if (formData.model === 'openai') {
        await aiService.streamWithOpenAI({
          prompt,
          model: formData.aiModel,
          temperature: parseFloat(formData.creativity),
          onChunk: (chunk, fullText) => {
            setStreamingText(fullText);
          },
        });
        setGeneratedText(streamingText);
      } else {
        await aiService.streamWithGemini({
          prompt,
          model: formData.aiModel,
          onChunk: (chunk, fullText) => {
            setStreamingText(fullText);
          },
        });
        setGeneratedText(streamingText);
      }
    } catch (error) {
      console.error('Generation error:', error);
      alert('Failed to generate content. Please check your API keys.');
    } finally {
      setGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText || streamingText);
    alert('Copied to clipboard!');
  };

  const handleSave = () => {
    if (onGenerated) {
      onGenerated(generatedText || streamingText);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card title={t('ai.generate')}>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-2">AI Provider</label>
            <select
              name="model"
              value={formData.model}
              onChange={handleChange}
              className="input-field"
            >
              <option value="openai">OpenAI</option>
              <option value="gemini">Google Gemini</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t('ai.model')}</label>
            <select
              name="aiModel"
              value={formData.aiModel}
              onChange={handleChange}
              className="input-field"
            >
              {formData.model === 'openai' ? (
                <>
                  <option value="gpt-4">GPT-4</option>
                  <option value="gpt-4-turbo">GPT-4 Turbo</option>
                  <option value="gpt-3.5-turbo">GPT-3.5 Turbo</option>
                </>
              ) : (
                <>
                  <option value="gemini-pro">Gemini Pro</option>
                  <option value="gemini-pro-vision">Gemini Pro Vision</option>
                </>
              )}
            </select>
          </div>

          <Input
            label="Topic"
            name="topic"
            value={formData.topic}
            onChange={handleChange}
            placeholder="Enter your topic..."
          />

          <div>
            <label className="block text-sm font-medium mb-2">Document Type</label>
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              className="input-field"
            >
              <option value="article">Article</option>
              <option value="essay">Essay</option>
              <option value="report">Report</option>
              <option value="summary">Summary</option>
              <option value="letter">Letter</option>
              <option value="email">Email</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t('ai.tone')}</label>
            <select
              name="tone"
              value={formData.tone}
              onChange={handleChange}
              className="input-field"
            >
              <option value="professional">Professional</option>
              <option value="casual">Casual</option>
              <option value="formal">Formal</option>
              <option value="friendly">Friendly</option>
              <option value="persuasive">Persuasive</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">{t('ai.language')}</label>
            <select
              name="language"
              value={formData.language}
              onChange={handleChange}
              className="input-field"
            >
              <option value="English">English</option>
              <option value="Indonesian">Indonesian</option>
              <option value="Spanish">Spanish</option>
              <option value="French">French</option>
              <option value="German">German</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {t('ai.length')}: {formData.length} words
            </label>
            <input
              type="range"
              name="length"
              min="100"
              max="2000"
              step="100"
              value={formData.length}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-2">
              {t('ai.creativity')}: {formData.creativity}
            </label>
            <input
              type="range"
              name="creativity"
              min="0"
              max="1"
              step="0.1"
              value={formData.creativity}
              onChange={handleChange}
              className="w-full"
            />
          </div>

          <Button
            onClick={handleGenerate}
            loading={generating}
            disabled={!formData.topic || generating}
            className="w-full"
          >
            {generating ? t('ai.generating') : t('ai.generate')}
          </Button>
        </div>
      </Card>

      <Card title="Generated Content">
        <div className="min-h-[400px] max-h-[600px] overflow-y-auto">
          {generating || streamingText ? (
            <div className="prose dark:prose-invert max-w-none">
              <p className="whitespace-pre-wrap">{streamingText}</p>
            </div>
          ) : generatedText ? (
            <div className="prose dark:prose-invert max-w-none">
              <p className="whitespace-pre-wrap">{generatedText}</p>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
              Generated content will appear here...
            </div>
          )}
        </div>

        {(generatedText || streamingText) && !generating && (
          <div className="flex gap-3 mt-4">
            <Button onClick={handleCopy} variant="secondary">
              Copy
            </Button>
            <Button onClick={handleSave}>
              Save as PDF
            </Button>
            <Button variant="outline">
              Review Later
            </Button>
          </div>
        )}
      </Card>
    </div>
  );
};
