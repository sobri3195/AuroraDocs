import { create } from 'zustand';

export const useWorkflowStore = create((set) => ({
  workflows: [],
  currentWorkflow: null,
  
  setWorkflows: (workflows) => set({ workflows }),
  
  setCurrentWorkflow: (workflow) => set({ currentWorkflow: workflow }),
  
  addWorkflow: (workflow) => set((state) => ({ 
    workflows: [...state.workflows, workflow] 
  })),
  
  updateWorkflow: (workflowId, updates) => set((state) => ({
    workflows: state.workflows.map(wf => 
      wf.id === workflowId ? { ...wf, ...updates } : wf
    ),
  })),
  
  deleteWorkflow: (workflowId) => set((state) => ({
    workflows: state.workflows.filter(wf => wf.id !== workflowId),
  })),
}));
