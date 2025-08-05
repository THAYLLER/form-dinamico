import { Form, FormResponse } from '@/types/form';
import mockData from '@/data/data.json';

class MockDataService {
  private forms: Form[] = [];
  private responses: FormResponse[] = [];

  constructor() {
    this.loadData();
  }

  private loadData() {
    this.forms = mockData.forms as Form[];
    this.responses = mockData.responses as FormResponse[];
  }

  private saveData() {
    // Em um cenário real, isso salvaria no banco de dados
    // Aqui apenas simulamos a persistência
    console.log('Dados salvos:', { forms: this.forms, responses: this.responses });
  }

  // Métodos para Formulários
  async getAllForms(): Promise<Form[]> {
    return this.forms;
  }

  async getFormById(id: string): Promise<Form | undefined> {
    return this.forms.find(form => form.id === id);
  }

  async createForm(form: Form): Promise<Form> {
    const newForm = { ...form, id: form.id || `form-${Date.now()}` };
    this.forms.push(newForm);
    this.saveData();
    return newForm;
  }

  async updateForm(id: string, form: Form): Promise<Form | null> {
    const index = this.forms.findIndex(f => f.id === id);
    if (index === -1) return null;
    
    this.forms[index] = { ...form, id };
    this.saveData();
    return this.forms[index];
  }

  async deleteForm(id: string): Promise<boolean> {
    const initialLength = this.forms.length;
    this.forms = this.forms.filter(form => form.id !== id);
    this.responses = this.responses.filter(response => response.formId !== id);
    this.saveData();
    return this.forms.length < initialLength;
  }

  // Métodos para Respostas
  async getAllResponses(): Promise<FormResponse[]> {
    return this.responses;
  }

  async getResponsesByFormId(formId: string): Promise<FormResponse[]> {
    return this.responses.filter(response => response.formId === formId);
  }

  async createResponse(response: FormResponse): Promise<FormResponse> {
    const newResponse = { 
      ...response, 
      id: response.id || `resp-${Date.now()}`,
      submittedAt: response.submittedAt || new Date().toISOString()
    };
    this.responses.push(newResponse);
    this.saveData();
    return newResponse;
  }

  async deleteResponse(id: string): Promise<boolean> {
    const initialLength = this.responses.length;
    this.responses = this.responses.filter(response => response.id !== id);
    this.saveData();
    return this.responses.length < initialLength;
  }

  // Métodos de estatísticas
  async getFormStats(formId: string) {
    const form = await this.getFormById(formId);
    const responses = await this.getResponsesByFormId(formId);
    
    if (!form) return null;

    return {
      form,
      totalResponses: responses.length,
      questions: form.questions.map(question => {
        const questionResponses = responses
          .map(r => r.responses[question.id])
          .filter(r => r !== undefined);

        let stats: any = {
          questionId: question.id,
          questionLabel: question.label,
          totalAnswers: questionResponses.length,
          type: question.type
        };

        if (question.type === 'radio' || question.type === 'select') {
          const optionCounts: Record<string, number> = {};
          question.options?.forEach(option => {
            optionCounts[option.id] = 0;
          });
          
          questionResponses.forEach(response => {
            if (typeof response === 'string' && optionCounts.hasOwnProperty(response)) {
              optionCounts[response]++;
            }
          });
          
          stats.options = question.options?.map(option => ({
            ...option,
            count: optionCounts[option.id] || 0,
            percentage: questionResponses.length > 0 
              ? ((optionCounts[option.id] || 0) / questionResponses.length * 100).toFixed(1)
              : '0'
          }));
        } else if (question.type === 'checkbox') {
          const optionCounts: Record<string, number> = {};
          question.options?.forEach(option => {
            optionCounts[option.id] = 0;
          });
          
          questionResponses.forEach(response => {
            if (Array.isArray(response)) {
              response.forEach(optionId => {
                if (optionCounts.hasOwnProperty(optionId)) {
                  optionCounts[optionId]++;
                }
              });
            }
          });
          
          stats.options = question.options?.map(option => ({
            ...option,
            count: optionCounts[option.id] || 0,
            percentage: questionResponses.length > 0 
              ? ((optionCounts[option.id] || 0) / questionResponses.length * 100).toFixed(1)
              : '0'
          }));
        } else if (question.type === 'text') {
          stats.textResponses = questionResponses.filter(r => typeof r === 'string' && r.trim() !== '');
        }

        return stats;
      })
    };
  }

  // Método para popular dados de exemplo
  async seedData() {
    if (this.forms.length === 0) {
      this.loadData();
    }
  }

  // Método para limpar todos os dados
  async clearData() {
    this.forms = [];
    this.responses = [];
    this.saveData();
  }
}

// Instância singleton
export const mockDataService = new MockDataService(); 