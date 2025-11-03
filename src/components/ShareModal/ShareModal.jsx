import { useState } from 'react';
import { Modal, Button, Input } from '../common';
import { generateShareLink } from '../../utils/encryption';
import { useTranslation } from 'react-i18next';

export const ShareModal = ({ isOpen, onClose, document }) => {
  const { t } = useTranslation();
  const [shareData, setShareData] = useState({
    password: '',
    expiresAt: '',
    allowDownload: true,
    allowEdit: false,
  });
  const [shareLink, setShareLink] = useState('');

  const handleGenerate = () => {
    const link = generateShareLink(
      document.id,
      shareData.password || null,
      shareData.expiresAt || null
    );
    setShareLink(link);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(shareLink);
    alert('Link copied to clipboard!');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={t('documents.share')} size="md">
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Share "{document?.title}" with others
          </p>
        </div>

        <Input
          label="Password (optional)"
          type="password"
          value={shareData.password}
          onChange={(e) => setShareData({ ...shareData, password: e.target.value })}
          placeholder="Enter password for protection"
          helperText="Leave empty for public access"
        />

        <Input
          label="Expiration Date (optional)"
          type="datetime-local"
          value={shareData.expiresAt}
          onChange={(e) => setShareData({ ...shareData, expiresAt: e.target.value })}
          helperText="Link will expire after this date"
        />

        <div className="space-y-2">
          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={shareData.allowDownload}
              onChange={(e) => setShareData({ ...shareData, allowDownload: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm">Allow download</span>
          </label>

          <label className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={shareData.allowEdit}
              onChange={(e) => setShareData({ ...shareData, allowEdit: e.target.checked })}
              className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
            />
            <span className="text-sm">Allow editing</span>
          </label>
        </div>

        {shareLink && (
          <div className="mt-4 p-4 bg-gray-100 dark:bg-gray-800 rounded-lg">
            <label className="text-sm font-medium mb-2 block">Share Link</label>
            <div className="flex gap-2">
              <input
                type="text"
                value={shareLink}
                readOnly
                className="input-field flex-1"
              />
              <Button onClick={handleCopy} size="sm">
                Copy
              </Button>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3 mt-6">
          <Button onClick={onClose} variant="secondary">
            {t('common.cancel')}
          </Button>
          <Button onClick={handleGenerate}>
            Generate Link
          </Button>
        </div>
      </div>
    </Modal>
  );
};
