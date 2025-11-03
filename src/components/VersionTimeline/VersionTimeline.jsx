import { Card, Button } from '../common';
import { formatDateTime, formatRelativeTime } from '../../utils/formatters';

export const VersionTimeline = ({ versions = [], onRestore, onCompare }) => {
  return (
    <Card title="Version History">
      <div className="relative">
        <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-600" />
        
        <div className="space-y-6">
          {versions.map((version, index) => (
            <div key={version.id} className="relative pl-16">
              <div className={`absolute left-6 w-5 h-5 rounded-full border-4 ${
                index === 0 
                  ? 'bg-primary-500 border-primary-200' 
                  : 'bg-gray-400 border-gray-200 dark:bg-gray-600 dark:border-gray-700'
              }`} />
              
              <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-4 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="font-semibold text-lg">
                      Version {version.number}
                      {index === 0 && (
                        <span className="ml-2 px-2 py-1 text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded">
                          Current
                        </span>
                      )}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {formatDateTime(version.createdAt)}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-500">
                      {formatRelativeTime(version.createdAt)}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    {index !== 0 && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => onRestore && onRestore(version)}
                        >
                          Restore
                        </Button>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => onCompare && onCompare(versions[0], version)}
                        >
                          Compare
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="secondary">
                      Download
                    </Button>
                  </div>
                </div>

                <div className="mt-3">
                  <div className="flex items-center gap-2 mb-2">
                    <img
                      src={version.author?.avatar || `https://ui-avatars.com/api/?name=${version.author?.name}`}
                      alt={version.author?.name}
                      className="w-6 h-6 rounded-full"
                    />
                    <span className="text-sm font-medium">{version.author?.name}</span>
                  </div>
                  
                  {version.comment && (
                    <p className="text-sm text-gray-700 dark:text-gray-300 mt-2 p-3 bg-gray-50 dark:bg-gray-900 rounded">
                      {version.comment}
                    </p>
                  )}

                  {version.changes && version.changes.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-1">
                        Changes:
                      </p>
                      <ul className="text-sm space-y-1">
                        {version.changes.map((change, i) => (
                          <li key={i} className="flex items-start">
                            <span className={`mr-2 ${
                              change.type === 'added' ? 'text-green-600' :
                              change.type === 'removed' ? 'text-red-600' :
                              'text-blue-600'
                            }`}>
                              {change.type === 'added' ? '+' :
                               change.type === 'removed' ? '-' : '~'}
                            </span>
                            <span className="text-gray-700 dark:text-gray-300">
                              {change.description}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="mt-3 flex gap-4 text-xs text-gray-500 dark:text-gray-400">
                    <span>Size: {version.size}</span>
                    <span>Format: {version.format}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {versions.length === 0 && (
        <div className="text-center py-8 text-gray-500">
          No version history available
        </div>
      )}
    </Card>
  );
};
