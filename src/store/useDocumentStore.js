import { create } from 'zustand';

export const useDocumentStore = create((set) => ({
  documents: [],
  currentDocument: null,
  loading: false,
  error: null,
  searchQuery: '',
  filters: {
    type: null,
    dateRange: null,
    tags: [],
  },
  
  setDocuments: (documents) => set({ documents }),
  
  setCurrentDocument: (document) => set({ currentDocument: document }),
  
  addDocument: (document) => set((state) => ({ 
    documents: [document, ...state.documents] 
  })),
  
  updateDocument: (documentId, updates) => set((state) => ({
    documents: state.documents.map(doc => 
      doc.id === documentId ? { ...doc, ...updates } : doc
    ),
    currentDocument: state.currentDocument?.id === documentId 
      ? { ...state.currentDocument, ...updates } 
      : state.currentDocument,
  })),
  
  deleteDocument: (documentId) => set((state) => ({
    documents: state.documents.filter(doc => doc.id !== documentId),
    currentDocument: state.currentDocument?.id === documentId ? null : state.currentDocument,
  })),
  
  setLoading: (loading) => set({ loading }),
  
  setError: (error) => set({ error }),
  
  setSearchQuery: (query) => set({ searchQuery: query }),
  
  setFilters: (filters) => set({ filters }),
  
  clearFilters: () => set({ 
    filters: { type: null, dateRange: null, tags: [] },
    searchQuery: '',
  }),
}));
