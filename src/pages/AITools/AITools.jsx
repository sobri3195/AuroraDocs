import { AIGenerator } from '../../components/AIGenerator/AIGenerator';
import { useTranslation } from 'react-i18next';

export const AITools = () => {
  const { t } = useTranslation();

  const handleGenerated = (content) => {
    console.log('Generated content:', content);
  };

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">{t('nav.aiTools')}</h1>
      <AIGenerator onGenerated={handleGenerated} />
    </div>
  );
};
