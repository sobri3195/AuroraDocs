import { useState } from 'react';
import { Card, Button } from '../common';
import ReactPlayer from 'react-player';
import { useTranslation } from 'react-i18next';

export const DocumentPreview = ({ document }) => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('preview');

  if (!document) {
    return (
      <Card>
        <div className="text-center text-gray-500 py-12">
          Select a document to preview
        </div>
      </Card>
    );
  }

  const renderPreview = () => {
    const fileType = document.fileType || document.mimeType;

    if (fileType?.includes('pdf')) {
      return (
        <div className="w-full h-[600px]">
          <iframe
            src={document.url}
            className="w-full h-full border-0"
            title="PDF Preview"
          />
        </div>
      );
    }

    if (fileType?.includes('image')) {
      return (
        <div className="flex justify-center">
          <img
            src={document.url}
            alt={document.title}
            className="max-w-full h-auto rounded-lg"
          />
        </div>
      );
    }

    if (fileType?.includes('video')) {
      return (
        <div className="w-full">
          <ReactPlayer
            url={document.url}
            controls
            width="100%"
            height="500px"
          />
        </div>
      );
    }

    if (fileType?.includes('word') || fileType?.includes('document')) {
      return (
        <div className="w-full h-[600px]">
          <iframe
            src={`https://docs.google.com/gview?url=${encodeURIComponent(document.url)}&embedded=true`}
            className="w-full h-full border-0"
            title="Document Preview"
          />
        </div>
      );
    }

    return (
      <div className="text-center text-gray-500 py-12">
        Preview not available for this file type
      </div>
    );
  };

  const renderMetadata = () => (
    <div className="space-y-4">
      <div>
        <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">Title</label>
        <p className="text-gray-900 dark:text-gray-100">{document.title}</p>
      </div>
      <div>
        <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">File Type</label>
        <p className="text-gray-900 dark:text-gray-100">{document.fileType}</p>
      </div>
      <div>
        <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">Size</label>
        <p className="text-gray-900 dark:text-gray-100">{document.size}</p>
      </div>
      <div>
        <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">Created</label>
        <p className="text-gray-900 dark:text-gray-100">
          {new Date(document.createdAt).toLocaleString()}
        </p>
      </div>
      <div>
        <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">Modified</label>
        <p className="text-gray-900 dark:text-gray-100">
          {new Date(document.updatedAt).toLocaleString()}
        </p>
      </div>
      <div>
        <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">Owner</label>
        <p className="text-gray-900 dark:text-gray-100">{document.owner?.name}</p>
      </div>
      {document.tags && document.tags.length > 0 && (
        <div>
          <label className="font-semibold text-sm text-gray-600 dark:text-gray-400">Tags</label>
          <div className="flex flex-wrap gap-2 mt-2">
            {document.tags.map((tag, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary-100 dark:bg-primary-900 text-primary-700 dark:text-primary-300 rounded-full text-sm"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );

  const renderVersionHistory = () => (
    <div className="space-y-4">
      {document.versions?.map((version) => (
        <div key={version.id} className="border-l-4 border-primary-500 pl-4 py-2">
          <div className="flex justify-between items-start">
            <div>
              <p className="font-semibold">Version {version.number}</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                {new Date(version.createdAt).toLocaleString()}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                by {version.author?.name}
              </p>
            </div>
            <Button size="sm" variant="outline">
              Restore
            </Button>
          </div>
          {version.comment && (
            <p className="text-sm mt-2 text-gray-700 dark:text-gray-300">
              {version.comment}
            </p>
          )}
        </div>
      ))}
    </div>
  );

  const renderAuditTrail = () => (
    <div className="space-y-3">
      {document.auditLog?.map((log, index) => (
        <div key={index} className="flex items-start space-x-3 pb-3 border-b border-gray-200 dark:border-gray-700">
          <div className={`w-2 h-2 mt-2 rounded-full ${
            log.action === 'created' ? 'bg-green-500' :
            log.action === 'updated' ? 'bg-blue-500' :
            log.action === 'deleted' ? 'bg-red-500' :
            'bg-gray-500'
          }`} />
          <div className="flex-1">
            <p className="text-sm">
              <span className="font-semibold">{log.user?.name}</span>
              {' '}{log.action} {log.target}
            </p>
            <p className="text-xs text-gray-600 dark:text-gray-400">
              {new Date(log.timestamp).toLocaleString()}
            </p>
          </div>
        </div>
      ))}
    </div>
  );

  return (
    <Card>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold">{document.title}</h2>
        <div className="flex gap-2">
          <Button size="sm" variant="outline">
            {t('documents.download')}
          </Button>
          <Button size="sm" variant="outline">
            {t('documents.share')}
          </Button>
        </div>
      </div>

      <div className="border-b border-gray-200 dark:border-gray-700 mb-4">
        <nav className="flex space-x-4">
          {['preview', 'metadata', 'versions', 'audit'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 font-medium border-b-2 transition-colors ${
                activeTab === tab
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </nav>
      </div>

      <div className="mt-4">
        {activeTab === 'preview' && renderPreview()}
        {activeTab === 'metadata' && renderMetadata()}
        {activeTab === 'versions' && renderVersionHistory()}
        {activeTab === 'audit' && renderAuditTrail()}
      </div>
    </Card>
  );
};
