import React from 'react';
import { Form, FormResponse } from '@/types/form';
import { BarChart3, Users, FileText, TrendingUp } from 'lucide-react';

interface FormStatsProps {
  form: Form;
  responses: FormResponse[];
}

export function FormStats({ form, responses }: FormStatsProps) {
  const totalResponses = responses.length;
  const completionRate = form.questions.length > 0 
    ? ((totalResponses * 100) / Math.max(totalResponses, 1)).toFixed(1)
    : '0';

  const getQuestionStats = (questionId: string) => {
    const question = form.questions.find(q => q.id === questionId);
    if (!question) return null;

    const questionResponses = responses
      .map(r => r.responses[questionId])
      .filter(r => r !== undefined);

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
      
      return question.options?.map(option => ({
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
      
      return question.options?.map(option => ({
        ...option,
        count: optionCounts[option.id] || 0,
        percentage: questionResponses.length > 0 
          ? ((optionCounts[option.id] || 0) / questionResponses.length * 100).toFixed(1)
          : '0'
      }));
    }

    return null;
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="flex items-center">
            <FileText className="w-8 h-8 text-blue-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Total de Respostas</p>
              <p className="text-2xl font-bold text-gray-900">{totalResponses}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="flex items-center">
            <Users className="w-8 h-8 text-green-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Perguntas</p>
              <p className="text-2xl font-bold text-gray-900">{form.questions.length}</p>
            </div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-4 shadow-sm border">
          <div className="flex items-center">
            <TrendingUp className="w-8 h-8 text-purple-600 mr-3" />
            <div>
              <p className="text-sm text-gray-600">Taxa de Conclusão</p>
              <p className="text-2xl font-bold text-gray-900">{completionRate}%</p>
            </div>
          </div>
        </div>
      </div>

      {totalResponses > 0 && (
        <div className="bg-white rounded-lg p-6 shadow-sm border">
          <h3 className="text-lg font-semibold mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2" />
            Estatísticas por Pergunta
          </h3>
          
          <div className="space-y-6">
            {form.questions.map((question) => {
              const stats = getQuestionStats(question.id);
              
              return (
                <div key={question.id} className="border-l-4 border-blue-500 pl-4">
                  <h4 className="font-medium text-gray-900 mb-2">{question.label}</h4>
                  
                  {stats && (question.type === 'radio' || question.type === 'select' || question.type === 'checkbox') ? (
                    <div className="space-y-2">
                      {stats.map((option) => (
                        <div key={option.id} className="flex items-center justify-between">
                          <span className="text-sm text-gray-600">{option.label}</span>
                          <div className="flex items-center gap-2">
                            <div className="w-24 bg-gray-200 rounded-full h-2">
                              <div 
                                className="bg-blue-600 h-2 rounded-full" 
                                style={{ width: `${option.percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm font-medium text-gray-900">
                              {option.count} ({option.percentage}%)
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : question.type === 'text' ? (
                    <p className="text-sm text-gray-600">
                      {responses.filter(r => r.responses[question.id] && typeof r.responses[question.id] === 'string' && (r.responses[question.id] as string).trim() !== '').length} respostas de texto
                    </p>
                  ) : (
                    <p className="text-sm text-gray-600">Nenhuma resposta para esta pergunta</p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
} 