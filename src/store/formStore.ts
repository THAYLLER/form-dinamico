import { create } from 'zustand';
import { Form, FormResponse } from '@/types/form';
import { mockDataService } from '@/services/mockDataService';

interface FormStore {
  forms: Form[];
  responses: FormResponse[];
  isLoading: boolean;
  error: string | null;
  
  // Ações
  loadForms: () => Promise<void>;
  loadResponses: () => Promise<void>;
  addForm: (form: Form) => Promise<void>;
  updateForm: (id: string, form: Form) => Promise<void>;
  deleteForm: (id: string) => Promise<void>;
  getForm: (id: string) => Form | undefined;
  addResponse: (response: FormResponse) => Promise<void>;
  getResponsesByFormId: (formId: string) => FormResponse[];
  getFormStats: (formId: string) => Promise<any>;
  seedData: () => Promise<void>;
  clearData: () => Promise<void>;
}

export const useFormStore = create<FormStore>((set, get) => ({
  forms: [],
  responses: [],
  isLoading: false,
  error: null,
  
  loadForms: async () => {
    set({ isLoading: true, error: null });
    try {
      const forms = await mockDataService.getAllForms();
      set({ forms, isLoading: false });
    } catch (error) {
      set({ error: 'Erro ao carregar formulários', isLoading: false });
    }
  },
  
  loadResponses: async () => {
    set({ isLoading: true, error: null });
    try {
      const responses = await mockDataService.getAllResponses();
      set({ responses, isLoading: false });
    } catch (error) {
      set({ error: 'Erro ao carregar respostas', isLoading: false });
    }
  },
  
  addForm: async (form) => {
    set({ isLoading: true, error: null });
    try {
      const newForm = await mockDataService.createForm(form);
      set(state => ({ 
        forms: [...state.forms, newForm],
        isLoading: false 
      }));
    } catch (error) {
      set({ error: 'Erro ao criar formulário', isLoading: false });
    }
  },
  
  updateForm: async (id, form) => {
    set({ isLoading: true, error: null });
    try {
      const updatedForm = await mockDataService.updateForm(id, form);
      if (updatedForm) {
        set(state => ({
          forms: state.forms.map(f => f.id === id ? updatedForm : f),
          isLoading: false
        }));
      } else {
        set({ error: 'Formulário não encontrado', isLoading: false });
      }
    } catch (error) {
      set({ error: 'Erro ao atualizar formulário', isLoading: false });
    }
  },
  
  deleteForm: async (id) => {
    set({ isLoading: true, error: null });
    try {
      const success = await mockDataService.deleteForm(id);
      if (success) {
        set(state => ({
          forms: state.forms.filter(f => f.id !== id),
          responses: state.responses.filter(r => r.formId !== id),
          isLoading: false
        }));
      } else {
        set({ error: 'Erro ao excluir formulário', isLoading: false });
      }
    } catch (error) {
      set({ error: 'Erro ao excluir formulário', isLoading: false });
    }
  },
  
  getForm: (id) => {
    return get().forms.find(f => f.id === id);
  },
  
  addResponse: async (response) => {
    set({ isLoading: true, error: null });
    try {
      const newResponse = await mockDataService.createResponse(response);
      set(state => ({
        responses: [...state.responses, newResponse],
        isLoading: false
      }));
    } catch (error) {
      set({ error: 'Erro ao salvar resposta', isLoading: false });
    }
  },
  
  getResponsesByFormId: (formId) => {
    return get().responses.filter(r => r.formId === formId);
  },
  
  getFormStats: async (formId) => {
    set({ isLoading: true, error: null });
    try {
      const stats = await mockDataService.getFormStats(formId);
      set({ isLoading: false });
      return stats;
    } catch (error) {
      set({ error: 'Erro ao carregar estatísticas', isLoading: false });
      return null;
    }
  },
  
  seedData: async () => {
    set({ isLoading: true, error: null });
    try {
      await mockDataService.seedData();
      await get().loadForms();
      await get().loadResponses();
      set({ isLoading: false });
    } catch (error) {
      set({ error: 'Erro ao popular dados', isLoading: false });
    }
  },
  
  clearData: async () => {
    set({ isLoading: true, error: null });
    try {
      await mockDataService.clearData();
      set({ forms: [], responses: [], isLoading: false });
    } catch (error) {
      set({ error: 'Erro ao limpar dados', isLoading: false });
    }
  }
})); 