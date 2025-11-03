import { useState, useEffect } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { useDocumentStore } from '../../store/useDocumentStore';
import { documentService } from '../../services/document.service';
import { useTranslation } from 'react-i18next';

export const SearchBar = () => {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const debouncedQuery = useDebounce(query, 500);
  const { setDocuments, setSearchQuery } = useDocumentStore();

  useEffect(() => {
    const searchDocuments = async () => {
      if (debouncedQuery.length >= 3) {
        setIsSearching(true);
        setSearchQuery(debouncedQuery);
        try {
          const results = await documentService.searchDocuments(debouncedQuery);
          setDocuments(results);
        } catch (error) {
          console.error('Search error:', error);
        } finally {
          setIsSearching(false);
        }
      } else if (debouncedQuery.length === 0) {
        setSearchQuery('');
        const allDocs = await documentService.getAllDocuments();
        setDocuments(allDocs);
      }
    };

    searchDocuments();
  }, [debouncedQuery, setDocuments, setSearchQuery]);

  return (
    <div className="relative">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('documents.search')}
          className="input-field pl-10 pr-10"
        />
        <div className="absolute left-3 top-1/2 transform -translate-y-1/2">
          <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        {isSearching && (
          <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
            <svg className="animate-spin h-5 w-5 text-primary-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
        )}
        {query && (
          <button
            onClick={() => setQuery('')}
            className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
};

export const SearchResults = ({ query, results }) => {
  if (!query || results.length === 0) {
    return null;
  }

  return (
    <div className="mt-4">
      <h3 className="text-lg font-semibold mb-3">
        Search Results ({results.length})
      </h3>
      <div className="space-y-3">
        {results.map((doc) => (
          <div key={doc.id} className="card hover:shadow-lg transition-shadow cursor-pointer">
            <h4 className="font-semibold text-lg mb-2">
              {doc.title}
            </h4>
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              {doc.content?.substring(0, 200) + '...'}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
