import React, { useState, useEffect } from 'react';
import { Form, Question, FormResponse } from '@/types/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { ErrorMessage } from '@/components/ui/error-message';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useFormStore } from '@/store/formStore';
import { validateFormResponse } from '@/lib/validations';
import { cn } from '@/lib/utils';

interface FormRendererProps {
  form: Form;
  onComplete?: (response: FormResponse) => void;
}

export function FormRenderer({ form, onComplete }: FormRendererProps) {
  const [responses, setResponses] = useState<Record<string, string | string[]>>({});
  const [visibleQuestions, setVisibleQuestions] = useState<Set<string>>(new Set());
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const addResponse = useFormStore(state => state.addResponse);

  useEffect(() => {
    const visible = new Set<string>();
    
    form.questions.forEach(question => {
      if (!question.condition) {
        visible.add(question.id);
      } else {
        const conditionQuestion = form.questions.find(q => q.id === question.condition?.questionId);
        if (conditionQuestion) {
          const response = responses[conditionQuestion.id];
          if (response === question.condition?.expectedValue) {
            visible.add(question.id);
          }
        }
      }
    });
    
    setVisibleQuestions(visible);
  }, [form.questions, responses]);

  const updateResponse = (questionId: string, value: string | string[]) => {
    const newResponses = { ...responses, [questionId]: value };
    setResponses(newResponses);
    
    // Limpa erro ao atualizar resposta
    if (errors[questionId]) {
      setErrors(prev => ({ ...prev, [questionId]: undefined }));
    }
  };

  const validateResponses = async () => {
    const validation = await validateFormResponse(form, responses);
    
    if (!validation.isValid && validation.errors) {
      setErrors(validation.errors);
      return false;
    }
    
    setErrors({});
    return true;
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    
    try {
      const isValid = await validateResponses();
      if (!isValid) {
        setIsSubmitting(false);
        return;
      }

      const response: FormResponse = {
        id: crypto.randomUUID(),
        formId: form.id,
        responses,
        submittedAt: new Date().toISOString()
      };

      await addResponse(response);
      onComplete?.(response);
    } catch (error) {
      console.error('Erro ao enviar formulário:', error);
      alert('Erro ao enviar formulário. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderQuestion = (question: Question) => {
    if (!visibleQuestions.has(question.id)) {
      return null;
    }

    const currentValue = responses[question.id];
    const hasError = errors[question.id];

    switch (question.type) {
      case 'text':
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id}>
              {question.label} *
            </Label>
            <Input
              id={question.id}
              value={currentValue as string || ''}
              onChange={(e) => updateResponse(question.id, e.target.value)}
              placeholder="Digite sua resposta..."
              className={cn(hasError && "border-red-500 focus:border-red-500")}
            />
            <ErrorMessage message={hasError} />
          </div>
        );

      case 'radio':
        return (
          <div key={question.id} className="space-y-2">
            <Label>
              {question.label} *
            </Label>
            <RadioGroup
              value={currentValue as string || ''}
              onValueChange={(value) => updateResponse(question.id, value)}
            >
              {question.options?.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <RadioGroupItem value={option.id} id={option.id} />
                  <Label htmlFor={option.id}>{option.label}</Label>
                </div>
              ))}
            </RadioGroup>
            <ErrorMessage message={hasError} />
          </div>
        );

      case 'select':
        return (
          <div key={question.id} className="space-y-2">
            <Label htmlFor={question.id}>
              {question.label} *
            </Label>
            <Select
              value={currentValue as string || ''}
              onValueChange={(value) => updateResponse(question.id, value)}
            >
              <SelectTrigger className={cn(hasError && "border-red-500 focus:border-red-500")}>
                <SelectValue placeholder="Selecione uma opção" />
              </SelectTrigger>
              <SelectContent>
                {question.options?.map((option) => (
                  <SelectItem key={option.id} value={option.id}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <ErrorMessage message={hasError} />
          </div>
        );

      case 'checkbox':
        return (
          <div key={question.id} className="space-y-2">
            <Label>
              {question.label} *
            </Label>
            <div className="space-y-2">
              {question.options?.map((option) => (
                <div key={option.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={option.id}
                    checked={(currentValue as string[] || []).includes(option.id)}
                    onCheckedChange={(checked) => {
                      const currentArray = currentValue as string[] || [];
                      if (checked) {
                        updateResponse(question.id, [...currentArray, option.id]);
                      } else {
                        updateResponse(question.id, currentArray.filter(id => id !== option.id));
                      }
                    }}
                  />
                  <Label htmlFor={option.id}>{option.label}</Label>
                </div>
              ))}
            </div>
            <ErrorMessage message={hasError} />
          </div>
        );

      default:
        return null;
    }
  };

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div className="max-w-2xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-2xl font-bold">{form.title}</h1>
      </div>

      {hasErrors && (
        <div className="bg-red-50 border border-red-200 rounded-lg p-4">
          <h3 className="font-medium text-red-800 mb-2">Por favor, corrija os seguintes erros:</h3>
          <ul className="text-sm text-red-700 space-y-1">
            {Object.entries(errors).map(([field, message]) => {
              const question = form.questions.find(q => q.id === field);
              return (
                <li key={field}>• {question?.label || field}: {message}</li>
              );
            })}
          </ul>
        </div>
      )}

      <div className="space-y-6">
        {form.questions.map(renderQuestion)}
      </div>

      <div className="flex justify-end">
        <Button 
          onClick={handleSubmit} 
          disabled={isSubmitting}
        >
          {isSubmitting ? 'Enviando...' : 'Enviar Respostas'}
        </Button>
      </div>
    </div>
  );
} 