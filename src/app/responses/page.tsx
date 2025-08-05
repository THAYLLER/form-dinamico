'use client';

import { useEffect, useState } from 'react';
import { useFormStore } from '@/store/formStore';
import { FormResponse } from '@/types/form';
import { Button } from '@/components/ui/button';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { BarChart3, FileText, Calendar, Trash2, RefreshCw } from 'lucide-react';
import { ResponsesListSkeleton, FilterSkeleton } from '@/components/ui/skeleton';

export default function ResponsesPage() {
  const { 
    responses, 
    forms, 
    isLoading, 
    error, 
    loadForms, 
    loadResponses, 
    deleteForm,
    seedData 
  } = useFormStore();
  const [selectedFormId, setSelectedFormId] = useState<string>('all');

  useEffect(() => {
    loadForms();
    loadResponses();
  }, [loadForms, loadResponses]);

  const formResponses = selectedFormId === 'all' 
    ? responses 
    : responses.filter(r => r.formId === selectedFormId);

  const getFormTitle = (formId: string) => {
    return forms.find(f => f.id === formId)?.title || 'Formulário não encontrado';
  };

  const getQuestionLabel = (formId: string, questionId: string) => {
    const form = forms.find(f => f.id === formId);
    return form?.questions.find(q => q.id === questionId)?.label || 'Pergunta não encontrada';
  };

  const getOptionLabel = (formId: string, questionId: string, optionId: string) => {
    const form = forms.find(f => f.id === formId);
    const question = form?.questions.find(q => q.id === questionId);
    return question?.options?.find(o => o.id === optionId)?.label || optionId;
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleString('pt-BR');
  };

  const renderResponseValue = (response: FormResponse, questionId: string, value: string | string[]) => {
    const form = forms.find(f => f.id === response.formId);
    const question = form?.questions.find(q => q.id === questionId);
    
    if (Array.isArray(value)) {
      return value.map(v => getOptionLabel(response.formId, questionId, v)).join(', ');
    }
    
    if (question?.type === 'radio' || question?.type === 'select' || question?.type === 'checkbox') {
      return getOptionLabel(response.formId, questionId, value);
    }
    
    return value;
  };

  const handleDeleteForm = async (formId: string) => {
    if (confirm('Tem certeza que deseja excluir este formulário e todas as suas respostas?')) {
      await deleteForm(formId);
    }
  };

  const handleSeedData = async () => {
    if (confirm('Isso irá popular dados de exemplo. Continuar?')) {
      await seedData();
    }
  };

  if (isLoading && forms.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="bg-white shadow-sm border-b">
          <div className="container mx-auto px-4 py-4">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Respostas</h1>
                <p className="text-gray-600">Visualize as respostas coletadas</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" disabled>
                  <RefreshCw className="w-4 h-4 mr-2" />
                  Popular Dados
                </Button>
                <div className="flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-gray-400" />
                  <span className="text-sm text-gray-600">
                    0 respostas total
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <FilterSkeleton />
          <div className="mt-6">
            <ResponsesListSkeleton />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="bg-white shadow-sm border-b">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Respostas</h1>
              <p className="text-gray-600">Visualize as respostas coletadas</p>
            </div>
            <div className="flex items-center gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handleSeedData}
                disabled={isLoading}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Popular Dados
              </Button>
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-gray-400" />
                <span className="text-sm text-gray-600">
                  {responses.length} resposta{responses.length !== 1 ? 's' : ''} total
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
            <p className="text-red-800">{error}</p>
          </div>
        )}

        {forms.length === 0 ? (
          <div className="text-center py-12">
            <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              Nenhum formulário encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              Carregue dados de exemplo para ver respostas ou crie formulários.
            </p>
            <Button variant="outline" onClick={handleSeedData} disabled={isLoading}>
              <RefreshCw className="w-4 h-4 mr-2" />
              Carregar Exemplos
            </Button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-sm border p-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Filtrar por formulário
              </label>
              <select
                value={selectedFormId}
                onChange={(e) => setSelectedFormId(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                disabled={isLoading}
              >
                <option value="all">Todos os formulários</option>
                {forms.map((form) => (
                  <option key={form.id} value={form.id}>
                    {form.title} ({responses.filter(r => r.formId === form.id).length} respostas)
                  </option>
                ))}
              </select>
            </div>

            {formResponses.length === 0 ? (
              <div className="text-center py-12 bg-white rounded-lg shadow-sm border">
                <FileText className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">
                  Nenhuma resposta encontrada
                </h3>
                <p className="text-gray-600">
                  {selectedFormId === 'all' 
                    ? 'Nenhum formulário foi preenchido ainda.'
                    : 'Este formulário ainda não foi preenchido.'
                  }
                </p>
              </div>
            ) : (
              <Accordion type="single" collapsible className="space-y-2">
                {formResponses.map((response) => (
                  <AccordionItem key={response.id} value={response.id} className="bg-white rounded-lg shadow-sm border">
                    <AccordionTrigger className="px-6 py-4">
                      <div className="flex items-center justify-between w-full">
                        <div className="text-left">
                          <h3 className="font-semibold text-gray-900">
                            {getFormTitle(response.formId)}
                          </h3>
                          <p className="text-sm text-gray-600">
                            {formatDate(response.submittedAt)}
                          </p>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-gray-500">
                          <Calendar className="w-4 h-4" />
                          {Object.keys(response.responses).length} resposta{Object.keys(response.responses).length !== 1 ? 's' : ''}
                        </div>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="px-6 pb-4">
                      <div className="space-y-3">
                        {Object.entries(response.responses).map(([questionId, value]) => (
                          <div key={questionId} className="border-l-4 border-blue-500 pl-4">
                            <h4 className="font-medium text-gray-900 mb-1">
                              {getQuestionLabel(response.formId, questionId)}
                            </h4>
                            <p className="text-gray-600">
                              {renderResponseValue(response, questionId, value)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            )}

            {selectedFormId !== 'all' && formResponses.length > 0 && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-medium text-red-800">Ações do Formulário</h4>
                    <p className="text-sm text-red-600">
                      Excluir este formulário também removerá todas as suas respostas.
                    </p>
                  </div>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleDeleteForm(selectedFormId)}
                    disabled={isLoading}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Excluir Formulário
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
} 